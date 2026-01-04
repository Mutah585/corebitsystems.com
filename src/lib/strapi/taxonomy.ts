// src/lib/strapi/taxonomy.ts
import "server-only";

import type { BlogCategory, BlogTag } from "@/types/blog-taxonomy";

const STRAPI_URL = process.env.STRAPI_URL;
if (!STRAPI_URL) throw new Error("STRAPI_URL is not defined");

type StrapiTaxonomyItem = {
  id: number;
  name?: string;
  slug?: string;
};

type StrapiListResponse<T> = {
  data: T[];
};

async function fetchJson<T>(url: string): Promise<T> {
  const res = await fetch(url, {
    next: { revalidate: 600 },
  });

  if (!res.ok) {
    throw new Error(`Strapi error ${res.status}`);
  }

  return res.json();
}

/* ---------------- TAGS ---------------- */

export async function fetchAllTags(lang?: string): Promise<BlogTag[]> {
  const qs = new URLSearchParams({
    "pagination[pageSize]": "500",
    "sort[0]": "name:asc",
  });
  if (lang) qs.set("locale", lang);

  const url = `${STRAPI_URL}/tags?${qs.toString()}`;
  const json = await fetchJson<StrapiListResponse<StrapiTaxonomyItem>>(url);

  return json.data
    .map((t) => {
      if (!t.name || !t.slug) return null;

      return {
        id: t.id,
        name: t.name,
        slug: t.slug,
      };
    })
    .filter((t): t is BlogTag => t !== null);
}

/* -------------- CATEGORIES -------------- */

type StrapiCategoryWithCount = StrapiTaxonomyItem & {
  posts?: { count?: number };
};

export async function fetchAllCategories(lang?: string): Promise<BlogCategory[]> {
  const qs = new URLSearchParams({
    "pagination[pageSize]": "100",
    "sort[0]": "name:asc",
    "populate[posts][count]": "true",
  });
  if (lang) qs.set("locale", lang);

  const url = `${STRAPI_URL}/categories?${qs.toString()}`;
  const json = await fetchJson<StrapiListResponse<StrapiCategoryWithCount>>(url);

  return json.data
    .map((c) => {
      if (!c.name || !c.slug) return null;

      return {
        id: c.id,
        name: c.name,
        slug: c.slug,
        count: c.posts?.count ?? 0,
      };
    })
    .filter((c): c is BlogCategory => c !== null);
}
