// src/app/api/og/blog/archive/[year]/[month]/route.tsx
import { ImageResponse } from "next/og";
import type { NextRequest } from "next/server";
import { getDictionary } from "@/lib/dictionary";
import { locales, defaultLocale, type Locale } from "@/lib/i18n";

export const runtime = "edge";

/* -------------------------------------------------------------
   SECURITY LIMITS
------------------------------------------------------------- */
const RATE_LIMIT_WINDOW = 60_000; // 1 минута
const RATE_LIMIT_MAX = 3;         // 3 OG / минута / IP

const ipStore = new Map<string, { count: number; ts: number }>();

function rateLimit(ip: string): boolean {
  const now = Date.now();
  const entry = ipStore.get(ip);

  if (!entry || now - entry.ts > RATE_LIMIT_WINDOW) {
    ipStore.set(ip, { count: 1, ts: now });
    return true;
  }

  if (entry.count >= RATE_LIMIT_MAX) return false;

  entry.count++;
  return true;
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
  if (/^\d{4}$/.test(input)) return input;
  return null;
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
   GET — VALIDATOR-COMPATIBLE
------------------------------------------------------------- */
export async function GET(
  request: NextRequest,
  context: { params: { year: string; month: string } }
) {
  /* IP RATE LIMIT */
  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";

  if (!rateLimit(ip)) {
    return new Response("Too Many Requests", { status: 429 });
  }

  /* PARAMS */
  const year = safeYear(context.params.year);
  const monthNum = safeMonth(context.params.month);

  if (!year || !monthNum) {
    return new Response("Invalid params", { status: 400 });
  }

  /* LOCALE */
  const queryLang = request.nextUrl.searchParams.get("lang") ?? defaultLocale;
  const locale: Locale = isLocale(queryLang) ? queryLang : defaultLocale;

  // Прогреваем словарь (и валидируем locale в рантайме)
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
          width: "1200px",
          height: "630px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          background: "linear-gradient(140deg, #001018 0%, #00202A 100%)",
          color: "white",
          fontFamily: "Geist, sans-serif",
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
          }}
        />

        {/* Neon lines */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: "1px",
            background: "linear-gradient(to right, #00C2C2, transparent)",
            opacity: 0.4,
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: "90px",
            left: 0,
            right: 0,
            height: "1px",
            background: "linear-gradient(to right, transparent, #00C2C2)",
            opacity: 0.3,
          }}
        />

        {/* Month Badge */}
        <div
          style={{
            position: "absolute",
            top: "80px",
            right: "80px",
            width: "160px",
            height: "160px",
            borderRadius: "28px",
            background: "rgba(255,255,255,0.06)",
            border: "1px solid rgba(0,194,194,0.35)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "64px",
            fontWeight: 300,
            letterSpacing: "-2px",
          }}
        >
          {monthBadge}
        </div>

        {/* Title */}
        <div
          style={{
            fontSize: "82px",
            fontWeight: 300,
            marginBottom: "20px",
            letterSpacing: "-1px",
          }}
        >
          {title}
        </div>

        {/* Subtitle */}
        <div
          style={{
            fontSize: "32px",
            opacity: 0.8,
            marginTop: "10px",
            letterSpacing: "0.5px",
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
