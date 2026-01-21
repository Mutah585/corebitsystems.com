// src/lib/blog/types.ts

/* =========================================================
   COVER TYPES (UI CONTRACT)
   ========================================================= */

export interface CoverResult {
  type: "image" | "gradient";
  value: string;
}

/**
 * Унифицированный контракт обложки для UI.
 * ❗ ВСЕ источники (Strapi, mock, preview, AI)
 * ❗ ДОЛЖНЫ быть приведены к этому формату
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

export interface BlogPostArchiveBase extends CoverPost {
  slug: string;
  date: string; // ISO
  readingTimeMinutes?: number;
}

/* =========================================================
   BLOG POST — ARCHIVE ITEM
   ========================================================= */

export interface BlogPostArchiveItem extends BlogPostArchiveBase {
  id: number | string;
  title: string;
}

/* =========================================================
   STRAPI RAW SHAPES (CMS ONLY)
   ========================================================= */

/**
 * Strapi v4 entity wrapper
 */
export interface StrapiEntity<T> {
  id: number;
  attributes: T;
}

/**
 * Raw shape поста из Strapi.
 * ❗ НЕ использовать напрямую в UI
 * ❗ Только через адаптеры
 */
export interface StrapiBlogPostLike {
  slug?: string;
  title?: string;
  date?: string;
  publishedAt?: string;
  readingTimeMinutes?: number;

  manualCover?: string | null;
  coverOg?: string | null;

  // Strapi v4 media
  coverImage?: {
    data?: {
      attributes?: {
        url?: string;
      };
    };
  };

  // Strapi v5 media
  cover?: {
    url?: string;
  };

  category?: string | null;
}

/* =========================================================
   NORMALIZER
   ========================================================= */

/**
 * Нормализация Strapi v4 / v5 в единый raw-shape
 */
function normalizeStrapiPost(
  input: StrapiEntity<StrapiBlogPostLike> | (StrapiBlogPostLike & { id: number })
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
   STRAPI → ARCHIVE ADAPTER (UI SAFE)
   ========================================================= */

/**
 * Универсальный адаптер Strapi → BlogPostArchiveItem
 * ✔ v4 / v5
 * ✔ mock-safe
 * ✔ UI получает ТОЛЬКО CoverPost shape
 */
export function mapStrapiPostToArchiveItem(
  input: StrapiEntity<StrapiBlogPostLike> | (StrapiBlogPostLike & { id: number })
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

    coverImage:
      data.coverImage?.data?.attributes?.url ??
      data.cover?.url ??
      null,

    category: data.category ?? null,
  };
}
