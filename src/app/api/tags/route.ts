import { NextResponse } from "next/server";
import { fetchAllTags } from "@/lib/strapi/taxonomy";
import { locales, type Locale, defaultLocale } from "@/lib/i18n";
import { checkRateLimit } from "@/lib/security/rateLimit";

/* -------------------------------------------------------------
   HELPERS
------------------------------------------------------------- */
function resolveLocale(v: string | null): Locale {
  if (!v) return defaultLocale;
  return locales.includes(v as Locale) ? (v as Locale) : defaultLocale;
}

function getClientIp(req: Request): string {
  const cf = req.headers.get("cf-connecting-ip");
  if (cf) return cf.trim();

  const realIp = req.headers.get("x-real-ip");
  if (realIp) return realIp.trim();

  const forwarded = req.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0].trim();

  return "unknown";
}

/* -------------------------------------------------------------
   GET /api/tags
------------------------------------------------------------- */
export async function GET(req: Request) {
  try {
    /* ---------------- SOFT RATE LIMIT ---------------- */
    const ip = getClientIp(req);
    const rate = await checkRateLimit("public", ip);

    if (!rate.success) {
      // справочники НИКОГДА не возвращают 429
      return NextResponse.json([], { status: 200 });
    }

    /* ---------------- PARAMS ---------------- */
    const { searchParams } = new URL(req.url);
    const lang = resolveLocale(searchParams.get("lang"));

    /* ---------------- DATA ---------------- */
    const tags = await fetchAllTags(lang);

    return NextResponse.json(tags, {
      headers: {
        "Cache-Control": "public, s-maxage=600, stale-while-revalidate=3600",
      },
    });
  } catch {
    // fail-safe: UI > строгая ошибка
    return NextResponse.json([], { status: 200 });
  }
}
