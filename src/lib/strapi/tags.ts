// src/lib/strapi/tags.ts
import "server-only";

import { strapiFetch } from "./client";
import type { BlogTag } from "@/types/blog-taxonomy";
import type { BlogPostPreview } from "@/types/blog";
import { fetchPosts } from "@/lib/strapi/posts";
import type { Locale } from "@/lib/i18n";

type StrapiTag = {
  id: number;
  name: string;
  slug: string;
  locale: string;
};

/**
 * Next.js locales:  en | ru | bg
 * Strapi locales:    en | ru | bg-BG
 */
function toStrapiLocale(locale: Locale): string {
  return locale === "bg" ? "bg-BG" : locale;
}

/* --------------------------------------------------------
 * 1. Базовый fetch — SAFE (locale-aware)
 * ------------------------------------------------------ */

export async function fetchTags(locale: Locale): Promise<BlogTag[]> {
  const params = new URLSearchParams();

  // IMPORTANT: pass locale so Tag names are localized
  if (locale !== "en") {
    params.set("locale", toStrapiLocale(locale));
  }

  params.set("sort[0]", "name:asc");
  params.set("pagination[pageSize]", "100");

  const res = await strapiFetch<{ data: StrapiTag[] }>(
    `/tags?${params.toString()}`
  );

  const tags = res?.data ?? [];

  return tags.map((t) => ({
    id: t.id,
    name: t.name,
    slug: t.slug,
  }));
}

/* --------------------------------------------------------
 * 2. Теги со счётчиком — PROD-SAFE
 * ------------------------------------------------------ */

export async function fetchTagsWithCount(
  locale: Locale
): Promise<Array<BlogTag & { count: number }>> {
  const tags = await fetchTags(locale);

  if (tags.length === 0) return [];

  const res = await fetchPosts({
    locale,
    page: 1,
    pageSize: 1000,
  });

  const posts = res?.posts ?? [];

  return tags.map((tag) => {
    const count = posts.filter((post: BlogPostPreview) =>
      post.tags?.some((t) => t.slug === tag.slug)
    ).length;

    return {
      ...tag,
      count,
    };
  });
}
