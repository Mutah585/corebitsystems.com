import { ImageResponse } from "next/og";
import type { NextRequest } from "next/server";
import { getDictionary } from "@/lib/dictionary";
import { locales, defaultLocale, type Locale } from "@/lib/i18n";
import { checkRateLimit } from "@/lib/security/rateLimit";

export const runtime = "edge";

/* -------------------------------------------------------------
   SAFE HELPERS
------------------------------------------------------------- */
function getClientIp(req: NextRequest): string {
  const cf = req.headers.get("cf-connecting-ip");
  if (cf) return cf.trim();

  const forwarded = req.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0].trim();

  const realIp = req.headers.get("x-real-ip");
  if (realIp) return realIp.trim();

  return "unknown";
}

function isLocale(x: string): x is Locale {
  return locales.includes(x as Locale);
}

function safeYear(input: string): string | null {
  return /^\d{4}$/.test(input) ? input : null;
}

function safeMonth(input: string): number | null {
  if (!/^\d{1,2}$/.test(input)) return null;
  const n = Number(input);
  if (!Number.isFinite(n) || n < 1 || n > 12) return null;
  return n;
}

/* -------------------------------------------------------------
   SOCIAL BOT DETECTION (for link previews)
------------------------------------------------------------- */
function isSocialBot(req: NextRequest): boolean {
  const ua = (req.headers.get("user-agent") || "").toLowerCase();
  return (
    ua.includes("twitterbot") ||
    ua.includes("facebookexternalhit") ||
    ua.includes("facebot") ||
    ua.includes("linkedinbot") ||
    ua.includes("slackbot") ||
    ua.includes("discordbot") ||
    ua.includes("telegrambot") ||
    ua.includes("whatsapp")
  );
}

/**
 * Auth policy:
 * - If INTERNAL_API_SECRET is NOT set -> public (still rate-limited)
 * - If INTERNAL_API_SECRET IS set:
 *    - social bots are allowed without token (previews must work)
 *    - normal clients must provide token
 */
function isAuthorized(req: NextRequest): boolean {
  const required = process.env.INTERNAL_API_SECRET || "";
  if (!required) return true;

  if (isSocialBot(req)) return true;

  const token =
    req.nextUrl.searchParams.get("token") ||
    req.headers.get("x-internal-token") ||
    req.headers.get("x-og-token") ||
    "";

  return token === required;
}

/* MONTH NAMES */
const monthNames: Record<Locale, string[]> = {
  ru: [
    "Январь",
    "Февраль",
    "Март",
    "Апрель",
    "Май",
    "Июнь",
    "Июль",
    "Август",
    "Сентябрь",
    "Октябрь",
    "Ноябрь",
    "Декабрь",
  ],
  bg: [
    "Януари",
    "Февруари",
    "Март",
    "Април",
    "Май",
    "Юни",
    "Юли",
    "Август",
    "Септември",
    "Октомври",
    "Ноември",
    "Декември",
  ],
  en: [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ],
};

/* -------------------------------------------------------------
   GET — secure + edge-safe
------------------------------------------------------------- */
export async function GET(
  request: NextRequest,
  context: { params: Promise<{ year: string; month: string }> }
) {
  /* ---------------- AUTH ---------------- */
  if (!isAuthorized(request)) {
    return new Response("Forbidden", {
      status: 403,
      headers: { "Cache-Control": "no-store" },
    });
  }

  /* ---------------- RATE LIMIT (Upstash if available) ---------------- */
  const ip = getClientIp(request);
  const rate = await checkRateLimit("og", ip);
  if (!rate.success) {
    return new Response("Too Many Requests", {
      status: 429,
      headers: {
        "Retry-After": String(rate.reset ?? 60),
        "Cache-Control": "no-store",
      },
    });
  }

  /* ---------------- PARAMS ---------------- */
  const { year: rawYear, month: rawMonth } = await context.params;

  const year = safeYear(rawYear);
  const monthNum = safeMonth(rawMonth);

  if (!year || !monthNum) {
    return new Response("Invalid params", { status: 400 });
  }

  /* ---------------- LOCALE ---------------- */
  const queryLang = request.nextUrl.searchParams.get("lang") ?? defaultLocale;
  const locale: Locale = isLocale(queryLang) ? queryLang : defaultLocale;

  // прогрев словаря + валидация locale
  await getDictionary(locale);

  /* ---------------- TEXT ---------------- */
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

  /* ---------------- IMAGE ---------------- */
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
    {
      width: 1200,
      height: 630,
      headers: {
        "Cache-Control": "public, max-age=86400, s-maxage=31536000, immutable",
      },
    }
  );
}
