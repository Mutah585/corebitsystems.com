// src/lib/strapi/archive.ts
import "server-only";

import type { Locale } from "@/lib/i18n";
import { toStrapiLocale } from "@/lib/strapi/strapiLocale";

interface StrapiPostDate {
  publishedAt?: string;
}

/**
 * Возвращает список лет с количеством постов
 * Строго по locale
 * CMS optional — при ошибках возвращает []
 */
export async function fetchArchiveYears(
  locale: Locale
): Promise<{ year: string; count: number }[]> {
  const RAW_STRAPI_URL = process.env.STRAPI_URL;

  // ❗ CMS optional
  if (!RAW_STRAPI_URL) {
    return [];
  }

  const STRAPI_API_URL = RAW_STRAPI_URL.endsWith("/api")
    ? RAW_STRAPI_URL
    : `${RAW_STRAPI_URL.replace(/\/$/, "")}/api`;

  const strapiLocale = toStrapiLocale(locale);

  let res: Response;

  try {
    res = await fetch(
      `${STRAPI_API_URL}/posts` +
        `?locale=${strapiLocale}` +
        `&fields[0]=publishedAt` +
        `&sort[0]=publishedAt:desc`,
      {
        next: { revalidate: 300 },
      }
    );
  } catch (err) {
    // network / DNS / timeout
    if (process.env.NODE_ENV === "development") {
      console.info("[Strapi offline] archive years fallback");
    } else {
      console.error("[Strapi fetch failed]", err);
    }
    return [];
  }

  if (!res.ok) {
    if (process.env.NODE_ENV === "development") {
      console.info("[Strapi response error]", res.status, await res.text());
    }
    return [];
  }

  let json: { data?: StrapiPostDate[] };

  try {
    json = await res.json();
  } catch {
    return [];
  }

  if (!Array.isArray(json.data)) {
    return [];
  }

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