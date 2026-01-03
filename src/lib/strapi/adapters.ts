import type { Locale } from "@/lib/i18n"

import type { BlogPostPreview } from "@/types/blog"
import type { BlogCategory, BlogTag } from "@/types/blog-taxonomy"

/* ============================================================
   Runtime helpers
============================================================ */

type FlatStrapiPost = {
  id: number
  slug?: string
  title?: string
  description?: string
  publishedAt?: string
  date?: string
  readingTimeMinutes?: number
  cover?: { url?: string }
  category?: {
    slug?: string
    title?: string
  }
  tags?: {
    slug?: string
    title?: string
  }[]
}

function normalizePost(input: unknown): FlatStrapiPost {
  if (typeof input !== "object" || input === null) {
    throw new Error("Invalid Strapi post: not an object")
  }

  // Strapi v4 → { id, attributes }
  if ("attributes" in input) {
    const p = input as { id: number; attributes: FlatStrapiPost }

    const { id: _ignored, ...attrs } = p.attributes

    return {
      id: p.id,
      ...attrs,
    }
  }

  // Strapi v5 / flat
  return input as FlatStrapiPost
}

/* ============================================================
   Taxonomy
============================================================ */

function adaptCategory(raw?: FlatStrapiPost["category"]): BlogCategory {
  if (!raw) {
    return { slug: "uncategorized", title: "Uncategorized" }
  }

  return {
    slug: raw.slug ?? "uncategorized",
    title: raw.title ?? raw.slug ?? "Uncategorized",
  }
}

function adaptTags(raw?: FlatStrapiPost["tags"]): BlogTag[] {
  if (!raw) return []

  return raw.map((t) => ({
    slug: t.slug ?? "",
    title: t.title ?? t.slug ?? "",
  }))
}

/* ============================================================
   MAIN ADAPTER
============================================================ */

export function mapStrapiPostToPreview(
  input: unknown,
  locale: Locale
): BlogPostPreview {
  const post = normalizePost(input)

  return {
    slug: post.slug ?? String(post.id),

    title: post.title ?? "",
    description: post.description ?? "",

    date: post.publishedAt ?? post.date ?? "",
    readingTimeMinutes: post.readingTimeMinutes ?? 1,

    cover: post.cover?.url ?? null,

    category: adaptCategory(post.category),
    tags: adaptTags(post.tags),
  }
}
