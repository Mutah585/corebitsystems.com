import { NextResponse } from "next/server"

/* -------------------------------------------------------------
   SECURITY CONFIG
------------------------------------------------------------- */
const RATE_LIMIT_WINDOW = 60_000 // 1 минута
const RATE_LIMIT_MAX = 5         // 5 сообщений / мин / IP

const MAX_NAME_LENGTH = 80
const MAX_EMAIL_LENGTH = 120
const MAX_MESSAGE_LENGTH = 2000

/* -------------------------------------------------------------
   RATE LIMIT (in-memory + TTL)
------------------------------------------------------------- */
const ipStore = new Map<string, { count: number; ts: number }>()

function pruneIpStore(now: number) {
  for (const [ip, entry] of ipStore) {
    if (now - entry.ts > RATE_LIMIT_WINDOW) {
      ipStore.delete(ip)
    }
  }
}

function rateLimit(ip: string): boolean {
  const now = Date.now()

  // Lazy TTL cleanup (safe for serverless)
  pruneIpStore(now)

  const entry = ipStore.get(ip)

  if (!entry) {
    ipStore.set(ip, { count: 1, ts: now })
    return true
  }

  if (entry.count >= RATE_LIMIT_MAX) return false

  entry.count++
  return true
}

/* -------------------------------------------------------------
   IP HELPER
------------------------------------------------------------- */
function getClientIp(req: Request): string {
  const forwarded = req.headers.get("x-forwarded-for")
  if (forwarded) return forwarded.split(",")[0].trim()
  return "unknown"
}

/* -------------------------------------------------------------
   POST /api/contact
------------------------------------------------------------- */
export async function POST(req: Request) {
  try {
    /* ---------------- IP + RATE LIMIT ---------------- */
    const ip = getClientIp(req)

    if (!rateLimit(ip)) {
      return NextResponse.json(
        { ok: false, reason: "rate_limit" },
        { status: 429 }
      )
    }

    /* ---------------- PARSE BODY ---------------- */
    const body = await req.json().catch(() => null)

    if (!body || typeof body !== "object") {
      return NextResponse.json(
        { ok: false, reason: "invalid_json" },
        { status: 400 }
      )
    }

    const { name, email, message, formLocale, website } = body
    // website — honeypot (должно быть пусто)

    /* ---------------- HONEYPOT ---------------- */
    if (website && typeof website === "string" && website.trim() !== "") {
      // Бот — притворяемся, что всё ок
      return NextResponse.json({ ok: true }, { status: 200 })
    }

    /* ---------------- VALIDATION ---------------- */
    if (
      !name ||
      typeof name !== "string" ||
      name.trim().length < 2 ||
      name.length > MAX_NAME_LENGTH
    ) {
      return NextResponse.json(
        { ok: false, reason: "name_invalid" },
        { status: 400 }
      )
    }

    if (
      !email ||
      typeof email !== "string" ||
      email.length > MAX_EMAIL_LENGTH ||
      !email.includes("@")
    ) {
      return NextResponse.json(
        { ok: false, reason: "email_invalid" },
        { status: 400 }
      )
    }

    if (
      !message ||
      typeof message !== "string" ||
      message.trim().length < 10 ||
      message.length > MAX_MESSAGE_LENGTH
    ) {
      return NextResponse.json(
        { ok: false, reason: "message_invalid" },
        { status: 400 }
      )
    }

    if (!formLocale || typeof formLocale !== "string") {
      return NextResponse.json(
        { ok: false, reason: "locale_invalid" },
        { status: 400 }
      )
    }

    /* ---------------- BASIC SPAM HEURISTICS ---------------- */
    const spamPatterns = [
      /http(s)?:\/\//i,
      /viagra|casino|crypto|btc|loan/i,
      /<a\s/i,
    ]

    if (spamPatterns.some((p) => p.test(message))) {
      // Тихо проглатываем спам
      return NextResponse.json({ ok: true }, { status: 200 })
    }

    /* ---------------- ENV CHECK ---------------- */
    const RAW_STRAPI_URL = process.env.STRAPI_URL
    const STRAPI_TOKEN = process.env.STRAPI_CONTACT_TOKEN

    if (!RAW_STRAPI_URL || !STRAPI_TOKEN) {
      console.warn("⚠️ Contact API: Strapi disabled")
      return NextResponse.json(
        { ok: false, reason: "cms_disabled" },
        { status: 200 }
      )
    }

    const STRAPI_API_URL = RAW_STRAPI_URL.endsWith("/api")
      ? RAW_STRAPI_URL
      : `${RAW_STRAPI_URL.replace(/\/$/, "")}/api`

    /* ---------------- SEND TO STRAPI ---------------- */
    let strapiResponse: Response

    try {
      strapiResponse = await fetch(
        `${STRAPI_API_URL}/contact-requests`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${STRAPI_TOKEN}`,
          },
          body: JSON.stringify({
            data: {
              name: name.trim(),
              email: email.trim().toLowerCase(),
              message: message.trim(),
              formLocale,
              ip,
            },
          }),
        }
      )
    } catch (networkError) {
      console.error("❌ Strapi offline:", networkError)
      return NextResponse.json(
        { ok: false, reason: "network_error" },
        { status: 200 }
      )
    }

    if (!strapiResponse.ok) {
      const errorText = await strapiResponse.text().catch(() => "NO_DETAILS")
      console.error("❌ Strapi error:", errorText)
      return NextResponse.json(
        { ok: false, reason: "strapi_error" },
        { status: 200 }
      )
    }

    /* ---------------- SUCCESS ---------------- */
    return NextResponse.json({ ok: true }, { status: 200 })

  } catch (err) {
    console.error("🔥 Contact API fatal error:", err)
    return NextResponse.json(
      { ok: false, reason: "server_error" },
      { status: 500 }
    )
  }
}
