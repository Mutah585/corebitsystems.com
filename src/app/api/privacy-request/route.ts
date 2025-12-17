// src/app/api/privacy-request/route.ts
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const form = await req.formData();

  // honeypot
  if (form.get("company")) {
    return NextResponse.json({ ok: true });
  }

  // тут можно:
  // - отправить email
  // - сохранить в CRM
  // - webhook

  return NextResponse.json({ ok: true });
}
