// src/app/api/og/blog/archive/[year]/route.tsx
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
   SAFE HELPERS
------------------------------------------------------------- */
function isLocale(x: string): x is Locale {
  return locales.includes(x as Locale);
}

function safeYear(input: string): string | null {
  // Разрешаем только 4-значный год
  if (/^\d{4}$/.test(input)) return input;
  return null;
}

/* -------------------------------------------------------------
   GET
------------------------------------------------------------- */
export async function GET(
  request: NextRequest,
  context: { params: { year: string } }
) {
  /* IP RATE LIMIT */
  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    "unknown";

  if (!rateLimit(ip)) {
    return new Response("Too Many Requests", { status: 429 });
  }

  /* PARAMS */
  const year = safeYear(context.params.year);
  if (!year) {
    return new Response("Invalid year", { status: 400 });
  }

  const queryLang = request.nextUrl.searchParams.get("lang") ?? defaultLocale;
  const locale: Locale = isLocale(queryLang) ? queryLang : defaultLocale;

  // Прогреваем словарь (и одновременно валидируем locale)
  await getDictionary(locale);

  /* TEXT */
  const title =
    locale === "en"
      ? `Archive ${year}`
      : locale === "bg"
      ? `Архив ${year}`
      : `Архив ${year}`;

  const subtitle =
    locale === "ru"
      ? "Архив блога Corebit Systems"
      : locale === "bg"
      ? "Архив на блога Corebit Systems"
      : "Corebit Systems Blog Archive";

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
          background: "linear-gradient(135deg, #001018, #001F29)",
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
              "radial-gradient(circle at 30% 40%, rgba(0,194,194,0.35), transparent 60%)",
            filter: "blur(80px)",
          }}
        />

        {/* Title */}
        <div
          style={{
            fontSize: "92px",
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
    {
      width: 1200,
      height: 630,
    }
  );
}
