import { NextResponse } from "next/server";
import { Resend } from "resend";
import { locales } from "@/lib/i18n";
import { rateLimiters } from "@/lib/security/rateLimit";

function error(reason: string, status: number, headers?: HeadersInit) {
  return NextResponse.json({ ok: false, reason }, { status, headers });
}

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  if (!body || typeof body !== "object" || Array.isArray(body)) return error("invalid_json", 400);

  const { name, email, message, formLocale, website, turnstileToken } = body;

  if (typeof website === "string" && website.trim()) return NextResponse.json({ ok: true });
  if (typeof name !== "string" || name.trim().length < 2 || name.length > 80) return error("name_invalid", 400);
  if (typeof email !== "string" || email.length > 120 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) return error("email_invalid", 400);
  if (typeof message !== "string" || message.trim().length < 10 || message.length > 2000) return error("message_invalid", 400);
  if (!locales.some((locale) => locale === formLocale)) return error("locale_invalid", 400);
  if (typeof turnstileToken !== "string" || !turnstileToken || turnstileToken.length > 2048) return error("turnstile_missing", 400);

  const { RESEND_API_KEY, CONTACT_EMAIL_FROM, CONTACT_EMAIL_TO, TURNSTILE_SECRET_KEY } = process.env;
  if (!rateLimiters || !RESEND_API_KEY || !CONTACT_EMAIL_FROM || !CONTACT_EMAIL_TO || !TURNSTILE_SECRET_KEY) {
    return error("contact_unavailable", 503);
  }

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim()
    || request.headers.get("x-real-ip") || "unknown";

  try {
    const rate = await rateLimiters.contact.limit(ip);
    if (rate.reason === "timeout") return error("contact_unavailable", 503);
    if (!rate.success) {
      const seconds = Math.max(1, Math.ceil((rate.reset - Date.now()) / 1000));
      return error("rate_limit", 429, { "Retry-After": String(seconds) });
    }

    const verification = new URLSearchParams({ secret: TURNSTILE_SECRET_KEY, response: turnstileToken });
    if (ip !== "unknown") verification.set("remoteip", ip);
    const response = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      body: verification,
      signal: AbortSignal.timeout(5000),
    });
    if (!response.ok) return error("contact_unavailable", 503);
    const result = await response.json();
    if (result.success !== true) return error("turnstile_invalid", 403);

    const cleanName = name.trim().replace(/[\r\n]+/g, " ");
    const cleanEmail = email.trim().toLowerCase();
    const { error: sendError } = await new Resend(RESEND_API_KEY).emails.send({
      from: CONTACT_EMAIL_FROM,
      to: CONTACT_EMAIL_TO,
      replyTo: cleanEmail,
      subject: `New contact request — ${cleanName} (${formLocale})`,
      text: `Name: ${cleanName}\nEmail: ${cleanEmail}\nLocale: ${formLocale}\n\nMessage:\n${message.trim()}`,
    });
    if (sendError) return error("delivery_failed", 502);

    return NextResponse.json({ ok: true });
  } catch {
    return error("contact_unavailable", 503);
  }
}
