// src/lib/strapi/contact.ts
import "server-only";

type ContactPayload = {
  name: string;
  email: string;
  message: string;
  locale: string;

  phone?: string;
  company?: string;
  page?: string;

  ip?: string;
  userAgent?: string;
};

type ContactResult =
  | { ok: true }
  | { ok: false; reason: string };

/* ------------------------------------------------------------
 * Helpers
 * ---------------------------------------------------------- */

function getApiConfig(): { url: string; token: string } | null {
  const RAW = process.env.STRAPI_URL;
  const TOKEN = process.env.STRAPI_CONTACT_TOKEN;

  if (!RAW || !TOKEN) return null;

  const url = RAW.endsWith("/api")
    ? RAW
    : `${RAW.replace(/\/$/, "")}/api`;

  return { url, token: TOKEN };
}

/* ------------------------------------------------------------
 * Create contact request (FAIL-SAFE)
 * ---------------------------------------------------------- */

export async function createContactRequest(
  data: ContactPayload
): Promise<ContactResult> {
  const cfg = getApiConfig();

  // ❗ CMS optional — форма не должна валить сайт
  if (!cfg) {
    if (process.env.NODE_ENV === "development") {
      console.info("[Contact] Strapi disabled — skipping send");
    }
    return { ok: false, reason: "cms_disabled" };
  }

  let res: Response;

  try {
    res = await fetch(`${cfg.url}/contact-requests`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${cfg.token}`,
      },
      body: JSON.stringify({ data }),
    });
  } catch (err) {
    console.error("[Contact] Fetch failed", err);
    return { ok: false, reason: "network_error" };
  }

  if (!res.ok) {
    if (process.env.NODE_ENV === "development") {
      const txt = await res.text().catch(() => "");
      console.info(
        "[Contact] Strapi error",
        res.status,
        txt
      );
    }
    return { ok: false, reason: "strapi_error" };
  }

  return { ok: true };
}
