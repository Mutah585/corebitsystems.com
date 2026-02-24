// src/lib/strapi/adapters.ts
import { locales, type Locale } from "@/lib/i18n";
import type { BlogPost, BlogPostPreview } from "@/types/blog";
import type { BlogCategory, BlogTag } from "@/types/blog-taxonomy";

import { richTextToHtml } from "@/lib/strapi/richtextToHtml";
import { resolveMediaUrl } from "@/lib/strapi/resolveMediaUrl";

/* ============================================================
   Runtime helpers
============================================================ */

type FlatStrapiTaxonomyLocalization = {
  locale?: string;
  name?: string;
  slug?: string;
};

type FlatStrapiCategory = {
  id: number;
  name?: string;
  slug?: string;
  localizations?: FlatStrapiTaxonomyLocalization[];
} | null;

type FlatStrapiTag = {
  id: number;
  name?: string;
  slug?: string;
  localizations?: FlatStrapiTaxonomyLocalization[];
};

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

  category?: FlatStrapiCategory;

  tags?: FlatStrapiTag[];
};

function normalizePost(input: unknown): FlatStrapiPost {
  if (typeof input !== "object" || input === null) {
    throw new Error("Invalid Strapi post: not an object");
  }
  return input as FlatStrapiPost;
}

/* ============================================================
   Reading time helper (HTML -> minutes)
============================================================ */

function estimateReadingTimeMinutesFromHtml(html: string): number {
  const text = html
    .replace(/<[^>]*>/g, " ")
    .replace(/\s+/g, " ")
    .trim();

  if (!text) return 1;

  const words = text.split(" ").length;
  return Math.max(1, Math.ceil(words / 200)); // 200 wpm
}

/* ============================================================
   Locale mapping (Strapi v5 <-> Next)
============================================================ */

/**
 * Next locales:  en | ru | bg
 * Strapi locales: en | ru | bg-BG
 */
function strapiLocaleToNextLocale(value: unknown): Locale | null {
  if (typeof value !== "string") return null;

  if (value === "bg-BG") return "bg";
  if (value === "en" || value === "ru" || value === "bg") {
    // "bg" оставляем на всякий, если где-то Strapi/данные уже такие
    return value as Locale;
  }

  return null;
}

function nextLocaleToStrapiLocale(locale: Locale): string {
  return locale === "bg" ? "bg-BG" : locale;
}

function isNextLocale(value: unknown): value is Locale {
  return typeof value === "string" && locales.includes(value as Locale);
}

/* ============================================================
   Entity selection (STRICT locale)
============================================================ */

/**
 * Берём контент/таксономию строго из requested locale.
 * Если прилетел "base" другого locale + localizations — выберем правильную локаль.
 * Если правильной локали нет — возвращаем исходный post (но это уже баг на уровне fetch).
 */
function pickPostForLocale(post: FlatStrapiPost, locale: Locale): FlatStrapiPost {
  const want = nextLocaleToStrapiLocale(locale);

  // Если сам пост уже нужной локали — ок.
  if (post.locale === want) return post;

  // Ищем среди localizations
  const loc = Array.isArray(post.localizations)
    ? post.localizations.find((p) => p?.locale === want)
    : undefined;

  return loc ?? post;
}

/* ============================================================
   Taxonomy helpers (LOCALIZED)
============================================================ */

function pickTaxonomyForLocale<
  T extends {
    localizations?: FlatStrapiTaxonomyLocalization[];
    name?: string;
    slug?: string;
  }
>(tax: T, locale: Locale): T {
  const want = nextLocaleToStrapiLocale(locale);

  const loc = Array.isArray(tax.localizations)
    ? tax.localizations.find((l) => l?.locale === want)
    : undefined;

  if (!loc) return tax;

  return {
    ...tax,
    name: loc.name ?? tax.name,
    slug: loc.slug ?? tax.slug,
  };
}

/* ============================================================
   Taxonomy adapters (STRICT & SAFE)
============================================================ */

function adaptCategory(
  raw: FlatStrapiPost["category"],
  locale: Locale
): BlogCategory | null {
  if (!raw) return null;

  const localized = pickTaxonomyForLocale(raw, locale);
  if (!localized.slug || !localized.name) return null;

  return {
    id: localized.id,
    slug: localized.slug,
    name: localized.name,
    count: 0, // ✅ агрегируется отдельно
  };
}

function adaptTags(raw: FlatStrapiPost["tags"], locale: Locale): BlogTag[] {
  if (!raw) return [];

  return raw
    .map((t) => pickTaxonomyForLocale(t, locale))
    .filter(
      (t): t is { id: number; slug: string; name: string } =>
        typeof t?.id === "number" &&
        typeof t?.slug === "string" &&
        typeof t?.name === "string"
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

  // current entity
  const key = strapiLocaleToNextLocale(post.locale);
  if (key && isNextLocale(key)) {
    result[key] = {
      slug: post.slug ?? "",
      title: post.title ?? "",
      description: post.excerpt ?? "",
      seoSummary: undefined,
      contentHtml: richTextToHtml(post.content),
    };
  }

  // localizations
  if (Array.isArray(post.localizations)) {
    for (const loc of post.localizations) {
      const locKey = strapiLocaleToNextLocale(loc?.locale);
      if (!locKey || !isNextLocale(locKey)) continue;

      result[locKey] = {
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
  const raw = normalizePost(input);
  const post = pickPostForLocale(raw, locale);

  // ✅ compute reading time from content if Strapi field missing
  const contentHtml = richTextToHtml(post.content);
  const computedReading = estimateReadingTimeMinutesFromHtml(contentHtml);

  return {
    slug: post.slug ?? String(post.id),
    title: post.title ?? "",
    description: post.excerpt ?? "",
    date: post.publishedAt ?? post.date ?? "",
    readingTimeMinutes: post.readingTimeMinutes ?? computedReading,

    // ✅ НОРМАЛИЗОВАННЫЙ URL
    cover: resolveMediaUrl(post.cover?.url),

    // ✅ category/tags строго из requested locale (с учётом локализаций таксономии)
    category: adaptCategory(post.category ?? null, locale),
    tags: adaptTags(post.tags, locale),
  };
}

/* ============================================================
   FULL POST ADAPTER
============================================================ */

export function mapStrapiPostToFull(input: unknown, locale: Locale): BlogPost {
  const raw = normalizePost(input);
  const post = pickPostForLocale(raw, locale);

  // ✅ compute reading time from content if Strapi field missing
  const contentHtml = richTextToHtml(post.content);
  const computedReading = estimateReadingTimeMinutesFromHtml(contentHtml);

  const categoryData = post.category ? adaptCategory(post.category, locale) : null;
  const tagsData = adaptTags(post.tags, locale);

  return {
    slug: post.slug ?? String(post.id),

    // ✅ href строим по slug
    category: categoryData?.slug ?? null,

    // ✅ label — для UI
    categoryLabel: categoryData?.name ?? null,

    // ✅ теги для роутинга
    tags: tagsData.map((t) => t.slug),

    // ✅ теги для UI (локализованные)
    tagsData,

    date: post.publishedAt ?? "",
    readingTimeMinutes: post.readingTimeMinutes ?? computedReading,

    manualCover: null,

    // ✅ НОРМАЛИЗОВАННЫЕ URL
    coverImage: resolveMediaUrl(post.cover?.url),
    coverOg: null,

    // ✅ localeData строим из raw, чтобы были все локали для hreflang/переключателя
    localeData: buildLocaleData(raw),
  };
}