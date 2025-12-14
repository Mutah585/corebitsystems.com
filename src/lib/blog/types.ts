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
   BLOG POST — BASE (совместим с mockPosts)
   ========================================================= */

/**
 * Базовый тип поста для навигации и архива.
 * ❗ НЕ требует id/title
 * ❗ Совместим с mockPosts
 */
export interface BlogPostArchiveBase extends CoverPost {
  slug: string;
  date: string; // ISO string
  readingTimeMinutes?: number;
}

/* =========================================================
   BLOG POST — FULL (Strapi / future)
   ========================================================= */

/**
 * Полный тип поста.
 * Используется, когда доступны id/title (Strapi).
 */
export interface BlogPostArchiveItem extends BlogPostArchiveBase {
  id: number | string;
  title: string;
}

/* =========================================================
   STRAPI HELPERS
   ========================================================= */

/**
 * Общая форма ответа Strapi (упрощённая)
 */
export interface StrapiEntity<T> {
  id: number;
  attributes: T;
}

/**
 * Минимальный shape поста из Strapi,
 * который реально используется в блоге
 */
export interface StrapiBlogPostAttributes {
  slug: string;
  title: string;
  date: string;
  readingTimeMinutes?: number;

  manualCover?: string | null;
  coverOg?: string | null;

  coverImage?: {
    data?: {
      attributes?: {
        url: string;
      };
    };
  };

  category?: string | null;
}

/* =========================================================
   STRAPI → ARCHIVE ADAPTER
   ========================================================= */

/**
 * Адаптер Strapi → BlogPostArchiveItem
 * UI НЕ меняется при переходе на Strapi
 */
export function mapStrapiPostToArchiveItem(
  post: StrapiEntity<StrapiBlogPostAttributes>
): BlogPostArchiveItem {
  return {
    id: post.id,
    slug: post.attributes.slug,
    title: post.attributes.title,
    date: post.attributes.date,
    readingTimeMinutes: post.attributes.readingTimeMinutes,

    manualCover: post.attributes.manualCover ?? null,
    coverOg: post.attributes.coverOg ?? null,
    coverImage: post.attributes.coverImage?.data?.attributes?.url ?? null,
    category: post.attributes.category ?? null,
  };
}
