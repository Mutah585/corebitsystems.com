// src/lib/strapi/posts.ts
import "server-only";

import type { Locale } from "@/lib/i18n";
import type { BlogPostPreview } from "@/types/blog";
import { mapStrapiPostToPreview } from "./adapters";

/* ------------------------------------------------------------
 * Types — Strapi v5 (FLAT)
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

  createdAt?: string;
  updatedAt?: string;
  locale?: string;

  category?: StrapiCategory | null;
  tags?: StrapiTag[];
  cover?: StrapiMedia | null;

  localizations?: StrapiPost[];
};

/* ------------------------------------------------------------
 * Safe helpers
 * ---------------------------------------------------------- */

function buildBaseParams(locale?: Locale) {
  const params = new URLSearchParams();

  if (locale && locale !== "en") {
    params.set("locale", locale);
  }

  params.set("sort[0]", "createdAt:desc");

  // ✅ Strapi v5–safe populate
  params.set("populate[category]", "true");
  params.set("populate[tags]", "true");
  params.set("populate[cover]", "true");

  return params;
}

async function safeFetchFromStrapi(url: string) {
  // Явно выключенный Strapi (dev / local режим)
  if (process.env.STRAPI_ENABLED === "false") {
    if (process.env.NODE_ENV === "development") {
      console.info("[Strapi disabled] Fallback to dictionary");
    }
    return null;
  }

  try {
    const res = await fetch(url, { cache: "no-store" });

    if (!res.ok) {
      console.error(
        "[Strapi response error]",
        res.status,
        await res.text()
      );
      return null;
    }

    return await res.json();
  } catch (err) {
    if (process.env.NODE_ENV === "development") {
      console.info("[Strapi offline] Fallback to dictionary");
    } else {
      console.error("[Strapi fetch failed]", err);
    }
    return null;
  }
}

function emptyPagination(page: number, pageSize: number) {
  return {
    page,
    pageSize,
    pageCount: 1,
    total: 0,
  };
}

/* ------------------------------------------------------------
 * 1. Fetch posts (Listing)
 * ---------------------------------------------------------- */

export async function fetchPosts({
  locale,
  page = 1,
  pageSize = 10,
}: {
  locale: Locale;
  page?: number;
  pageSize?: number;
}): Promise<{
  posts: BlogPostPreview[];
  pagination: {
    page: number;
    pageSize: number;
    pageCount: number;
    total: number;
  };
}> {
  const STRAPI_URL = process.env.STRAPI_URL;
  if (!STRAPI_URL) {
    return { posts: [], pagination: emptyPagination(page, pageSize) };
  }

  const params = buildBaseParams(locale);
  params.set("pagination[page]", String(page));
  params.set("pagination[pageSize]", String(pageSize));

  const url = `${STRAPI_URL}/api/posts?${params.toString()}`;
  const json = await safeFetchFromStrapi(url);

  if (!json || !Array.isArray(json.data)) {
    return { posts: [], pagination: emptyPagination(page, pageSize) };
  }

  return {
    posts: json.data.map((p: unknown) =>
      mapStrapiPostToPreview(p, locale)
    ),
    pagination: json.meta?.pagination ?? emptyPagination(page, pageSize),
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
) {
  const STRAPI_URL = process.env.STRAPI_URL;
  if (!STRAPI_URL) {
    return { posts: [], pagination: emptyPagination(page, pageSize) };
  }

  const params = buildBaseParams(locale);
  params.set("filters[tags][slug][$eq]", tag);
  params.set("pagination[page]", String(page));
  params.set("pagination[pageSize]", String(pageSize));

  const url = `${STRAPI_URL}/api/posts?${params.toString()}`;
  const json = await safeFetchFromStrapi(url);

  if (!json || !Array.isArray(json.data)) {
    return { posts: [], pagination: emptyPagination(page, pageSize) };
  }

  return {
    posts: json.data.map((p: unknown) =>
      mapStrapiPostToPreview(p, locale)
    ),
    pagination: json.meta?.pagination ?? emptyPagination(page, pageSize),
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
) {
  const STRAPI_URL = process.env.STRAPI_URL;
  if (!STRAPI_URL) {
    return { posts: [], pagination: emptyPagination(page, pageSize) };
  }

  const params = buildBaseParams(locale);
  params.set("filters[category][slug][$eq]", category);
  params.set("pagination[page]", String(page));
  params.set("pagination[pageSize]", String(pageSize));

  const url = `${STRAPI_URL}/api/posts?${params.toString()}`;
  const json = await safeFetchFromStrapi(url);

  if (!json || !Array.isArray(json.data)) {
    return { posts: [], pagination: emptyPagination(page, pageSize) };
  }

  return {
    posts: json.data.map((p: unknown) =>
      mapStrapiPostToPreview(p, locale)
    ),
    pagination: json.meta?.pagination ?? emptyPagination(page, pageSize),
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
  const STRAPI_URL = process.env.STRAPI_URL;
  if (!STRAPI_URL) {
    return null;
  }

  const params = buildBaseParams(locale);
  params.set("filters[slug][$eq]", slug);
  params.set("pagination[pageSize]", "1");
  params.set("populate[localizations]", "true");

  const url = `${STRAPI_URL}/api/posts?${params.toString()}`;
  const json = await safeFetchFromStrapi(url);

  return json?.data?.[0] ?? null;
}

/* ------------------------------------------------------------
 * 5. Fetch post by ANY slug (fallback)
 * ---------------------------------------------------------- */

export async function fetchPostByAnySlug({
  slug,
}: {
  slug: string;
}): Promise<StrapiPost | null> {
  const STRAPI_URL = process.env.STRAPI_URL;
  if (!STRAPI_URL) {
    return null;
  }

  const params = new URLSearchParams();
  params.set("filters[$or][0][slug][$eq]", slug);
  params.set("filters[$or][1][localizations][slug][$eq]", slug);
  params.set("pagination[pageSize]", "1");
  params.set("populate[category]", "true");
  params.set("populate[localizations]", "true");

  const url = `${STRAPI_URL}/api/posts?${params.toString()}`;
  const json = await safeFetchFromStrapi(url);

  return json?.data?.[0] ?? null;
}

/* ------------------------------------------------------------
 * 6. Fetch posts by SEARCH
 * ---------------------------------------------------------- */

export async function fetchPostsBySearch(
  query: string,
  locale: Locale,
  page = 1,
  pageSize = 10
) {
  const STRAPI_URL = process.env.STRAPI_URL;
  if (!STRAPI_URL) {
    return { posts: [], pagination: emptyPagination(page, pageSize) };
  }

  const params = buildBaseParams(locale);
  params.set("filters[$or][0][title][$containsi]", query);
  params.set("filters[$or][1][excerpt][$containsi]", query);
  params.set("pagination[page]", String(page));
  params.set("pagination[pageSize]", String(pageSize));

  const url = `${STRAPI_URL}/api/posts?${params.toString()}`;
  const json = await safeFetchFromStrapi(url);

  if (!json || !Array.isArray(json.data)) {
    return { posts: [], pagination: emptyPagination(page, pageSize) };
  }

  return {
    posts: json.data.map((p: unknown) =>
      mapStrapiPostToPreview(p, locale)
    ),
    pagination: json.meta?.pagination ?? emptyPagination(page, pageSize),
  };
}
