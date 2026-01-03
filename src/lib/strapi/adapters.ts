// src/lib/strapi/adapters.ts

import { locales, type Locale } from "@/lib/i18n";
import type { BlogPost, BlogPostPreview } from "@/types/blog";
import type { BlogCategory, BlogTag } from "@/types/blog-taxonomy";

import { richTextToHtml } from "@/lib/strapi/richtextToHtml";

/* ============================================================
   Runtime helpers
============================================================ */

type FlatStrapiPost = {
  id: number;

  locale?: string;
  localizations?: FlatStrapiPost[];

  slug?: string;
  title?: string;
  excerpt?: string;
  content?: unknown;

  publishedAt?: string;
  date?: string;
  readingTimeMinutes?: number;

  cover?: {
    url?: string;
  };

  category?: {
    id: number;
    name?: string;
    slug?: string;
  };

  tags?: {
    id: number;
    name?: string;
    slug?: string;
  }[];
};

function normalizePost(input: unknown): FlatStrapiPost {
  if (typeof input !== "object" || input === null) {
    throw new Error("Invalid Strapi post: not an object");
  }

  return input as FlatStrapiPost;
}

/* ============================================================
   Locale guard (SCALE-SAFE)
============================================================ */

function isLocale(value: unknown): value is Locale {
  return typeof value === "string" && locales.includes(value as Locale);
}

/* ============================================================
   Taxonomy adapters
============================================================ */

function adaptCategory(raw?: FlatStrapiPost["category"]): BlogCategory {
  if (!raw) {
    return { slug: "uncategorized", title: "Uncategorized" };
  }

  return {
    slug: raw.slug ?? "uncategorized",
    title: raw.name ?? raw.slug ?? "Uncategorized",
  };
}

function adaptTags(raw?: FlatStrapiPost["tags"]): BlogTag[] {
  if (!raw) return [];

  return raw.map((t) => ({
    slug: t.slug ?? "",
    title: t.name ?? t.slug ?? "",
  }));
}

/* ============================================================
   i18n NORMALIZER (FINAL, CORRECT)
============================================================ */

function buildLocaleData(post: FlatStrapiPost): BlogPost["localeData"] {
  const result: BlogPost["localeData"] = {};

  // текущая локаль
  if (isLocale(post.locale)) {
    result[post.locale] = {
      slug: post.slug ?? "",
      title: post.title ?? "",
      description: post.excerpt ?? "",
      seoSummary: undefined,
      contentHtml: richTextToHtml(post.content),
    };
  }

  // локализации
  if (Array.isArray(post.localizations)) {
    for (const loc of post.localizations) {
      if (!isLocale(loc.locale)) continue;

      result[loc.locale] = {
        slug: loc.slug ?? "",
        title: loc.title ?? "",
        description: loc.excerpt ?? "",
        seoSummary: undefined,
        contentHtml: richTextToHtml(loc.content),
      };
    }
  }

  return result;
}

/* ============================================================
   PREVIEW ADAPTER
============================================================ */

export function mapStrapiPostToPreview(
  input: unknown,
  locale: Locale
): BlogPostPreview {
  const post = normalizePost(input);

  return {
    slug: post.slug ?? String(post.id),

    title: post.title ?? "",
    description: post.excerpt ?? "",

    date: post.publishedAt ?? post.date ?? "",
    readingTimeMinutes: post.readingTimeMinutes ?? 1,

    cover: post.cover?.url ?? null,

    category: adaptCategory(post.category),
    tags: adaptTags(post.tags),
  };
}

/* ============================================================
   FULL POST ADAPTER (FINAL, i18n-SAFE)
============================================================ */

export function mapStrapiPostToFull(
  input: unknown,
  locale: Locale
): BlogPost {
  const post = normalizePost(input);

  return {
    slug: post.slug ?? String(post.id),

    category: post.category?.slug ?? "uncategorized",
    tags: adaptTags(post.tags).map((t) => t.slug),

    date: post.publishedAt ?? "",
    readingTimeMinutes: post.readingTimeMinutes ?? 1,

    manualCover: null,
    coverImage: post.cover?.url ?? null,
    coverOg: null,

    // ✅ полностью корректный i18n
    localeData: buildLocaleData(post),
  };
}
