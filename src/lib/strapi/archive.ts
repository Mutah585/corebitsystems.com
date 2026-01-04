// src/lib/strapi/archive.ts
import "server-only";

import type { Locale } from "@/lib/i18n";

const RAW_STRAPI_URL = process.env.STRAPI_URL;
if (!RAW_STRAPI_URL) {
  throw new Error("STRAPI_URL is not defined");
}

const STRAPI_API_URL = RAW_STRAPI_URL.endsWith("/api")
  ? RAW_STRAPI_URL
  : `${RAW_STRAPI_URL.replace(/\/$/, "")}/api`;

interface StrapiPostDate {
  publishedAt?: string;
}

/**
 * Возвращает список лет с количеством постов
 * Строго по locale
 */
export async function fetchArchiveYears(
  locale: Locale
): Promise<{ year: string; count: number }[]> {
  const res = await fetch(
    `${STRAPI_API_URL}/posts` +
      `?locale=${locale}` +
      `&fields[0]=publishedAt` +
      `&sort[0]=publishedAt:desc`,
    {
      next: { revalidate: 300 },
    }
  );

  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Strapi error ${res.status}: ${text}`);
  }

  const json: { data: StrapiPostDate[] } = await res.json();

  const years = new Map<string, number>();

  for (const post of json.data) {
    if (!post.publishedAt) continue;

    const year = new Date(post.publishedAt).getFullYear().toString();
    years.set(year, (years.get(year) ?? 0) + 1);
  }

  return Array.from(years.entries())
    .map(([year, count]) => ({ year, count }))
    .sort((a, b) => Number(b.year) - Number(a.year));
}
