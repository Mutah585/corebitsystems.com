import { locales, type Locale } from "@/lib/i18n";
import type { BlogPost, BlogPostPreview } from "@/types/blog";
import type { BlogCategory, BlogTag } from "@/types/blog-taxonomy";

import { richTextToHtml } from "@/lib/strapi/richtextToHtml";
import { resolveMediaUrl } from "@/lib/strapi/resolveMediaUrl";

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
  } | null;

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
   Locale guard
============================================================ */

function isLocale(value: unknown): value is Locale {
  return typeof value === "string" && locales.includes(value as Locale);
}

/* ============================================================
   Taxonomy adapters (STRICT & SAFE)
============================================================ */

function adaptCategory(
  raw?: FlatStrapiPost["category"]
): BlogCategory | null {
  if (!raw || !raw.slug || !raw.name) return null;

  return {
    id: raw.id,
    slug: raw.slug,
    name: raw.name,
    count: 0, // ✅ агрегируется отдельно
  };
}

function adaptTags(raw?: FlatStrapiPost["tags"]): BlogTag[] {
  if (!raw) return [];

  return raw
    .filter(
      (t): t is { id: number; slug: string; name: string } =>
        typeof t.id === "number" &&
        typeof t.slug === "string" &&
        typeof t.name === "string"
    )
    .map((t) => ({
      id: t.id,
      slug: t.slug,
      name: t.name,
      count: 0, // ✅ агрегируется отдельно
    }));
}

/* ============================================================
   i18n NORMALIZER
============================================================ */

function buildLocaleData(post: FlatStrapiPost): BlogPost["localeData"] {
  const result: BlogPost["localeData"] = {};

  if (isLocale(post.locale)) {
    result[post.locale] = {
      slug: post.slug ?? "",
      title: post.title ?? "",
      description: post.excerpt ?? "",
      seoSummary: undefined,
      contentHtml: richTextToHtml(post.content),
    };
  }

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

    // ✅ НОРМАЛИЗОВАННЫЙ URL
    cover: resolveMediaUrl(post.cover?.url),

    category: adaptCategory(post.category),
    tags: adaptTags(post.tags),
  };
}

/* ============================================================
   FULL POST ADAPTER
============================================================ */

export function mapStrapiPostToFull(
  input: unknown,
  locale: Locale
): BlogPost {
  const post = normalizePost(input);

  return {
    slug: post.slug ?? String(post.id),

    category: post.category?.slug ?? null,
    tags: adaptTags(post.tags).map((t) => t.slug),

    date: post.publishedAt ?? "",
    readingTimeMinutes: post.readingTimeMinutes ?? 1,

    manualCover: null,

    // ✅ НОРМАЛИЗОВАННЫЕ URL
    coverImage: resolveMediaUrl(post.cover?.url),
    coverOg: null,

    localeData: buildLocaleData(post),
  };
}
