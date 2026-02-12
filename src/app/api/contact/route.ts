import { NextResponse } from "next/server"
import { checkRateLimit } from "@/lib/security/rateLimit"
import { Resend } from "resend"
/* -------------------------------------------------------------
   SECURITY CONFIG
------------------------------------------------------------- */
const MAX_NAME_LENGTH = 80
const MAX_EMAIL_LENGTH = 120
const MAX_MESSAGE_LENGTH = 2000

function getResendClient() {
  const key = process.env.RESEND_API_KEY
  if (!key) return null
  return new Resend(key)
}
/* -------------------------------------------------------------
   IP HELPER (Cloudflare / Vercel safe)
------------------------------------------------------------- */
function getClientIp(req: Request): string {
  const xff = req.headers.get("x-forwarded-for")
  if (xff) return xff.split(",")[0].trim()

  const realIp = req.headers.get("x-real-ip")
  if (realIp) return realIp

  return "unknown"
}

/* -------------------------------------------------------------
   CLOUDFLARE TURNSTILE VERIFY
------------------------------------------------------------- */
async function verifyTurnstile(token: string, ip: string): Promise<boolean> {
  const secret = process.env.TURNSTILE_SECRET_KEY
  if (!secret) {
    console.warn("⚠️ Turnstile secret missing — soft allow")
    return true // soft-fail
  }

  try {
    const res = await fetch(
      "https://challenges.cloudflare.com/turnstile/v0/siteverify",
      {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams({
          secret,
          response: token,
          remoteip: ip,
        }),
      }
    )

    const data: {
      success: boolean
      "error-codes"?: string[]
    } = await res.json()

    if (!data.success) {
      console.warn("⚠️ Turnstile failed:", data["error-codes"])
    }

    return data.success
  } catch (err) {
    console.error("⚠️ Turnstile network error — soft allow:", err)
    return true // soft-fail (Cloudflare outage)
  }
}

/* -------------------------------------------------------------
   POST /api/contact
------------------------------------------------------------- */
export async function POST(req: Request) {
  try {
    /* ---------------- IP + RATE LIMIT ---------------- */
    const ip = getClientIp(req)

    const rate = await checkRateLimit("contact", ip)
    if (!rate.success) {
      return NextResponse.json(
        { ok: false, reason: "rate_limit" },
        {
          status: 429,
          headers: {
            "Retry-After": String(rate.reset ?? 60),
          },
        }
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

    const {
      name,
      email,
      message,
      formLocale,
      website,
      turnstileToken,
    } = body

    /* ---------------- HONEYPOT ---------------- */
    if (website && typeof website === "string" && website.trim() !== "") {
      return NextResponse.json({ ok: true }, { status: 200 })
    }

    /* ---------------- TURNSTILE ---------------- */
    if (!turnstileToken || typeof turnstileToken !== "string") {
      return NextResponse.json(
        { ok: false, reason: "turnstile_missing" },
        { status: 400 }
      )
    }

    const turnstileOk = await verifyTurnstile(turnstileToken, ip)
    if (!turnstileOk) {
      return NextResponse.json(
        { ok: false, reason: "turnstile_invalid" },
        { status: 403 }
      )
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
    try {
      const res = await fetch(`${STRAPI_API_URL}/contact-requests`, {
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
      })

      if (!res.ok) {
        const text = await res.text().catch(() => "NO_DETAILS")
        console.error("❌ Strapi error:", text)

        return NextResponse.json(
          { ok: false, reason: "strapi_error" },
          { status: 200 }
        )
      }
    } catch (err) {
      console.error("❌ Strapi network error:", err)
      return NextResponse.json(
        { ok: false, reason: "network_error" },
        { status: 200 }
      )
    }

     /* ---------------- SEND EMAIL (RESEND) ---------------- */
    try {
      const resend = getResendClient()
      const TO = process.env.CONTACT_EMAIL_TO
      const FROM = process.env.CONTACT_EMAIL_FROM

      if (resend && TO && FROM) {
        const subject = `New contact request — ${name.trim()} (${formLocale})`

        await resend.emails.send({
          from: FROM, // например: "Corebit Systems <noreply@corebitsystems.io>"
          to: TO,     // например: "hello@corebitsystems.io"
          replyTo: email.trim().toLowerCase(),
          subject,
          text: [
            `Name: ${name.trim()}`,
            `Email: ${email.trim().toLowerCase()}`,
            `Locale: ${formLocale}`,
            `IP: ${ip}`,
            "",
            "Message:",
            message.trim(),
          ].join("\n"),
        })
      } else {
        // Resend не настроен — тихо пропускаем
      }
    } catch (err) {
      console.error("⚠️ Resend email error:", err)
      // email fail не должен ломать лид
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
