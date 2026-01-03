// src/lib/blog/posts.ts
import "server-only";

import type { Locale } from "@/lib/i18n";
import type { BlogPostPreview } from "@/types/blog";

import { fetchPosts } from "@/lib/strapi/posts";
import { mapStrapiPostToPreview } from "@/lib/strapi/adapters";

/**
 * Get all blog posts in preview format
 * Used for:
 * - blog index
 * - prev / next navigation
 * - lightweight listings
 */
export async function getAllPostsPreview(
  locale: Locale,
  pageSize = 200
): Promise<BlogPostPreview[]> {
  const { posts } = await fetchPosts({
    locale,
    page: 1,
    pageSize,
  });

  return posts.map((post) =>
    mapStrapiPostToPreview(post, locale)
  );
}
