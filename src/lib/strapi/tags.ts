// src/lib/strapi/tags.ts
import "server-only";

import { strapiFetch } from "./client";
import type { BlogTag } from "@/types/blog-taxonomy";
import type { BlogPostPreview } from "@/types/blog";
import { fetchPosts } from "@/lib/strapi/posts";
import type { Locale } from "@/lib/i18n";

/**
 * Strapi v5 — FLAT response
 * ❗ locale НЕ передаём намеренно (теги глобальные)
 */
type StrapiTag = {
  id: number;
  name: string;
  slug: string;
  locale: string;
};

/* --------------------------------------------------------
 * 1. Базовый fetch — БЕЗ count (ОСТАВЛЯЕМ)
 * ------------------------------------------------------ */

export async function fetchTags(): Promise<BlogTag[]> {
  const params = new URLSearchParams();

  params.set("sort[0]", "name:asc");
  params.set("pagination[pageSize]", "100");

  const res: { data: StrapiTag[] } = await strapiFetch(
    `/tags?${params.toString()}`
  );

  return res.data.map((t) => ({
    id: t.id,
    name: t.name,
    slug: t.slug,
  }));
}

/* --------------------------------------------------------
 * 2. ТЕГИ СО СЧЁТЧИКОМ ПОСТОВ (ГАРАНТИРОВАННЫЙ ВАРИАНТ)
 * ------------------------------------------------------ */

/**
 * ❗ Счётчик считается ИЗ ПОСТОВ, а не через Strapi filters
 * Причина: Strapi v5 + i18n + manyToMany не возвращает корректный total
 */
export async function fetchTagsWithCount(
  locale: Locale
): Promise<Array<BlogTag & { count: number }>> {
  // 1) Получаем все теги (глобальные)
  const tags = await fetchTags();

  if (tags.length === 0) return [];

  // 2) Получаем все посты (preview, без контента)
  // Один запрос — быстро и предсказуемо
  const { posts } = await fetchPosts({
    locale,
    page: 1,
    pageSize: 1000, // для блога безопасно
  });

  // 3) Считаем количество постов для каждого тега
  const tagsWithCount = tags.map((tag) => {
    const count = posts.filter((post: BlogPostPreview) =>
      post.tags?.some((t) => t.slug === tag.slug)
    ).length;

    return {
      ...tag,
      count,
    };
  });

  return tagsWithCount;
}
