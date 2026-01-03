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

  category: BlogCategory
  tags: BlogTag[]
}

/* ============================================================
   FULL POST (blog/[slug])
============================================================ */

export interface BlogPostLocaleData {
  slug: string              // ✅ ЛОКАЛИЗОВАННЫЙ SLUG
  title: string
  description: string
  seoSummary?: string
  contentHtml: string
}

export interface BlogPost {
  slug: string              // canonical slug (текущая локаль)

  category: string
  tags: string[]

  date: string
  readingTimeMinutes: number

  manualCover?: string | null
  coverImage?: string | null
  coverOg?: string | null

  // ✅ теперь slug разрешён и типобезопасен
  localeData: Partial<Record<Locale, BlogPostLocaleData>>
}
