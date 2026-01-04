// src/lib/strapi/posts.ts
import "server-only";

import type { Locale } from "@/lib/i18n";
import type { BlogPostPreview } from "@/types/blog";
import { mapStrapiPostToPreview } from "./adapters";

const STRAPI_URL = process.env.STRAPI_URL;

if (!STRAPI_URL) {
  throw new Error("STRAPI_URL is not defined");
}

/* ------------------------------------------------------------
 * Types — Strapi v5 (FLAT, 1 CATEGORY PER POST)
 * ---------------------------------------------------------- */

export type StrapiCategory = {
  id: number;
  name: string;
  slug: string;
};

export type StrapiTag = {
  id: number;
  name: string;
  slug: string;
};

export type StrapiMedia = {
  id: number;
  url: string;
};

export type StrapiPost = {
  id: number;

  title?: string;
  slug?: string;
  excerpt?: string;
  content?: unknown;

  publishedAt?: string;
  createdAt?: string;
  updatedAt?: string;
  locale?: string;

  category?: StrapiCategory | null;
  tags?: StrapiTag[];
  cover?: StrapiMedia | null;

  localizations?: StrapiPost[];
};

/* ------------------------------------------------------------
 * Shared helpers
 * ---------------------------------------------------------- */

function buildBaseParams(locale: Locale) {
  const params = new URLSearchParams();

  params.set("locale", locale);
  params.set("sort[0]", "publishedAt:desc");

  // ✅ SINGLE CATEGORY
  params.set("populate[category][fields][0]", "slug");
  params.set("populate[category][fields][1]", "name");

  // ✅ TAGS
  params.set("populate[tags][fields][0]", "slug");
  params.set("populate[tags][fields][1]", "name");

  // ✅ COVER
  params.set("populate[cover][fields][0]", "url");

  return params;
}

async function fetchFromStrapi(url: string) {
  const res = await fetch(url, { cache: "no-store" });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Strapi ${res.status}: ${text}`);
  }

  return res.json();
}

/* ------------------------------------------------------------
 * 1. Fetch posts (Listing)
 * ---------------------------------------------------------- */

type FetchPostsParams = {
  locale: Locale;
  page?: number;
  pageSize?: number;
};

export async function fetchPosts({
  locale,
  page = 1,
  pageSize = 10,
}: FetchPostsParams): Promise<{
  posts: BlogPostPreview[];
  pagination: {
    page: number;
    pageSize: number;
    pageCount: number;
    total: number;
  };
}> {
  const params = buildBaseParams(locale);

  params.set("pagination[page]", String(page));
  params.set("pagination[pageSize]", String(pageSize));

  const url = `${STRAPI_URL}/api/posts?${params.toString()}`;
  const json = await fetchFromStrapi(url);

  return {
    posts: json.data.map((p: unknown) =>
      mapStrapiPostToPreview(p, locale)
    ),
    pagination: json.meta.pagination,
  };
}

/* ------------------------------------------------------------
 * 2. Fetch posts by TAG
 * ---------------------------------------------------------- */

export async function fetchPostsByTag(
  tag: string,
  locale: Locale,
  page = 1,
  pageSize = 10
): Promise<{
  posts: BlogPostPreview[];
  pagination: {
    page: number;
    pageSize: number;
    pageCount: number;
    total: number;
  };
}> {
  const params = buildBaseParams(locale);

  params.set("filters[tags][slug][$eq]", tag);
  params.set("pagination[page]", String(page));
  params.set("pagination[pageSize]", String(pageSize));

  const url = `${STRAPI_URL}/api/posts?${params.toString()}`;
  const json = await fetchFromStrapi(url);

  return {
    posts: json.data.map((p: unknown) =>
      mapStrapiPostToPreview(p, locale)
    ),
    pagination: json.meta.pagination,
  };
}

/* ------------------------------------------------------------
 * 3. Fetch posts by CATEGORY
 * ---------------------------------------------------------- */

export async function fetchPostsByCategory(
  category: string,
  locale: Locale,
  page = 1,
  pageSize = 10
): Promise<{
  posts: BlogPostPreview[];
  pagination: {
    page: number;
    pageSize: number;
    pageCount: number;
    total: number;
  };
}> {
  const params = buildBaseParams(locale);

  params.set("filters[category][slug][$eq]", category);
  params.set("pagination[page]", String(page));
  params.set("pagination[pageSize]", String(pageSize));

  const url = `${STRAPI_URL}/api/posts?${params.toString()}`;
  const json = await fetchFromStrapi(url);

  return {
    posts: json.data.map((p: unknown) =>
      mapStrapiPostToPreview(p, locale)
    ),
    pagination: json.meta.pagination,
  };
}

/* ------------------------------------------------------------
 * 4. Fetch single post by slug + locale
 * ---------------------------------------------------------- */

export async function fetchPostBySlug({
  slug,
  locale,
}: {
  slug: string;
  locale: Locale;
}): Promise<StrapiPost | null> {
  const params = buildBaseParams(locale);

  params.set("filters[slug][$eq]", slug);
  params.set("pagination[pageSize]", "1");

  params.set("populate[localizations][fields][0]", "slug");
  params.set("populate[localizations][fields][1]", "locale");
  params.set("populate[localizations][fields][2]", "title");

  const url = `${STRAPI_URL}/api/posts?${params.toString()}`;
  const json = await fetchFromStrapi(url);

  return json.data[0] ?? null;
}

/* ------------------------------------------------------------
 * 5. Fetch post by ANY slug (fallback / redirect)
 * ---------------------------------------------------------- */

export async function fetchPostByAnySlug({
  slug,
}: {
  slug: string;
}): Promise<StrapiPost | null> {
  const params = new URLSearchParams();

  params.set("filters[$or][0][slug][$eq]", slug);
  params.set("filters[$or][1][localizations][slug][$eq]", slug);
  params.set("pagination[pageSize]", "1");

  params.set("populate[category][fields][0]", "slug");
  params.set("populate[category][fields][1]", "name");
  params.set("populate[localizations][fields][0]", "slug");
  params.set("populate[localizations][fields][1]", "locale");

  const url = `${STRAPI_URL}/api/posts?${params.toString()}`;
  const res = await fetch(url, { cache: "no-store" });

  if (!res.ok) return null;

  const json = await res.json();
  return json.data[0] ?? null;
}
/* ------------------------------------------------------------
 * 6. Fetch posts by SEARCH (title + excerpt)
 * ---------------------------------------------------------- */

export async function fetchPostsBySearch(
  query: string,
  locale: Locale,
  page = 1,
  pageSize = 10
): Promise<{
  posts: BlogPostPreview[];
  pagination: {
    page: number;
    pageSize: number;
    pageCount: number;
    total: number;
  };
}> {
  const params = buildBaseParams(locale);

  // title OR excerpt contains query
  params.set("filters[$or][0][title][$containsi]", query);
  params.set("filters[$or][1][excerpt][$containsi]", query);

  params.set("pagination[page]", String(page));
  params.set("pagination[pageSize]", String(pageSize));

  const url = `${STRAPI_URL}/api/posts?${params.toString()}`;
  const json = await fetchFromStrapi(url);

  return {
    posts: json.data.map((p: unknown) =>
      mapStrapiPostToPreview(p, locale)
    ),
    pagination: json.meta.pagination,
  };
}