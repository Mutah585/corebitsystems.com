import type { Locale } from "@/lib/i18n"
import type { BlogCategory, BlogTag } from "./blog-taxonomy"

/* ============================================================
   PREVIEW (lists, cards, archive)
============================================================ */

export interface BlogPostPreview {
  slug: string
  title: string
  description: string
  date: string
  readingTimeMinutes?: number
  cover: string | null

  /**
   * Категория может отсутствовать (реально),
   * fallback решается ТОЛЬКО на уровне UI
   */
  category?: BlogCategory | null

  tags: BlogTag[]
}

/* ============================================================
   FULL POST (blog/[slug])
============================================================ */

export interface BlogPostLocaleData {
  slug: string              // локализованный slug
  title: string
  description: string
  seoSummary?: string
  contentHtml: string
}

export interface BlogPost {
  slug: string              // canonical slug (текущая локаль)

  /**
   * В full-посте категория — slug или null.
   * Никаких "uncategorized" на уровне данных.
   */
  category?: string | null

  tags: string[]

  date: string
  readingTimeMinutes: number

  manualCover?: string | null
  coverImage?: string | null
  coverOg?: string | null

  localeData: Partial<Record<Locale, BlogPostLocaleData>>
}
