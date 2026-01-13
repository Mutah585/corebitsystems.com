import { NextResponse } from "next/server";

/* -------------------------------------------------------------
   SECURITY CONFIG
------------------------------------------------------------- */
const RATE_LIMIT_WINDOW = 60_000; // 1 минута
const RATE_LIMIT_MAX = 3;         // 3 запроса / мин / IP

const MAX_TEXT_LENGTH = 2000;
const MAX_FIELDS = 10;

/* -------------------------------------------------------------
   RATE LIMIT (in-memory + TTL)
------------------------------------------------------------- */
const ipStore = new Map<string, { count: number; ts: number }>();

function pruneIpStore(now: number) {
  for (const [ip, entry] of ipStore) {
    if (now - entry.ts > RATE_LIMIT_WINDOW) {
      ipStore.delete(ip);
    }
  }
}

function rateLimit(ip: string): boolean {
  const now = Date.now();

  // Lazy TTL cleanup (GDPR-safe, serverless-safe)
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
   IP HELPER
------------------------------------------------------------- */
function getClientIp(req: Request): string {
  const forwarded = req.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0].trim();
  return "unknown";
}

/* -------------------------------------------------------------
   POST /api/privacy-request
------------------------------------------------------------- */
export async function POST(req: Request) {
  try {
    /* ---------------- IP + RATE LIMIT ---------------- */
    const ip = getClientIp(req);

    if (!rateLimit(ip)) {
      // GDPR формы не должны раскрывать ошибки
      return NextResponse.json({ ok: true });
    }

    /* ---------------- PARSE FORM ---------------- */
    let form: FormData;
    try {
      form = await req.formData();
    } catch {
      return NextResponse.json({ ok: true });
    }

    /* ---------------- FIELD COUNT LIMIT ---------------- */
    const entries = Array.from(form.entries());
    if (entries.length > MAX_FIELDS) {
      return NextResponse.json({ ok: true });
    }

    /* ---------------- HONEYPOT ---------------- */
    if (form.get("company")) {
      // bot
      return NextResponse.json({ ok: true });
    }

    /* ---------------- EXTRACT FIELDS ---------------- */
    const email = String(form.get("email") ?? "").trim();
    const requestType = String(form.get("type") ?? "").trim();
    const message = String(form.get("message") ?? "").trim();
    const lang = String(form.get("lang") ?? "en").trim();

    /* ---------------- BASIC VALIDATION ---------------- */
    if (
      !email ||
      !email.includes("@") ||
      email.length > 120
    ) {
      return NextResponse.json({ ok: true });
    }

    if (
      !requestType ||
      requestType.length > 40
    ) {
      return NextResponse.json({ ok: true });
    }

    if (message.length > MAX_TEXT_LENGTH) {
      return NextResponse.json({ ok: true });
    }

    /* -------------------------------------------------
       HERE: handle GDPR request
       - send email
       - save to CRM
       - webhook
       - ticket system
    -------------------------------------------------- */

    console.info("📄 Privacy request received", {
      email,
      requestType,
      lang,
      ip,
      at: new Date().toISOString(),
    });

    /* ---------------- SUCCESS ---------------- */
    return NextResponse.json({ ok: true });

  } catch (err) {
    console.error("🔥 Privacy request fatal error:", err);
    // GDPR endpoints should never leak errors
    return NextResponse.json({ ok: true });
  }
}
