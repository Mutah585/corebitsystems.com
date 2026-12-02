// src/lib/strapi/taxonomy.ts
import "server-only";

import { fetchBlogCollection } from "./blogData";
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


/* ========================================================
 * TAGS — /api/tags (FLAT)
 * ====================================================== */

export async function fetchAllTags(lang?: Locale): Promise<BlogTag[]> {
  const qs = new URLSearchParams({
    "pagination[pageSize]": "500",
    "sort[0]": "name:asc",
  });

  if (lang) qs.set("locale", toStrapiLocale(lang));

  const json = await fetchBlogCollection<StrapiTag>("tags", qs);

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
  const qs = new URLSearchParams({
    "pagination[pageSize]": "100",
    "sort[0]": "name:asc",
    "populate[posts][count]": "true",
  });

  if (lang) qs.set("locale", toStrapiLocale(lang));

  const json = await fetchBlogCollection<StrapiCategory>("categories", qs);

  return json.data.map(
    (c): BlogCategory => ({
      id: c.id,
      name: c.name,
      slug: c.slug,
      count: c.posts?.count ?? 0,
    })
  );
}