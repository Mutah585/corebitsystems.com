// src/lib/blog/types.ts
/* =========================================================
   COVER TYPES
   ========================================================= */

export interface CoverResult {
  type: "image" | "gradient";
  value: string;
}

/**
 * Обложка поста.
 * Используется в BlogCard, ArticlePage, Archive, OG.
 */
export interface CoverPost {
  manualCover?: string | null;
  coverImage?: string | null;
  coverOg?: string | null;
  category?: string | null;
}

/* =========================================================
   BLOG POST — BASE (archive / navigation)
   ========================================================= */

/**
 * Базовый тип поста для навигации и архива.
 * ❗ НЕ требует content / localeData
 * ❗ Совместим с mockPosts
 */
export interface BlogPostArchiveBase extends CoverPost {
  slug: string;
  date: string; // ISO
  readingTimeMinutes?: number;
}

/* =========================================================
   BLOG POST — ARCHIVE ITEM
   ========================================================= */

/**
 * Элемент архива / prev-next.
 */
export interface BlogPostArchiveItem extends BlogPostArchiveBase {
  id: number | string;
  title: string;
}

/* =========================================================
   STRAPI SHAPES
   ========================================================= */

/**
 * Strapi v4 entity wrapper
 */
export interface StrapiEntity<T> {
  id: number;
  attributes: T;
}

/**
 * Минимальный shape поста (v4 attributes ИЛИ v5 flat)
 */
export interface StrapiBlogPostLike {
  id: number;

  slug?: string;
  title?: string;
  date?: string;
  publishedAt?: string;
  readingTimeMinutes?: number;

  manualCover?: string | null;
  coverOg?: string | null;

  coverImage?: {
    data?: {
      attributes?: {
        url?: string;
      };
    };
  };

  cover?: {
    url?: string;
  };

  category?: string | null;
}

/* =========================================================
   NORMALIZER
   ========================================================= */

/**
 * Поддержка:
 * - Strapi v4 ({ id, attributes })
 * - Strapi v5 (flat)
 */
function normalizeStrapiPost(
  input: StrapiEntity<StrapiBlogPostLike> | StrapiBlogPostLike
): { id: number; data: StrapiBlogPostLike } {
  if ("attributes" in input) {
    return {
      id: input.id,
      data: input.attributes,
    };
  }

  return {
    id: input.id,
    data: input,
  };
}

/* =========================================================
   STRAPI → ARCHIVE ADAPTER
   ========================================================= */

/**
 * Универсальный адаптер Strapi → BlogPostArchiveItem
 * ✔ работает для v4 и v5
 * ✔ UI не меняется
 */
export function mapStrapiPostToArchiveItem(
  input: StrapiEntity<StrapiBlogPostLike> | StrapiBlogPostLike
): BlogPostArchiveItem {
  const { id, data } = normalizeStrapiPost(input);

  return {
    id,
    slug: data.slug ?? String(id),
    title: data.title ?? "",

    date: data.date ?? data.publishedAt ?? "",
    readingTimeMinutes: data.readingTimeMinutes,

    manualCover: data.manualCover ?? null,
    coverOg: data.coverOg ?? null,

    // v4
    coverImage:
      data.coverImage?.data?.attributes?.url ??
      // v5
      data.cover?.url ??
      null,

    category: data.category ?? null,
  };
}
