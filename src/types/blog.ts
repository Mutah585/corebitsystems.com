// src/types/blog.ts
import type { Locale } from "@/lib/i18n";

// локальные данные для Strapi
export interface StrapiLocalization {
  locale: Locale;
  title?: string;
  description?: string;
  slug?: string;
}

// Статья из Strapi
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

// Объединённый тип
export type CombinedPost = StrapiBlogPost | import("@/lib/blog/mockPosts").BlogPostPreview;
