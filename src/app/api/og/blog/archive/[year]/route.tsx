// src/app/api/og/archive/[year]/route.ts
import { ImageResponse } from "next/og";
import type { NextRequest } from "next/server";
import { getDictionary } from "@/lib/dictionary";
import { locales, defaultLocale, type Locale } from "@/lib/i18n";
import { checkRateLimit } from "@/lib/security/rateLimit";

export const runtime = "edge";

/* -------------------------------------------------------------
   SAFE HELPERS
------------------------------------------------------------- */
function isLocale(x: string): x is Locale {
  return locales.includes(x as Locale);
}

function safeYear(input: string): string | null {
  return /^\d{4}$/.test(input) ? input : null;
}

function getClientIp(req: NextRequest): string {
  const cf = req.headers.get("cf-connecting-ip");
  if (cf) return cf.trim();

  const forwarded = req.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0].trim();

  const realIp = req.headers.get("x-real-ip");
  if (realIp) return realIp.trim();

  return "unknown";
}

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
 * Optional hard token (do not block social previews):
 * - if INTERNAL_API_SECRET is set:
 *   - social bots are allowed without token
 *   - normal clients may include token (optional)
 */
function hasValidToken(req: NextRequest): boolean {
  const required = process.env.INTERNAL_API_SECRET || "";
  if (!required) return true; // no secret -> fully public

  const token =
    req.nextUrl.searchParams.get("token") ||
    req.headers.get("x-internal-token") ||
    "";

  return token === required;
}

/* -------------------------------------------------------------
   GET
------------------------------------------------------------- */
export async function GET(
  request: NextRequest,
  context: { params: Promise<{ year: string }> }
) {
  /* ---------------- AUTH (SAFE) ----------------
     Never block social crawlers, otherwise OG previews break.
  ------------------------------------------------ */
  if (!hasValidToken(request) && !isSocialBot(request)) {
    // Для людей без токена можно не блокировать, но если хочешь — оставим 403.
    // Я оставляю 403, чтобы "вручную" не использовали эндпоинт без токена,
    // при этом соцсети будут работать.
    return new Response("Forbidden", {
      status: 403,
      headers: { "Cache-Control": "no-store" },
    });
  }

  /* ---------------- RATE LIMIT ---------------- */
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
  const { year: rawYear } = await context.params;
  const year = safeYear(rawYear);
  if (!year) {
    return new Response("Invalid year", { status: 400 });
  }

  const queryLang = request.nextUrl.searchParams.get("lang") ?? defaultLocale;
  const locale: Locale = isLocale(queryLang) ? queryLang : defaultLocale;

  // если словарь не нужен реально — можно убрать, но оставим как "прогрев"
  await getDictionary(locale);

  /* ---------------- TEXT ---------------- */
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
          background: "linear-gradient(135deg, #001018, #001F29)",
          color: "white",
          fontFamily:
            "Inter, system-ui, -apple-system, BlinkMacSystemFont, sans-serif",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "radial-gradient(circle at 30% 40%, rgba(0,194,194,0.35), transparent 60%)",
            filter: "blur(80px)",
            pointerEvents: "none",
          }}
        />

        <div style={{ fontSize: 92, fontWeight: 300, marginBottom: 20 }}>
          {title}
        </div>

        <div style={{ fontSize: 32, opacity: 0.8 }}>{subtitle}</div>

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
        // Для OG отлично: X всё равно кэшит, а CDN пусть держит долго
        "Cache-Control": "public, s-maxage=86400, stale-while-revalidate=604800",
      },
    }
  );
}
