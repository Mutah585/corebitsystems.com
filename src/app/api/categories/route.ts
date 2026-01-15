import { NextResponse } from "next/server";
import { fetchAllCategories } from "@/lib/strapi/taxonomy";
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
  const forwarded = req.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0].trim();

  const realIp = req.headers.get("x-real-ip");
  if (realIp) return realIp;

  return "unknown";
}

/* -------------------------------------------------------------
   GET /api/categories
------------------------------------------------------------- */
export async function GET(req: Request) {
  try {
    /* ---------------- SOFT RATE LIMIT ---------------- */
    const ip = getClientIp(req);
    const rate = await checkRateLimit("og", ip); 
    // используем самый мягкий профиль (или можно вообще убрать)

    if (!rate.success) {
      // для справочников — НИКОГДА не 429
      return NextResponse.json([], { status: 200 });
    }

    /* ---------------- PARAMS ---------------- */
    const { searchParams } = new URL(req.url);
    const lang = resolveLocale(searchParams.get("lang"));

    /* ---------------- DATA ---------------- */
    const categories = await fetchAllCategories(lang);

    return NextResponse.json(categories, {
      headers: {
        "Cache-Control": "public, s-maxage=600, stale-while-revalidate=3600",
      },
    });
  } catch (e) {
    // справочники не должны ломать сайт
    return NextResponse.json([], { status: 200 });
  }
}
