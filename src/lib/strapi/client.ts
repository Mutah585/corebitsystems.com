// src/lib/strapi/client.ts
const STRAPI_URL = process.env.STRAPI_URL!;
const STRAPI_TOKEN = process.env.STRAPI_TOKEN;

export async function strapiFetch<T>(path: string): Promise<T> {
  const headers: HeadersInit = {};

  // ✅ добавляем токен ТОЛЬКО если он реально нужен
  if (STRAPI_TOKEN) {
    headers.Authorization = `Bearer ${STRAPI_TOKEN}`;
  }

  const res = await fetch(`${STRAPI_URL}/api${path}`, {
    headers,
    next: { revalidate: 60 },
  });

  if (!res.ok) {
    throw new Error(`Strapi error: ${res.status}`);
  }

  return res.json();
}
