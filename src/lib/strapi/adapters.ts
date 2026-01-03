import type { Locale } from "@/lib/i18n"

import type { BlogPostPreview } from "@/types/blog"
import type { BlogCategory, BlogTag } from "@/types/blog-taxonomy"

/* ============================================================
   Runtime helpers
============================================================ */

/**
 * Normalized flat representation of Strapi v4 post
 * after extracting `attributes`
 */
type FlatStrapiPost = {
  id: number
  slug?: string
  title?: string
  excerpt?: string
  publishedAt?: string
  date?: string
  readingTimeMinutes?: number
  cover?: {
    url?: string
  }

  category?: {
    id: number
    name?: string
    slug?: string
  }

  tags?: {
    id: number
    name?: string
    slug?: string
  }[]
}

/**
 * Normalize Strapi response:
 * - supports Strapi v4 `{ id, attributes }`
 * - supports flat objects (future-proof)
 */
function normalizePost(input: unknown): FlatStrapiPost {
  if (typeof input !== "object" || input === null) {
    throw new Error("Invalid Strapi post: not an object")
  }

  return input as FlatStrapiPost
}

/* ============================================================
   Taxonomy adapters
============================================================ */

function adaptCategory(raw?: FlatStrapiPost["category"]): BlogCategory {
  if (!raw) {
    return { slug: "uncategorized", title: "Uncategorized" }
  }

  return {
    slug: raw.slug ?? "uncategorized",
    title: raw.name ?? raw.slug ?? "Uncategorized",
  }
}

function adaptTags(raw?: FlatStrapiPost["tags"]): BlogTag[] {
  if (!raw) return []

  return raw.map((t) => ({
    slug: t.slug ?? "",
    title: t.name ?? t.slug ?? "",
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
    description: post.excerpt ?? "",

    date: post.publishedAt ?? post.date ?? "",
    readingTimeMinutes: post.readingTimeMinutes ?? 1,

    cover: post.cover?.url ?? null,

    category: adaptCategory(post.category),
    tags: adaptTags(post.tags),
  }
}
