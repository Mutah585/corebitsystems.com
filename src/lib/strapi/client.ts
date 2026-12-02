// src/lib/strapi/client.ts

const STRAPI_TOKEN = process.env.STRAPI_TOKEN;

export async function strapiFetch<T>(
  path: string
): Promise<T | null> {
  const STRAPI_URL = process.env.STRAPI_URL;

  // ❗ CMS optional — если нет URL, просто выходим
  if (!STRAPI_URL || process.env.STRAPI_ENABLED === "false") {
    return null;
  }

  const headers: HeadersInit = {};

  if (STRAPI_TOKEN) {
    headers.Authorization = `Bearer ${STRAPI_TOKEN}`;
  }

  let res: Response;

  try {
    res = await fetch(`${STRAPI_URL}/api${path}`, {
      headers,
      signal: AbortSignal.timeout(3500),
      next: { revalidate: 60 },
    });
  } catch {
    // network / DNS / timeout
    return null;
  }

  // ❗ никаких throw — только graceful fallback
  if (!res.ok) {
    return null;
  }

  try {
    return (await res.json()) as T;
  } catch {
    return null;
  }
}
