// src/lib/strapi/contact.ts
import "server-only";

const RAW = process.env.STRAPI_URL;
const TOKEN = process.env.STRAPI_CONTACT_TOKEN;

if (!RAW) throw new Error("STRAPI_URL missing");
if (!TOKEN) throw new Error("STRAPI_CONTACT_TOKEN missing");

const STRAPI_API_URL = RAW.endsWith("/api") ? RAW : `${RAW.replace(/\/$/, "")}/api`;

export async function createContactRequest(data: {
  name: string;
  email: string;
  message: string;
  locale: string;

  phone?: string;
  company?: string;
  page?: string;

  ip?: string;
  userAgent?: string;
}) {
  const res = await fetch(`${STRAPI_API_URL}/contact-requests`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${TOKEN}`,
    },
    body: JSON.stringify({ data }),
  });

  if (!res.ok) {
    const txt = await res.text().catch(() => "");
    throw new Error(`Strapi contact create failed: ${res.status} ${txt}`);
  }

  return res.json();
}
