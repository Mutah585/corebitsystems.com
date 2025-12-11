// src/lib/blog/normalize.ts
import type { BlogPostPreview, LocalizedContentV2 } from "@/lib/blog/mockPosts";
import type { CombinedPost, StrapiBlogPost } from "@/types/blog";
import type { Locale } from "@/lib/i18n";
import { isStrapiPost } from "./helpers";

export function normalizePost(post: CombinedPost, locale: Locale): BlogPostPreview {
  // MOCK POST — уже в нужном формате
  if (!isStrapiPost(post)) {
    return post;
  }

  const attrs = post.attributes;

  const localized = attrs.localizations?.data.find(
    (l) => l.attributes.locale === locale
  );

  const slug = localized?.attributes.slug ?? attrs.slug;
  const title = localized?.attributes.title ?? attrs.title ?? slug;
  const description = localized?.attributes.description ?? attrs.description ?? "";

  const coverImage = attrs.cover?.data?.attributes?.url;
  const coverOg = attrs.ogImage?.data?.attributes?.url;

  const readingTimeMinutes = attrs.readingTimeMinutes ?? 5;

  const tags = Array.isArray(attrs.tags) ? attrs.tags : [];

  const localeData: Record<Locale, LocalizedContentV2> = {
    en: { title, description, contentHtml: "", seoSummary: "" },
    ru: { title, description, contentHtml: "", seoSummary: "" },
    bg: { title, description, contentHtml: "", seoSummary: "" },
  };

  return {
    slug,
    category: attrs.category ?? "General",
    date: attrs.date ?? new Date().toISOString(),

    readingTimeMinutes,
    tags,

    manualCover: undefined,
    coverImage,
    coverOg,

    localeData,
  };
}
