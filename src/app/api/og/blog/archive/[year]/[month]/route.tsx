import { ImageResponse } from "next/og";
import type { NextRequest } from "next/server";
import { getDictionary } from "@/lib/dictionary";
import { locales, defaultLocale, type Locale } from "@/lib/i18n";

export const runtime = "edge";

/* -------------------------------------------------------------
   SECURITY LIMITS
------------------------------------------------------------- */
const RATE_LIMIT_WINDOW = 60_000; // 1 минута
const RATE_LIMIT_MAX = 3; // 3 OG / минута / IP

const ipStore = new Map<string, { count: number; ts: number }>();

/* -------------------------------------------------------------
   RATE LIMIT + TTL PRUNE
------------------------------------------------------------- */
function pruneIpStore(now: number) {
  for (const [ip, entry] of ipStore) {
    if (now - entry.ts > RATE_LIMIT_WINDOW) {
      ipStore.delete(ip);
    }
  }
}

function rateLimit(ip: string): boolean {
  const now = Date.now();

  // Lazy TTL cleanup (edge-safe)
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
   IP HELPER (EDGE SAFE)
------------------------------------------------------------- */
function getClientIp(req: NextRequest): string {
  const forwarded = req.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0].trim();
  return "unknown";
}

/* -------------------------------------------------------------
   SAFE LOCALE CHECK
------------------------------------------------------------- */
function isLocale(x: string): x is Locale {
  return locales.includes(x as Locale);
}

/* -------------------------------------------------------------
   PARAM VALIDATION
------------------------------------------------------------- */
function safeYear(input: string): string | null {
  return /^\d{4}$/.test(input) ? input : null;
}

function safeMonth(input: string): number | null {
  if (!/^\d{1,2}$/.test(input)) return null;
  const n = Number(input);
  if (!Number.isFinite(n) || n < 1 || n > 12) return null;
  return n;
}

/* MONTH NAMES */
const monthNames: Record<Locale, string[]> = {
  ru: [
    "Январь","Февраль","Март","Апрель","Май","Июнь",
    "Июль","Август","Сентябрь","Октябрь","Ноябрь","Декабрь"
  ],
  bg: [
    "Януари","Февруари","Март","Април","Май","Юни",
    "Юли","Август","Септември","Октомври","Ноември","Декември"
  ],
  en: [
    "January","February","March","April","May","June",
    "July","August","September","October","November","December"
  ],
};

/* -------------------------------------------------------------
   GET — NEXT 15 SAFE
------------------------------------------------------------- */
export async function GET(
  request: NextRequest,
  context: { params: Promise<{ year: string; month: string }> }
) {
  /* RATE LIMIT */
  const ip = getClientIp(request);
  if (!rateLimit(ip)) {
    return new Response("Too Many Requests", { status: 429 });
  }

  /* PARAMS */
  const { year: rawYear, month: rawMonth } = await context.params;

  const year = safeYear(rawYear);
  const monthNum = safeMonth(rawMonth);

  if (!year || !monthNum) {
    return new Response("Invalid params", { status: 400 });
  }

  /* LOCALE */
  const queryLang = request.nextUrl.searchParams.get("lang") ?? defaultLocale;
  const locale: Locale = isLocale(queryLang) ? queryLang : defaultLocale;

  // Прогрев словаря + валидация locale
  await getDictionary(locale);

  /* TEXT */
  const monthIndex = monthNum - 1;
  const monthName = monthNames[locale][monthIndex] ?? String(monthNum);

  const title = `${monthName} ${year}`;
  const subtitle =
    locale === "ru"
      ? "Архив по месяцам"
      : locale === "bg"
      ? "Месечен архив"
      : "Monthly Archive";

  const monthBadge = String(monthNum).padStart(2, "0");

  /* IMAGE */
  return new ImageResponse(
    (
      <div
        style={{
          width: 1200,
          height: 630,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: 80,
          background: "linear-gradient(140deg, #001018 0%, #00202A 100%)",
          color: "white",
          fontFamily:
            "Inter, system-ui, -apple-system, BlinkMacSystemFont, sans-serif",
          position: "relative",
        }}
      >
        {/* Glow */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "radial-gradient(circle at 35% 45%, rgba(0,194,194,0.35), transparent 65%)",
            filter: "blur(85px)",
            pointerEvents: "none",
          }}
        />

        {/* Neon lines */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: 1,
            background: "linear-gradient(to right, #00C2C2, transparent)",
            opacity: 0.4,
            pointerEvents: "none",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: 90,
            left: 0,
            right: 0,
            height: 1,
            background: "linear-gradient(to right, transparent, #00C2C2)",
            opacity: 0.3,
            pointerEvents: "none",
          }}
        />

        {/* Month Badge */}
        <div
          style={{
            position: "absolute",
            top: 80,
            right: 80,
            width: 160,
            height: 160,
            borderRadius: 28,
            background: "rgba(255,255,255,0.06)",
            border: "1px solid rgba(0,194,194,0.35)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 64,
            fontWeight: 300,
            letterSpacing: -2,
          }}
        >
          {monthBadge}
        </div>

        {/* Title */}
        <div
          style={{
            fontSize: 82,
            fontWeight: 300,
            marginBottom: 20,
            letterSpacing: -1,
          }}
        >
          {title}
        </div>

        {/* Subtitle */}
        <div
          style={{
            fontSize: 32,
            opacity: 0.8,
            marginTop: 10,
            letterSpacing: 0.5,
          }}
        >
          {subtitle}
        </div>

        {/* Logo */}
        <div
          style={{
            position: "absolute",
            bottom: 40,
            right: 60,
            fontSize: 32,
            opacity: 0.8,
          }}
        >
          Corebit Systems
        </div>
      </div>
    ),
    { width: 1200, height: 630 }
  );
}
