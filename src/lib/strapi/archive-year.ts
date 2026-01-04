import "server-only";

import type { Locale } from "@/lib/i18n";
import type { BlogPostPreview } from "@/types/blog";
import { mapStrapiPostToPreview } from "@/lib/strapi/adapters";

const RAW_STRAPI_URL = process.env.STRAPI_URL;
if (!RAW_STRAPI_URL) throw new Error("STRAPI_URL missing");
const POPULATE =
  "&populate[category][fields][0]=name&populate[category][fields][1]=slug" +
  "&populate[tags][fields][0]=name&populate[tags][fields][1]=slug";
const STRAPI_API_URL = RAW_STRAPI_URL.endsWith("/api")
  ? RAW_STRAPI_URL
  : `${RAW_STRAPI_URL.replace(/\/$/, "")}/api`;

/**
 * Посты за год
 */
export async function fetchArchiveYear(
  year: string,
  locale: Locale
): Promise<BlogPostPreview[]> {
  const from = `${year}-01-01`;
  const to = `${Number(year) + 1}-01-01`;

  const res = await fetch(
    `${STRAPI_API_URL}/posts` +
      `?locale=${locale}` +
      `&filters[publishedAt][$gte]=${from}` +
      `&filters[publishedAt][$lt]=${to}` +
      `&sort[0]=publishedAt:desc` +
      POPULATE,
    { next: { revalidate: 300 } }
  );

  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Strapi error ${res.status}: ${text}`);
  }

  const json: { data: unknown[] } = await res.json();
  return json.data.map((post) =>
    mapStrapiPostToPreview(post, locale)
  );
}

/**
 * Посты за месяц
 */
export async function fetchArchiveMonth(
  year: string,
  month: number,
  locale: Locale
): Promise<BlogPostPreview[]> {
  if (month < 1 || month > 12) {
    throw new Error(`Invalid month: ${month}`);
  }

  const from = `${year}-${String(month).padStart(2, "0")}-01`;
  const to =
    month === 12
      ? `${Number(year) + 1}-01-01`
      : `${year}-${String(month + 1).padStart(2, "0")}-01`;

  const res = await fetch(
    `${STRAPI_API_URL}/posts` +
      `?locale=${locale}` +
      `&filters[publishedAt][$gte]=${from}` +
      `&filters[publishedAt][$lt]=${to}` +
      `&sort[0]=publishedAt:desc` +
      POPULATE,
    { next: { revalidate: 300 } }
  );

  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Strapi error ${res.status}: ${text}`);
  }

  const json: { data: unknown[] } = await res.json();
  return json.data.map((post) =>
    mapStrapiPostToPreview(post, locale)
  );
}
