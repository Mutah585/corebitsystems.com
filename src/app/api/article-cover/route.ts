import { NextRequest, NextResponse } from "next/server";
import { promises as fs } from "fs";
import path from "path";
import OpenAI from "openai";
import { buildArticleCoverPrompt } from "@/lib/blog/coverPrompt";

export const runtime = "nodejs"; // нужен fs

/* -------------------------------------------------------------
   SECURITY CONFIG
------------------------------------------------------------- */
const RATE_LIMIT_WINDOW = 60_000; // 1 минута
const RATE_LIMIT_MAX = 2;         // 2 генерации / минута / IP
const MAX_SLUG_LENGTH = 80;
const MAX_TITLE_LENGTH = 120;

const INTERNAL_SECRET_HEADER = "x-internal-secret";
const INTERNAL_SECRET = process.env.INTERNAL_API_SECRET;

/* -------------------------------------------------------------
   RATE LIMIT (in-memory + TTL)
------------------------------------------------------------- */
const ipStore = new Map<string, { count: number; ts: number }>();

function pruneIpStore(now: number) {
  for (const [ip, entry] of ipStore) {
    if (now - entry.ts > RATE_LIMIT_WINDOW) {
      ipStore.delete(ip);
    }
  }
}

function rateLimit(ip: string): boolean {
  const now = Date.now();

  // TTL cleanup (lazy, node-safe)
  pruneIpStore(now);

  const entry = ipStore.get(ip);

  if (!entry) {
    ipStore.set(ip, { count: 1, ts: now });
    return true;
  }

  if (entry.count >= RATE_LIMIT_MAX) return false;

  entry.count++;
  return true;
}

/* -------------------------------------------------------------
   HELPERS
------------------------------------------------------------- */
function getCoversDir() {
  return path.join(process.cwd(), "public", "blog", "auto-covers");
}

function safeSlug(raw: string): string | null {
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

function getClientIp(req: NextRequest): string {
  const forwarded = req.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0].trim();
  return "unknown";
}

/* -------------------------------------------------------------
   OPENAI CLIENT
------------------------------------------------------------- */
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

/* -------------------------------------------------------------
   GET /api/article-cover
------------------------------------------------------------- */
export async function GET(req: NextRequest) {
  /* ---------------------------------------------------------
     INTERNAL ACCESS CHECK (CRITICAL)
  --------------------------------------------------------- */
  if (
    !INTERNAL_SECRET ||
    req.headers.get(INTERNAL_SECRET_HEADER) !== INTERNAL_SECRET
  ) {
    return new NextResponse("Forbidden", { status: 403 });
  }

  /* ---------------------------------------------------------
     RATE LIMIT
  --------------------------------------------------------- */
  const ip = getClientIp(req);
  if (!rateLimit(ip)) {
    return new NextResponse("Too Many Requests", { status: 429 });
  }

  /* ---------------------------------------------------------
     PARAMS
  --------------------------------------------------------- */
  const url = new URL(req.url);

  const rawSlug = url.searchParams.get("slug");
  if (!rawSlug) {
    return new NextResponse("Missing slug", { status: 400 });
  }

  const slug = safeSlug(rawSlug);
  if (!slug) {
    return new NextResponse("Invalid slug", { status: 400 });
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
     1) RETURN EXISTING FILE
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
    // continue
  }

  /* ---------------------------------------------------------
     OPENAI KEY CHECK
  --------------------------------------------------------- */
  if (!process.env.OPENAI_API_KEY) {
    return new NextResponse("OPENAI_API_KEY is not configured", {
      status: 500,
    });
  }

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
     IMAGE GENERATION (ONE-TIME)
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
      return new NextResponse("Image generation failed", { status: 500 });
    }

    const buffer = Buffer.from(b64, "base64");

    await fs.mkdir(coversDir, { recursive: true });
    await fs.writeFile(filePath, buffer);

    return new NextResponse(buffer, {
      status: 200,
      headers: {
        "Content-Type": "image/png",
        "Cache-Control": "public, max-age=31536000, immutable",
      },
    });
  } catch (err) {
    console.error("article-cover generation error:", err);
    return new NextResponse("Image generation error", { status: 500 });
  }
}
