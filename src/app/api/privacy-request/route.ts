import { NextResponse } from "next/server";
import { checkRateLimit } from "@/lib/security/rateLimit";
import crypto from "crypto";

/* -------------------------------------------------------------
   SECURITY CONFIG
------------------------------------------------------------- */
const MAX_TEXT_LENGTH = 2000;
const MAX_EMAIL_LENGTH = 120;
const MAX_TYPE_LENGTH = 40;

/* -------------------------------------------------------------
   LOGGING HELPERS (GDPR-safe)
------------------------------------------------------------- */
function makeRequestId() {
  return crypto.randomUUID?.() ?? crypto.randomBytes(16).toString("hex");
}

function maskEmail(email: string) {
  const [u, d] = email.split("@");
  if (!u || !d) return "***";

  const uMasked =
    u.length <= 2 ? `${u[0] ?? "*"}*` : `${u[0]}***${u[u.length - 1]}`;

  const parts = d.split(".");
  const name = parts[0] ?? "";
  const tld = parts.slice(1).join(".");

  const dMasked =
    name.length <= 2
      ? `${name[0] ?? "*"}*`
      : `${name[0]}***${name[name.length - 1]}`;

  return `${uMasked}@${dMasked}${tld ? "." + tld : ""}`;
}

/* -------------------------------------------------------------
   IP HELPER (rate-limit only, NEVER logged)
------------------------------------------------------------- */
function getClientIp(req: Request): string {
  const xff = req.headers.get("x-forwarded-for");
  if (xff) return xff.split(",")[0].trim();

  const realIp = req.headers.get("x-real-ip");
  if (realIp) return realIp;

  return "unknown";
}

/* -------------------------------------------------------------
   CLOUDFLARE TURNSTILE VERIFY (soft-fail)
------------------------------------------------------------- */
async function verifyTurnstile(
  token: string,
  ip: string
): Promise<boolean> {
  const secret = process.env.TURNSTILE_SECRET_KEY;

  if (!secret) {
    console.warn("⚠️ Turnstile secret missing — soft allow");
    return true;
  }

  try {
    const res = await fetch(
      "https://challenges.cloudflare.com/turnstile/v0/siteverify",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
        body: new URLSearchParams({
          secret,
          response: token,
          remoteip: ip,
        }),
      }
    );

    const data: {
      success: boolean;
      "error-codes"?: string[];
    } = await res.json();

    if (!data.success) {
      console.warn("⚠️ Turnstile failed", data["error-codes"]);
    }

    return data.success;
  } catch (err) {
    console.error("⚠️ Turnstile verify error — soft allow", err);
    return true;
  }
}

/* -------------------------------------------------------------
   POST /api/privacy-request
------------------------------------------------------------- */
export async function POST(req: Request) {
  const requestId = makeRequestId();

  try {
    /* ---------------- IP + RATE LIMIT ---------------- */
    const ip = getClientIp(req);

    const rate = await checkRateLimit("privacy", ip);
    if (!rate.success) {
      // GDPR: never reveal errors
      return NextResponse.json({ ok: true, requestId });
    }

    /* ---------------- PARSE JSON ---------------- */
    let body: unknown;
    try {
      body = await req.json();
    } catch {
      return NextResponse.json({ ok: true, requestId });
    }

    if (!body || typeof body !== "object") {
      return NextResponse.json({ ok: true, requestId });
    }

    const {
      fullName,
      email,
      requestType,
      message,
      locale,
      turnstileToken,
      website, // honeypot
    } = body as Record<string, unknown>;

    /* ---------------- HONEYPOT ---------------- */
    if (typeof website === "string" && website.trim() !== "") {
      return NextResponse.json({ ok: true, requestId });
    }

    /* ---------------- TURNSTILE ---------------- */
    if (typeof turnstileToken !== "string") {
      return NextResponse.json({ ok: true, requestId });
    }

    const turnstileOk = await verifyTurnstile(turnstileToken, ip);
    if (!turnstileOk) {
      return NextResponse.json({ ok: true, requestId });
    }

    /* ---------------- BASIC VALIDATION ---------------- */
    const emailStr = String(email ?? "").trim();
    const typeStr = String(requestType ?? "").trim();
    const messageStr = String(message ?? "").trim();
    const lang = String(locale ?? "en").trim();

    if (
      !emailStr ||
      !emailStr.includes("@") ||
      emailStr.length > MAX_EMAIL_LENGTH
    ) {
      return NextResponse.json({ ok: true, requestId });
    }

    if (!typeStr || typeStr.length > MAX_TYPE_LENGTH) {
      return NextResponse.json({ ok: true, requestId });
    }

    if (messageStr.length > MAX_TEXT_LENGTH) {
      return NextResponse.json({ ok: true, requestId });
    }

    /* -------------------------------------------------
       HANDLE GDPR REQUEST (safe side effects only)
       - email / webhook / CRM / ticket system
       - NEVER throw outward errors
    -------------------------------------------------- */

    console.info("📄 Privacy request received", {
      requestId,
      email: maskEmail(emailStr),
      requestType: typeStr,
      lang,
      at: new Date().toISOString(),
    });

/* ---------------- SEND TO CLOUDFLARE WORKER ---------------- */
await fetch("https://gdpr-mailer-1.corebitsystems-office.workers.dev", {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    fullName,
    email: emailStr,
    requestType: typeStr,
    message: messageStr,
    locale: lang,
  }),
});

    /* ---------------- SUCCESS ---------------- */
    return NextResponse.json({ ok: true, requestId });
  } catch (err) {
    console.error("🔥 Privacy request fatal error", {
      requestId,
      error: err instanceof Error ? err.message : String(err),
    });

    // GDPR endpoints must never leak errors
    return NextResponse.json({ ok: true, requestId });
  }
}
