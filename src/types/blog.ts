// src/types/blog.ts

import type { Locale } from "@/lib/i18n";

/* ============================================================
   STRAPI LOCALIZATION
============================================================ */

export interface StrapiLocalization {
  locale: Locale;
  title?: string;
  description?: string;
  slug?: string;
}

/* ============================================================
   STRAPI BLOG POST
============================================================ */

export interface StrapiBlogPost {
  id: number;

  attributes: {
    slug: string;
    title?: string;
    description?: string;

    date?: string;
    readingTimeMinutes?: number;

    category?: string;
    tags?: string[];

    cover?: {
      data?: {
        attributes?: {
          url: string;
        };
      };
    };

    ogImage?: {
      data?: {
        attributes?: {
          url: string;
        };
      };
    };

    localizations?: {
      data: Array<{
        id: number;
        attributes: StrapiLocalization;
      }>;
    };
  };
}

/* ============================================================
   BLOG POST PREVIEW (from mockPosts)
   ⚠️ type-only import to avoid circular deps
============================================================ */

export type BlogPostPreview =
  import("@/lib/blog/mockPosts").BlogPostPreview;

/* ============================================================
   COMBINED BLOG POST
   (used during transition mock → Strapi)
============================================================ */

export type CombinedPost = StrapiBlogPost | BlogPostPreview;
