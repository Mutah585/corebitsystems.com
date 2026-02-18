// src/lib/strapi/categories.ts
import "server-only";

import type { Locale } from "@/lib/i18n";
import type { BlogCategory } from "@/types/blog-taxonomy";
import { strapiFetch } from "./client";

type StrapiCategory = {
  id: number;
  name: string;
  slug: string;
  posts?: { id: number }[];
};

/**
 * Next.js locales:  en | ru | bg
 * Strapi locales:    en | ru | bg-BG
 */
function toStrapiLocale(locale: Locale): string {
  return locale === "bg" ? "bg-BG" : locale;
}

export async function fetchCategoriesWithCounts(
  locale: Locale
): Promise<BlogCategory[]> {
  const params = new URLSearchParams();

  // IMPORTANT: pass locale to Strapi (so RU/BG return localized names)
  if (locale !== "en") {
    params.set("locale", toStrapiLocale(locale));
  }

  params.set("sort[0]", "name:asc");
  params.set("pagination[pageSize]", "100");
  params.set("populate[posts][fields][0]", "id");

  const res = await strapiFetch<{ data: StrapiCategory[] }>(
    `/categories?${params.toString()}`
  );

  const categories = res?.data ?? [];

  return categories.map((c) => ({
    id: c.id,
    name: c.name,
    slug: c.slug,
    count: c.posts?.length ?? 0,
  }));
}
