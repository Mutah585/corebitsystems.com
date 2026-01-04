// src/types/blog-taxonomy.ts

/**
 * Blog taxonomy types
 * Используются для:
 * - страниц категорий / тегов
 * - breadcrumbs
 * - SEO title / subtitle
 * - UI списков (archive, filters)
 *
 * Источник данных: Strapi (CMS-first)
 */

/* -----------------------------------------
 * Blog Category
 * --------------------------------------- */
export interface BlogCategory {
  /** Strapi ID */
  id: number

  /** Display name from CMS (НЕ из slug) */
  name: string

  /** URL-safe identifier */
  slug: string

  /** Number of posts in this category */
  count: number
}

/* -----------------------------------------
 * Blog Tag
 * --------------------------------------- */
export interface BlogTag {
  /** Strapi ID */
  id: number

  /** Display name from CMS */
  name: string

  /** URL-safe identifier */
  slug: string
}
