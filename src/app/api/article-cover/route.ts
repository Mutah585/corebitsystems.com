// src/app/api/article-cover/route.ts
import { NextRequest, NextResponse } from "next/server";
import { promises as fs } from "fs";
import path from "path";
import OpenAI from "openai";
import { buildArticleCoverPrompt } from "@/lib/blog/coverPrompt";

export const runtime = "nodejs"; // нужен fs и файловая система

// -------------------------
// OpenAI client
// -------------------------
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

// -------------------------
// Helpers
// -------------------------
function getCoversDir() {
  // public/blog/auto-covers
  return path.join(process.cwd(), "public", "blog", "auto-covers");
}

function safeSlug(raw: string): string {
  return raw
    .toLowerCase()
    .replace(/[^a-z0-9-_]/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}

// -------------------------
// GET /api/article-cover
// -------------------------
export async function GET(req: NextRequest) {
  const url = new URL(req.url);
  const slugParam = url.searchParams.get("slug");
  const titleParam = url.searchParams.get("title") ?? "";
  const categoryParam = url.searchParams.get("category");
  const langParam = url.searchParams.get("lang") ?? "en";

  if (!slugParam) {
    return new NextResponse("Missing slug", { status: 400 });
  }

  const slug = safeSlug(slugParam);

  const title =
    titleParam.trim() || slug.replace(/-/g, " ") || "Corebit Systems Article";

  const coversDir = getCoversDir();
  const fileName = `${slug}.png`;
  const filePath = path.join(coversDir, fileName);

  // -----------------------------------------
  // 1) Если файл уже есть — просто возвращаем
  // -----------------------------------------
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
    // файла нет — продолжаем
  }

  // -----------------------------------------
  // 2) Проверка наличия API ключа
  // -----------------------------------------
  if (!process.env.OPENAI_API_KEY) {
    return new NextResponse("OPENAI_API_KEY is not configured", {
      status: 500,
    });
  }

  // -----------------------------------------
  // 3) Собрать промпт
  // -----------------------------------------
  const prompt = buildArticleCoverPrompt({
    slug,
    title,
    category: categoryParam,
    lang: langParam,
  });

  // -----------------------------------------
  // 4) Генерация изображения (новый Image API)
  // -----------------------------------------
  try {
    const img = await openai.images.generate({
      model: "gpt-image-1",
      prompt,
      size: "1024x1024",
      n: 1,
    });

    const b64 = img.data?.[0]?.b64_json;

    if (!b64) {
      console.error("Image generation returned no base64 data:", img);
      return new NextResponse("Image generation failed", { status: 500 });
    }

    const buffer = Buffer.from(b64, "base64");

    // -----------------------------------------
    // 5) Сохранить файл (одноразовая генерация)
    // -----------------------------------------
    await fs.mkdir(coversDir, { recursive: true });
    await fs.writeFile(filePath, buffer);

    // -----------------------------------------
    // 6) Вернуть изображение клиенту
    // -----------------------------------------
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
