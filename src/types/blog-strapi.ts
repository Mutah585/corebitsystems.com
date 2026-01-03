// src/types/blog-strapi.ts
import type { Locale } from "@/lib/i18n"

/* ============================================================
   STRAPI LOCALIZATION (used in posts + taxonomy)
============================================================ */

export interface StrapiLocalization {
  locale: Locale
  title?: string
  description?: string
  slug?: string
  date?: string
  readingTimeMinutes?: number
}

/* ============================================================
   STRAPI TAXONOMY (Category / Tag)
============================================================ */

export interface StrapiTaxonomy {
  id: number
  attributes: {
    slug: string
    title?: string

    localizations?: {
      data: Array<{
        id: number
        attributes: StrapiLocalization
      }>
    }
  }
}

/* ============================================================
   STRAPI BLOG POST (RAW)
============================================================ */

export interface StrapiBlogPost {
  id: number

  attributes: {
    slug: string
    title?: string
    description?: string

    date?: string
    readingTimeMinutes?: number

    /* -------- relations -------- */

    category?: {
      data?: StrapiTaxonomy | null
    }

    tags?: {
      data?: StrapiTaxonomy[] | null
    }

    /* -------- media -------- */

    cover?: {
      data?: {
        attributes?: {
          url: string
        }
      } | null
    }

    ogImage?: {
      data?: {
        attributes?: {
          url: string
        }
      } | null
    }

    /* -------- post localizations -------- */

    localizations?: {
      data: Array<{
        id: number
        attributes: StrapiLocalization
      }>
    }
  }
}
