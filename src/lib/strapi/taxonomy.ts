// src/lib/strapi/taxonomy.ts
import "server-only";

import type { BlogCategory, BlogTag } from "@/types/blog-taxonomy";

const STRAPI_URL = process.env.STRAPI_URL;
if (!STRAPI_URL) {
  throw new Error("STRAPI_URL is not defined");
}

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
  data: T[];
}

/* --------------------------------------------------------
 * Low-level fetch
 * ------------------------------------------------------ */

async function fetchJson<T>(url: string): Promise<T> {
  const res = await fetch(url, {
    next: { revalidate: 600 },
  });

  if (!res.ok) {
    throw new Error(`Strapi error ${res.status}`);
  }

  return res.json() as Promise<T>;
}

/* ========================================================
 * TAGS — /api/tags (FLAT)
 * ====================================================== */

export async function fetchAllTags(lang?: string): Promise<BlogTag[]> {
  const qs = new URLSearchParams({
    "pagination[pageSize]": "500",
    "sort[0]": "name:asc",
  });

  if (lang) qs.set("locale", lang);

  const url = `${STRAPI_URL}/api/tags?${qs.toString()}`;

  const json = await fetchJson<StrapiListResponse<StrapiTag>>(url);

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

export async function fetchAllCategories(
  lang?: string
): Promise<BlogCategory[]> {
  const qs = new URLSearchParams({
    "pagination[pageSize]": "100",
    "sort[0]": "name:asc",
    "populate[posts][count]": "true",
  });

  if (lang) qs.set("locale", lang);

  const url = `${STRAPI_URL}/api/categories?${qs.toString()}`;

  const json = await fetchJson<StrapiListResponse<StrapiCategory>>(url);

  return json.data.map(
    (c): BlogCategory => ({
      id: c.id,
      name: c.name,
      slug: c.slug,
      count: c.posts?.count ?? 0,
    })
  );
}
