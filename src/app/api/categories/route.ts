// src/app/api/categories/route.ts
import { NextResponse } from "next/server";
import { fetchAllCategories } from "@/lib/strapi/taxonomy";
import { locales, type Locale, defaultLocale } from "@/lib/i18n";

function resolveLocale(v: string | null): Locale {
  if (!v) return defaultLocale;
  return locales.includes(v as Locale) ? (v as Locale) : defaultLocale;
}

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const lang = resolveLocale(searchParams.get("lang"));

    const categories = await fetchAllCategories(lang);

    return NextResponse.json(categories, {
      headers: {
        "Cache-Control": "public, s-maxage=600, stale-while-revalidate=3600",
      },
    });
  } catch (e) {
    const msg = e instanceof Error ? e.message : "Unknown error";
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}
