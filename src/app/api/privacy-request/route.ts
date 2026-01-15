import { NextResponse } from "next/server"
import { checkRateLimit } from "@/lib/security/rateLimit"

/* -------------------------------------------------------------
   SECURITY CONFIG
------------------------------------------------------------- */
const MAX_TEXT_LENGTH = 2000
const MAX_FIELDS = 10
const MAX_EMAIL_LENGTH = 120
const MAX_TYPE_LENGTH = 40

/* -------------------------------------------------------------
   IP HELPER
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
  try {
    /* ---------------- IP + RATE LIMIT ---------------- */
    const ip = getClientIp(req)

    const rate = await checkRateLimit("privacy", ip)
    if (!rate.success) {
      // GDPR: никогда не раскрываем ошибки
      return NextResponse.json({ ok: true })
    }

    /* ---------------- PARSE FORM ---------------- */
    let form: FormData
    try {
      form = await req.formData()
    } catch {
      return NextResponse.json({ ok: true })
    }

    /* ---------------- FIELD COUNT LIMIT ---------------- */
    const entries = Array.from(form.entries())
    if (entries.length > MAX_FIELDS) {
      return NextResponse.json({ ok: true })
    }

    /* ---------------- HONEYPOT ---------------- */
    if (form.get("company")) {
      // bot
      return NextResponse.json({ ok: true })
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
      return NextResponse.json({ ok: true })
    }

    if (
      !requestType ||
      requestType.length > MAX_TYPE_LENGTH
    ) {
      return NextResponse.json({ ok: true })
    }

    if (message.length > MAX_TEXT_LENGTH) {
      return NextResponse.json({ ok: true })
    }

    /* -------------------------------------------------
       HANDLE GDPR REQUEST (safe side effects only)
       - email / webhook / CRM / ticket system
       - НИКОГДА не бросаем ошибку наружу
    -------------------------------------------------- */

    console.info("📄 Privacy request received", {
      email,
      requestType,
      lang,
      ip,
      at: new Date().toISOString(),
    })

    /* ---------------- SUCCESS ---------------- */
    return NextResponse.json({ ok: true })
  } catch (err) {
    console.error("🔥 Privacy request fatal error:", err)
    // GDPR endpoints must never leak errors
    return NextResponse.json({ ok: true })
  }
}
