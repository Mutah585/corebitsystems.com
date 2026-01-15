import { ImageResponse } from "next/og"
import type { NextRequest } from "next/server"
import { getDictionary } from "@/lib/dictionary"
import { locales, defaultLocale, type Locale } from "@/lib/i18n"
import { checkRateLimit } from "@/lib/security/rateLimit"

export const runtime = "edge"

/* -------------------------------------------------------------
   SAFE HELPERS
------------------------------------------------------------- */
function isLocale(x: string): x is Locale {
  return locales.includes(x as Locale)
}

function safeYear(input: string): string | null {
  return /^\d{4}$/.test(input) ? input : null
}

function getClientIp(req: NextRequest): string {
  const forwarded = req.headers.get("x-forwarded-for")
  if (forwarded) return forwarded.split(",")[0].trim()

  const realIp = req.headers.get("x-real-ip")
  if (realIp) return realIp

  return "unknown"
}

/* -------------------------------------------------------------
   GET
------------------------------------------------------------- */
export async function GET(
  request: NextRequest,
  context: { params: Promise<{ year: string }> }
) {
  /* ---------------- INTERNAL TOKEN ---------------- */
  const token = request.nextUrl.searchParams.get("token")
  if (token !== process.env.INTERNAL_API_SECRET) {
    return new Response("Forbidden", { status: 403 })
  }

  /* ---------------- RATE LIMIT ---------------- */
  const ip = getClientIp(request)
  const rate = await checkRateLimit("og", ip)
  if (!rate.success) {
    return new Response("Too Many Requests", { status: 429 })
  }

  /* ---------------- PARAMS ---------------- */
  const { year: rawYear } = await context.params
  const year = safeYear(rawYear)
  if (!year) {
    return new Response("Invalid year", { status: 400 })
  }

  const queryLang = request.nextUrl.searchParams.get("lang") ?? defaultLocale
  const locale: Locale = isLocale(queryLang) ? queryLang : defaultLocale

  await getDictionary(locale)

  /* ---------------- TEXT ---------------- */
  const title =
    locale === "en"
      ? `Archive ${year}`
      : locale === "bg"
      ? `Архив ${year}`
      : `Архив ${year}`

  const subtitle =
    locale === "ru"
      ? "Архив блога Corebit Systems"
      : locale === "bg"
      ? "Архив на блога Corebit Systems"
      : "Corebit Systems Blog Archive"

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
        "Cache-Control":
          "public, max-age=86400, s-maxage=31536000, immutable",
      },
    }
  )
}
