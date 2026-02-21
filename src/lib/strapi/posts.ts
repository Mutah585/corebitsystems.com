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

type StrapiPagination = {
  page: number;
  pageSize: number;
  pageCount: number;
  total: number;
};

type StrapiResponse<T> = {
  data: T[];
  meta?: {
    pagination?: StrapiPagination;
  };
};

/* ------------------------------------------------------------
 * Fetch mode (cache strategy)
 * ---------------------------------------------------------- */

type FetchMode =
  | { kind: "static"; revalidate: number }
  | { kind: "dynamic"; revalidate: number }
  | { kind: "no-store" };

/* ------------------------------------------------------------
 * Constants
 * ---------------------------------------------------------- */

const STRAPI_URL = process.env.STRAPI_URL;

/* ------------------------------------------------------------
 * Helpers
 * ---------------------------------------------------------- */

/**
 * Next.js locales:  en | ru | bg
 * Strapi locales:    en | ru | bg-BG
 */
function toStrapiLocale(locale: Locale): string {
  return locale === "bg" ? "bg-BG" : locale;
}

function buildBaseParams(locale?: Locale): URLSearchParams {
  const params = new URLSearchParams();

  if (locale) {
    // FIX: map Next locale to Strapi locale (bg -> bg-BG)
    // Also: always set locale to avoid Strapi default-locale fallbacks.
    params.set("locale", toStrapiLocale(locale));
  }

  params.set("sort[0]", "createdAt:desc");

  // базовые populate
  params.set("populate[category]", "true");
  params.set("populate[tags]", "true");
  params.set("populate[cover]", "true");

  // ✅ ВАЖНО: подтянуть localizations у category/tags,
  // чтобы можно было на фронте выбрать имя/slug по locale.
  //params.set("populate[category][populate][localizations]", "true");
  //params.set("populate[tags][populate][localizations]", "true");

  return params;
}

function emptyPagination(page: number, pageSize: number): StrapiPagination {
  return {
    page,
    pageSize,
    pageCount: 1,
    total: 0,
  };
}

function resolveFetchOptions(mode: FetchMode): RequestInit {
  if (mode.kind === "no-store") {
    return { cache: "no-store" };
  }

  return {
    next: {
      revalidate: mode.revalidate,
    },
  };
}

async function safeFetchFromStrapi<T>(
  url: string,
  mode: FetchMode
): Promise<StrapiResponse<T> | null> {
  if (!STRAPI_URL || process.env.STRAPI_ENABLED === "false") {
    if (process.env.NODE_ENV === "development") {
      console.info("[Strapi disabled/offline] Fallback");
    }
    return null;
  }

  try {
    const res = await fetch(`${STRAPI_URL}${url}`, resolveFetchOptions(mode));

    if (!res.ok) {
      if (process.env.NODE_ENV === "development") {
        console.error("[Strapi response error]", res.status, await res.text());
      }
      return null;
    }

    return (await res.json()) as StrapiResponse<T>;
  } catch {
    if (process.env.NODE_ENV === "development") {
      console.info("[Strapi fetch failed] Fallback");
    }
    return null;
  }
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
  pagination: StrapiPagination;
}> {
  const params = buildBaseParams(locale);
  params.set("pagination[page]", String(page));
  params.set("pagination[pageSize]", String(pageSize));

  const json = await safeFetchFromStrapi<StrapiPost>(
    `/api/posts?${params.toString()}`,
    {
      kind: "static",
      revalidate: 60,
    }
  );

  if (!json) {
    return {
      posts: [],
      pagination: emptyPagination(page, pageSize),
    };
  }

  return {
    posts: json.data.map((p) => mapStrapiPostToPreview(p, locale)),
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
): Promise<{
  posts: BlogPostPreview[];
  pagination: StrapiPagination;
}> {
  const params = buildBaseParams(locale);
  params.set("filters[tags][slug][$eq]", tag);
  params.set("pagination[page]", String(page));
  params.set("pagination[pageSize]", String(pageSize));

  const json = await safeFetchFromStrapi<StrapiPost>(
    `/api/posts?${params.toString()}`,
    {
      kind: "static",
      revalidate: 60,
    }
  );

  if (!json) {
    return {
      posts: [],
      pagination: emptyPagination(page, pageSize),
    };
  }

  return {
    posts: json.data.map((p) => mapStrapiPostToPreview(p, locale)),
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
): Promise<{
  posts: BlogPostPreview[];
  pagination: StrapiPagination;
}> {
  const params = buildBaseParams(locale);
  params.set("filters[category][slug][$eq]", category);
  params.set("pagination[page]", String(page));
  params.set("pagination[pageSize]", String(pageSize));

  const json = await safeFetchFromStrapi<StrapiPost>(
    `/api/posts?${params.toString()}`,
    {
      kind: "static",
      revalidate: 60,
    }
  );

  if (!json) {
    return {
      posts: [],
      pagination: emptyPagination(page, pageSize),
    };
  }

  return {
    posts: json.data.map((p) => mapStrapiPostToPreview(p, locale)),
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
  const params = buildBaseParams(locale);
  params.set("filters[slug][$eq]", slug);
  params.set("pagination[pageSize]", "1");
  params.set("populate[localizations]", "true");

  const json = await safeFetchFromStrapi<StrapiPost>(
    `/api/posts?${params.toString()}`,
    {
      kind: "static",
      revalidate: 300,
    }
  );

  return json?.data?.[0] ?? null;
}

/* ------------------------------------------------------------
 * 5. Fetch post by ANY slug (fallback)
 * ---------------------------------------------------------- */

export async function fetchPostByAnySlug({
  slug,
  locale,
}: {
  slug: string;
  locale: Locale;
}): Promise<StrapiPost | null> {
  // 1) Try strict locale match first (prevents "bg page showing en content")
  const direct = await fetchPostBySlug({ slug, locale });
  if (direct) return direct;

  // 2) Find the "base" document by any slug (either main or in localizations),
  // then pick the requested locale from the localizations list.
  const wantLocale = toStrapiLocale(locale);

  const params = new URLSearchParams();
  params.set("filters[$or][0][slug][$eq]", slug);
  params.set("filters[$or][1][localizations][slug][$eq]", slug);
  params.set("pagination[pageSize]", "1");
  params.set("populate[category]", "true");
  params.set("populate[tags]", "true");
  params.set("populate[cover]", "true");
  params.set("populate[localizations]", "true");

  // ✅ тоже подтянем localizations у taxonomy здесь
  //params.set("populate[category][populate][localizations]", "true");
  //params.set("populate[tags][populate][localizations]", "true");

  const json = await safeFetchFromStrapi<StrapiPost>(
    `/api/posts?${params.toString()}`,
    {
      kind: "static",
      revalidate: 300,
    }
  );

  const base = json?.data?.[0] ?? null;
  if (!base) return null;

  // If the base is already in the requested locale, use it.
  if (base.locale === wantLocale) return base;

  // Otherwise, find the localization that matches the requested locale.
  const localized =
    base.localizations?.find((p) => p.locale === wantLocale) ?? null;

  // IMPORTANT: do not fall back to a different locale silently.
  // If requested locale doesn't exist, return null so the caller can 404 or redirect.
  if (!localized) return null;

  // ✅ FIX: Strapi often returns localizations as "light" entities without full populate.
  // To prevent bg pages from inheriting en category/tags/cover, re-fetch by id in the target locale
  // using the same populate strategy as normal listing/single.
  const fullParams = buildBaseParams(locale);
  fullParams.set("filters[id][$eq]", String(localized.id));
  fullParams.set("pagination[pageSize]", "1");
  fullParams.set("populate[localizations]", "true");

  const full = await safeFetchFromStrapi<StrapiPost>(
    `/api/posts?${fullParams.toString()}`,
    {
      kind: "static",
      revalidate: 300,
    }
  );

  return full?.data?.[0] ?? null;
}

/* ------------------------------------------------------------
 * 6. Fetch posts by SEARCH
 * ---------------------------------------------------------- */

export async function fetchPostsBySearch(
  query: string,
  locale: Locale,
  page = 1,
  pageSize = 10,
  mode: "isr" | "no-store" = "isr"
): Promise<{
  posts: BlogPostPreview[];
  pagination: StrapiPagination;
}> {
  const params = buildBaseParams(locale);
  params.set("filters[$or][0][title][$containsi]", query);
  params.set("filters[$or][1][excerpt][$containsi]", query);
  params.set("pagination[page]", String(page));
  params.set("pagination[pageSize]", String(pageSize));

  const fetchMode: FetchMode =
    mode === "no-store"
      ? { kind: "no-store" }
      : { kind: "dynamic", revalidate: 5 };

  const json = await safeFetchFromStrapi<StrapiPost>(
    `/api/posts?${params.toString()}`,
    fetchMode
  );

  if (!json) {
    return {
      posts: [],
      pagination: emptyPagination(page, pageSize),
    };
  }

  return {
    posts: json.data.map((p) => mapStrapiPostToPreview(p, locale)),
    pagination: json.meta?.pagination ?? emptyPagination(page, pageSize),
  };
}