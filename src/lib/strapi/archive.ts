import "server-only";

const RAW_STRAPI_URL = process.env.STRAPI_URL;
if (!RAW_STRAPI_URL) {
  throw new Error("STRAPI_URL is not defined");
}

// Нормализация: всегда …/api
const STRAPI_API_URL = RAW_STRAPI_URL.endsWith("/api")
  ? RAW_STRAPI_URL
  : `${RAW_STRAPI_URL.replace(/\/$/, "")}/api`;

export async function fetchArchiveYears(): Promise<
  { year: string; count: number }[]
> {
  const res = await fetch(`${STRAPI_API_URL}/posts`, {
    next: { revalidate: 300 },
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Strapi error ${res.status}: ${text}`);
  }

  const json: {
    data: Array<{
      publishedAt?: string;
      createdAt?: string;
    }>;
  } = await res.json();

  const map = new Map<string, number>();

  for (const post of json.data) {
    const date = post.publishedAt ?? post.createdAt;
    if (!date) continue;

    const year = new Date(date).getFullYear().toString();
    map.set(year, (map.get(year) ?? 0) + 1);
  }

  return Array.from(map.entries())
    .map(([year, count]) => ({ year, count }))
    .sort((a, b) => Number(b.year) - Number(a.year));
}
