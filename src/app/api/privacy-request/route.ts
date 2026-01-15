// src/app/api/privacy-request/route.ts
import { NextResponse } from "next/server"
import { checkRateLimit } from "@/lib/security/rateLimit"
import crypto from "crypto"

/* -------------------------------------------------------------
   SECURITY CONFIG
------------------------------------------------------------- */
const MAX_TEXT_LENGTH = 2000
const MAX_FIELDS = 10
const MAX_EMAIL_LENGTH = 120
const MAX_TYPE_LENGTH = 40

/* -------------------------------------------------------------
   LOGGING HELPERS (GDPR-safe)
------------------------------------------------------------- */
function makeRequestId() {
  return crypto.randomUUID?.() ?? crypto.randomBytes(16).toString("hex")
}

function maskEmail(email: string) {
  const [u, d] = email.split("@")
  if (!u || !d) return "***"

  const uMasked =
    u.length <= 2 ? `${u[0] ?? "*"}*` : `${u[0]}***${u[u.length - 1]}`

  const parts = d.split(".")
  const name = parts[0] ?? ""
  const tld = parts.slice(1).join(".")

  const dMasked =
    name.length <= 2
      ? `${name[0] ?? "*"}*`
      : `${name[0]}***${name[name.length - 1]}`

  return `${uMasked}@${dMasked}${tld ? "." + tld : ""}`
}

/* -------------------------------------------------------------
   IP HELPER (rate-limit only, NEVER logged)
------------------------------------------------------------- */
function getClientIp(req: Request): string {
  const xff = req.headers.get("x-forwarded-for")
  if (xff) return xff.split(",")[0].trim()

  const realIp = req.headers.get("x-real-ip")
  if (realIp) return realIp

  return "unknown"
}

/* -------------------------------------------------------------
   POST /api/privacy-request
------------------------------------------------------------- */
export async function POST(req: Request) {
  const requestId = makeRequestId()

  try {
    /* ---------------- IP + RATE LIMIT ---------------- */
    const ip = getClientIp(req)

    const rate = await checkRateLimit("privacy", ip)
    if (!rate.success) {
      // GDPR: никогда не раскрываем ошибки
      return NextResponse.json({ ok: true, requestId })
    }

    /* ---------------- PARSE FORM ---------------- */
    let form: FormData
    try {
      form = await req.formData()
    } catch {
      return NextResponse.json({ ok: true, requestId })
    }

    /* ---------------- FIELD COUNT LIMIT ---------------- */
    const entries = Array.from(form.entries())
    if (entries.length > MAX_FIELDS) {
      return NextResponse.json({ ok: true, requestId })
    }

    /* ---------------- HONEYPOT ---------------- */
    if (form.get("company")) {
      // bot
      return NextResponse.json({ ok: true, requestId })
    }

    /* ---------------- EXTRACT FIELDS ---------------- */
    const email = String(form.get("email") ?? "").trim()
    const requestType = String(form.get("type") ?? "").trim()
    const message = String(form.get("message") ?? "").trim()
    const lang = String(form.get("lang") ?? "en").trim()

    /* ---------------- BASIC VALIDATION ---------------- */
    if (
      !email ||
      !email.includes("@") ||
      email.length > MAX_EMAIL_LENGTH
    ) {
      return NextResponse.json({ ok: true, requestId })
    }

    if (
      !requestType ||
      requestType.length > MAX_TYPE_LENGTH
    ) {
      return NextResponse.json({ ok: true, requestId })
    }

    if (message.length > MAX_TEXT_LENGTH) {
      return NextResponse.json({ ok: true, requestId })
    }

    /* -------------------------------------------------
       HANDLE GDPR REQUEST (safe side effects only)
       - email / webhook / CRM / ticket system
       - НИКОГДА не бросаем ошибку наружу
    -------------------------------------------------- */

    console.info("📄 Privacy request received", {
      requestId,
      email: maskEmail(email),
      requestType,
      lang,
      at: new Date().toISOString(),
    })

    /* ---------------- SUCCESS ---------------- */
    return NextResponse.json({ ok: true, requestId })
  } catch (err) {
    console.error("🔥 Privacy request fatal error", {
      requestId,
      error: err instanceof Error ? err.message : String(err),
    })

    // GDPR endpoints must never leak errors
    return NextResponse.json({ ok: true, requestId })
  }
}
