// src/lib/strapi/taxonomy.ts
import "server-only";

import type { Locale } from "@/lib/i18n";
import type { BlogCategory, BlogTag } from "@/types/blog-taxonomy";
import { toStrapiLocale } from "@/lib/strapi/strapiLocale";

/* --------------------------------------------------------
 * Strapi FLAT response types
 * ------------------------------------------------------ */

interface StrapiTag {
  id: number;
  name: string;
  slug: string;
}

interface StrapiCategory extends StrapiTag {
  posts?: {
    count?: number;
  };
}

interface StrapiListResponse<T> {
  data?: T[];
}

/* --------------------------------------------------------
 * Helpers
 * ------------------------------------------------------ */

function getApiUrl(): string | null {
  const RAW_STRAPI_URL = process.env.STRAPI_URL;
  if (!RAW_STRAPI_URL) return null;

  return RAW_STRAPI_URL.endsWith("/api")
    ? RAW_STRAPI_URL
    : `${RAW_STRAPI_URL.replace(/\/$/, "")}/api`;
}

async function safeFetchJson<T>(url: string): Promise<T | null> {
  try {
    const res = await fetch(url, {
      next: { revalidate: 600 },
    });

    if (!res.ok) {
      if (process.env.NODE_ENV === "development") {
        console.info("[Strapi response error]", res.status, await res.text());
      }
      return null;
    }

    return (await res.json()) as T;
  } catch (err) {
    if (process.env.NODE_ENV === "development") {
      console.info("[Strapi offline] taxonomy fallback");
    } else {
      console.error("[Strapi fetch failed]", err);
    }
    return null;
  }
}

/* ========================================================
 * TAGS — /api/tags (FLAT)
 * ====================================================== */

export async function fetchAllTags(lang?: Locale): Promise<BlogTag[]> {
  const STRAPI_API_URL = getApiUrl();
  if (!STRAPI_API_URL) return [];

  const qs = new URLSearchParams({
    "pagination[pageSize]": "500",
    "sort[0]": "name:asc",
  });

  if (lang) qs.set("locale", toStrapiLocale(lang));

  const url = `${STRAPI_API_URL}/tags?${qs.toString()}`;

  const json = await safeFetchJson<StrapiListResponse<StrapiTag>>(url);

  if (!json || !Array.isArray(json.data)) {
    return [];
  }

  return json.data.map(
    (t): BlogTag => ({
      id: t.id,
      name: t.name,
      slug: t.slug,
    })
  );
}

/* ========================================================
 * CATEGORIES — /api/categories (FLAT)
 * ====================================================== */

export async function fetchAllCategories(lang?: Locale): Promise<BlogCategory[]> {
  const STRAPI_API_URL = getApiUrl();
  if (!STRAPI_API_URL) return [];

  const qs = new URLSearchParams({
    "pagination[pageSize]": "100",
    "sort[0]": "name:asc",
    "populate[posts][count]": "true",
  });

  if (lang) qs.set("locale", toStrapiLocale(lang));

  const url = `${STRAPI_API_URL}/categories?${qs.toString()}`;

  const json = await safeFetchJson<StrapiListResponse<StrapiCategory>>(url);

  if (!json || !Array.isArray(json.data)) {
    return [];
  }

  return json.data.map(
    (c): BlogCategory => ({
      id: c.id,
      name: c.name,
      slug: c.slug,
      count: c.posts?.count ?? 0,
    })
  );
}