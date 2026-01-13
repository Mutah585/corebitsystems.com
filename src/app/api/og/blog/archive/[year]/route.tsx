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

  // TTL cleanup (lazy, edge-safe)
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
   SAFE HELPERS
------------------------------------------------------------- */
function isLocale(x: string): x is Locale {
  return locales.includes(x as Locale);
}

function safeYear(input: string): string | null {
  return /^\d{4}$/.test(input) ? input : null;
}

function getClientIp(req: NextRequest): string {
  const forwarded = req.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0].trim();
  return "unknown";
}

/* -------------------------------------------------------------
   GET
------------------------------------------------------------- */
export async function GET(
  request: NextRequest,
  context: { params: Promise<{ year: string }> }
) {
  /* RATE LIMIT */
  const ip = getClientIp(request);
  if (!rateLimit(ip)) {
    return new Response("Too many requests", { status: 429 });
  }

  const { year: rawYear } = await context.params;

  const year = safeYear(rawYear);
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
        {/* Glow */}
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

        {/* Title */}
        <div
          style={{
            fontSize: 92,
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
