import { NextResponse } from "next/server";
import { fetchAllCategories } from "@/lib/strapi/taxonomy";
import { locales, type Locale, defaultLocale } from "@/lib/i18n";

/* -------------------------------------------------------------
   SECURITY / RATE LIMIT (LIGHT)
------------------------------------------------------------- */
const RATE_LIMIT_WINDOW = 60_000; // 1 минута
const RATE_LIMIT_MAX = 30;        // 30 запросов / мин / IP (мягко)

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

  // Lazy TTL cleanup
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
function resolveLocale(v: string | null): Locale {
  if (!v) return defaultLocale;
  return locales.includes(v as Locale) ? (v as Locale) : defaultLocale;
}

function getClientIp(req: Request): string {
  const forwarded = req.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0].trim();
  return "unknown";
}

/* -------------------------------------------------------------
   GET /api/categories
------------------------------------------------------------- */
export async function GET(req: Request) {
  try {
    /* ---------------- RATE LIMIT ---------------- */
    const ip = getClientIp(req);
    if (!rateLimit(ip)) {
      // для публичных справочников — без агрессии
      return NextResponse.json([], { status: 200 });
    }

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
