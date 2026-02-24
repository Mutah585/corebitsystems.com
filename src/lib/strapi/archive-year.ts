// src/lib/strapi/archive-year.ts
import "server-only";

import type { Locale } from "@/lib/i18n";
import type { BlogPostPreview } from "@/types/blog";
import { mapStrapiPostToPreview } from "@/lib/strapi/adapters";
import { toStrapiLocale } from "@/lib/strapi/strapiLocale";

/* ------------------------------------------------------------
 * Constants
 * ---------------------------------------------------------- */

const POPULATE =
  "&populate[category][fields][0]=name&populate[category][fields][1]=slug" +
  "&populate[tags][fields][0]=name&populate[tags][fields][1]=slug" +
  // ✅ REQUIRED: cover for BlogCard (otherwise it falls back to gradient)
  "&populate[cover]=true";

/* ------------------------------------------------------------
 * Helpers
 * ---------------------------------------------------------- */

function getApiUrl(): string | null {
  const RAW_STRAPI_URL = process.env.STRAPI_URL;
  if (!RAW_STRAPI_URL) return null;

  return RAW_STRAPI_URL.endsWith("/api")
    ? RAW_STRAPI_URL
    : `${RAW_STRAPI_URL.replace(/\/$/, "")}/api`;
}

async function safeFetch(url: string) {
  try {
    const res = await fetch(url, { next: { revalidate: 300 } });

    if (!res.ok) {
      if (process.env.NODE_ENV === "development") {
        console.info("[Strapi response error]", res.status, await res.text());
      }
      return null;
    }

    return res.json();
  } catch (err) {
    if (process.env.NODE_ENV === "development") {
      console.info("[Strapi offline] archive fallback");
    } else {
      console.error("[Strapi fetch failed]", err);
    }
    return null;
  }
}

/* ------------------------------------------------------------
 * Posts by year
 * ---------------------------------------------------------- */

export async function fetchArchiveYear(
  year: string,
  locale: Locale
): Promise<BlogPostPreview[]> {
  const STRAPI_API_URL = getApiUrl();
  if (!STRAPI_API_URL) return [];

  const strapiLocale = toStrapiLocale(locale);

  const from = `${year}-01-01`;
  const to = `${Number(year) + 1}-01-01`;

  const json = await safeFetch(
    `${STRAPI_API_URL}/posts` +
      `?locale=${strapiLocale}` +
      `&filters[publishedAt][$gte]=${from}` +
      `&filters[publishedAt][$lt]=${to}` +
      `&sort[0]=publishedAt:desc` +
      POPULATE
  );

  if (!json || !Array.isArray(json.data)) {
    return [];
  }

  return json.data.map((post: unknown) => mapStrapiPostToPreview(post, locale));
}

/* ------------------------------------------------------------
 * Posts by month
 * ---------------------------------------------------------- */

export async function fetchArchiveMonth(
  year: string,
  month: number,
  locale: Locale
): Promise<BlogPostPreview[]> {
  // ❗ invalid month → graceful fallback
  if (month < 1 || month > 12) {
    return [];
  }

  const STRAPI_API_URL = getApiUrl();
  if (!STRAPI_API_URL) return [];

  const strapiLocale = toStrapiLocale(locale);

  const from = `${year}-${String(month).padStart(2, "0")}-01`;
  const to =
    month === 12
      ? `${Number(year) + 1}-01-01`
      : `${year}-${String(month + 1).padStart(2, "0")}-01`;

  const json = await safeFetch(
    `${STRAPI_API_URL}/posts` +
      `?locale=${strapiLocale}` +
      `&filters[publishedAt][$gte]=${from}` +
      `&filters[publishedAt][$lt]=${to}` +
      `&sort[0]=publishedAt:desc` +
      POPULATE
  );

  if (!json || !Array.isArray(json.data)) {
    return [];
  }

  return json.data.map((post: unknown) => mapStrapiPostToPreview(post, locale));
}