// src/app/api/article-cover/route.ts
import { NextRequest, NextResponse } from "next/server";
import { promises as fs } from "fs";
import path from "path";
import { tmpdir } from "node:os";
import OpenAI from "openai";

import { buildArticleCoverPrompt } from "@/lib/blog/coverPrompt";
import { checkRateLimit } from "@/lib/security/rateLimit";

export const runtime = "nodejs"; // нужен fs
export const dynamic = "force-dynamic";

/* -------------------------------------------------------------
   SECURITY CONFIG
------------------------------------------------------------- */
const INTERNAL_SECRET_HEADER = "x-internal-secret";
const INTERNAL_SECRET = process.env.INTERNAL_API_SECRET;

const MAX_URL_LENGTH = 2048;
const MAX_SLUG_LENGTH = 80;
const MAX_TITLE_LENGTH = 120;

/* -------------------------------------------------------------
   CACHE LIMITS (LRU)
------------------------------------------------------------- */
const MAX_COVERS = 500;              // максимум файлов
const MAX_TOTAL_SIZE_MB = 500;       // общий лимит (~500MB)

/* -------------------------------------------------------------
   HELPERS
------------------------------------------------------------- */
function getClientIp(req: NextRequest): string {
  const forwarded = req.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0].trim();
  return "unknown";
}

/**
 * ❗ НЕ public/
 * Локальный кеш, легко заменить на R2/S3
 */
function getCoversDir() {
  return process.env.VERCEL === "1"
    ? path.join(tmpdir(), "corebit-article-covers")
    : path.join(process.cwd(), ".cache", "article-covers");
}

function safeSlug(raw: string): string | null {
  if (!/^[a-z0-9-_]+$/i.test(raw)) return null;

  const slug = raw
    .toLowerCase()
    .replace(/[^a-z0-9-_]/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");

  if (!slug || slug.length > MAX_SLUG_LENGTH) return null;
  return slug;
}

function safeText(input: string, max: number): string {
  return input
    .replace(/[\u0000-\u001F\u007F]/g, "")
    .slice(0, max)
    .trim();
}

/**
 * Atomic write: tmp → rename
 */
async function atomicWrite(filePath: string, buffer: Buffer) {
  const tmp = `${filePath}.tmp-${Math.random().toString(16).slice(2)}`;
  await fs.writeFile(tmp, buffer);
  await fs.rename(tmp, filePath);
}

/**
 * LRU + size limit cleanup (best-effort)
 */
async function enforceCacheLimits(dir: string) {
  let files: string[];
  try {
    files = await fs.readdir(dir);
  } catch {
    return;
  }

  if (!files.length) return;

  const entries = await Promise.all(
    files.map(async (name) => {
      const p = path.join(dir, name);
      const s = await fs.stat(p);
      return {
        path: p,
        size: s.size,
        mtime: s.mtimeMs,
      };
    })
  );

  // старые → новые (LRU)
  entries.sort((a, b) => a.mtime - b.mtime);

  let totalSize = entries.reduce((sum, e) => sum + e.size, 0);
  const maxSize = MAX_TOTAL_SIZE_MB * 1024 * 1024;

  while (entries.length > MAX_COVERS || totalSize > maxSize) {
    const oldest = entries.shift();
    if (!oldest) break;

    try {
      await fs.unlink(oldest.path);
      totalSize -= oldest.size;
    } catch {
      // ignore
    }
  }
}

/* -------------------------------------------------------------
   OPENAI CLIENT
 ------------------------------------------------------------- */

/* -------------------------------------------------------------
   GET /api/article-cover
------------------------------------------------------------- */
export async function GET(req: NextRequest) {
  /* ---------------------------------------------------------
     BASIC HARD GUARDS
  --------------------------------------------------------- */
  if (req.url.length > MAX_URL_LENGTH) {
    return new NextResponse("Request too large", { status: 414 });
  }

  const secret = req.headers.get(INTERNAL_SECRET_HEADER);
  if (
    !INTERNAL_SECRET ||
    !secret ||
    secret.length < 32 ||
    secret !== INTERNAL_SECRET
  ) {
    return new NextResponse("Forbidden", { status: 403 });
  }

  /* ---------------------------------------------------------
     RATE LIMIT
  --------------------------------------------------------- */
  const ip = getClientIp(req);
  const rate = await checkRateLimit("og", ip);

  if (!rate.success) {
    return new NextResponse("Too Many Requests", { status: 429 });
  }

  /* ---------------------------------------------------------
     PARAMS
  --------------------------------------------------------- */
  const url = new URL(req.url);

  const rawSlug = url.searchParams.get("slug");
  if (!rawSlug) {
    return new NextResponse("Not found", { status: 404 });
  }

  const slug = safeSlug(rawSlug);
  if (!slug) {
    return new NextResponse("Not found", { status: 404 });
  }

  const title =
    safeText(
      url.searchParams.get("title") ?? slug.replace(/-/g, " "),
      MAX_TITLE_LENGTH
    ) || "Corebit Systems Article";

  const category = safeText(url.searchParams.get("category") ?? "", 40);
  const lang = safeText(url.searchParams.get("lang") ?? "en", 5);

  /* ---------------------------------------------------------
     FILE PATH
  --------------------------------------------------------- */
  const coversDir = getCoversDir();
  const fileName = `${slug}.png`;
  const filePath = path.join(coversDir, fileName);

  /* ---------------------------------------------------------
     CACHE HIT
  --------------------------------------------------------- */
  try {
    const file = await fs.readFile(filePath);
    return new NextResponse(file, {
      status: 200,
      headers: {
        "Content-Type": "image/png",
        "Cache-Control": "public, max-age=31536000, immutable",
      },
    });
  } catch {
    // miss → generate
  }

  /* ---------------------------------------------------------
     OPENAI KEY CHECK
  --------------------------------------------------------- */
  if (!process.env.OPENAI_API_KEY) {
    console.error("❌ OPENAI_API_KEY missing");
    return new NextResponse("Service unavailable", { status: 503 });
  }

  const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
  });

  /* ---------------------------------------------------------
     PROMPT
  --------------------------------------------------------- */
  const prompt = buildArticleCoverPrompt({
    slug,
    title,
    category,
    lang,
  });

  /* ---------------------------------------------------------
     IMAGE GENERATION
  --------------------------------------------------------- */
  try {
    const img = await openai.images.generate({
      model: "gpt-image-1",
      prompt,
      size: "1024x1024",
      n: 1,
    });

    const b64 = img.data?.[0]?.b64_json;
    if (!b64) {
      console.error("❌ OpenAI returned empty image");
      return new NextResponse("Generation failed", { status: 500 });
    }

    const buffer = Buffer.from(b64, "base64");

    await fs.mkdir(coversDir, { recursive: true });
    await atomicWrite(filePath, buffer);

    // 🔥 LRU cleanup (best-effort, не блокируем ответ)
    enforceCacheLimits(coversDir).catch(() => {});

    return new NextResponse(buffer, {
      status: 200,
      headers: {
        "Content-Type": "image/png",
        "Cache-Control": "public, max-age=31536000, immutable",
      },
    });
  } catch (err) {
    console.error("🔥 article-cover generation error:", err);
    return new NextResponse("Image generation error", { status: 500 });
  }
}
