// src/lib/strapi/posts.ts
import "server-only";

import type { BlogPostPreview } from "@/types/blog";
import { mapStrapiPostToPreview } from "./adapters";

const STRAPI_URL = process.env.STRAPI_URL;

if (!STRAPI_URL) {
  throw new Error("STRAPI_URL is not defined");
}

/* ------------------------------------------------------------
 * Types — Strapi v5 (FLAT)
 * ---------------------------------------------------------- */

export type StrapiCategory = {
  id: number;
  name: string;
  slug: string;
};

export type StrapiTag = {
  id: number;
  name: string;
  slug: string;
};

export type StrapiMedia = {
  id: number;
  url: string;
};

export type StrapiPost = {
  id: number;

  title?: string;
  slug?: string;
  excerpt?: string;
  content?: unknown;

  publishedAt?: string;
  createdAt?: string;
  updatedAt?: string;
  locale?: string;

  categories?: StrapiCategory[];
  tags?: StrapiTag[];
  cover?: StrapiMedia | null;

  localizations?: StrapiPost[];
};

/* ------------------------------------------------------------
 * 1. Fetch posts (Listing)
 * ---------------------------------------------------------- */

type FetchPostsParams = {
  locale: string;
  page?: number;
  pageSize?: number;
};

export async function fetchPosts({
  locale,
  page = 1,
  pageSize = 10,
}: FetchPostsParams): Promise<{
  posts: BlogPostPreview[];
  pagination: {
    page: number;
    pageSize: number;
    pageCount: number;
    total: number;
  };
}> {
  const params = new URLSearchParams();

  params.set("sort[0]", "publishedAt:desc");
  params.set("pagination[page]", String(page));
  params.set("pagination[pageSize]", String(pageSize));
  params.set("locale", locale);

  params.set("populate[categories][fields][0]", "slug");
  params.set("populate[categories][fields][1]", "name");

  params.set("populate[tags][fields][0]", "slug");
  params.set("populate[tags][fields][1]", "name");

  params.set("populate[cover][fields][0]", "url");

  const url = `${STRAPI_URL}/api/posts?${params.toString()}`;

  const res = await fetch(url, { cache: "no-store" });
  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Strapi ${res.status}: ${text}`);
  }

  const json = await res.json();

  return {
    posts: json.data.map(mapStrapiPostToPreview),
    pagination: json.meta.pagination,
  };
}

/* ------------------------------------------------------------
 * Fetch posts by TAG
 * ---------------------------------------------------------- */

export async function fetchPostsByTag(
  tag: string,
  locale: string,
  page = 1,
  pageSize = 10
): Promise<{
  posts: BlogPostPreview[];
  pagination: {
    page: number;
    pageSize: number;
    pageCount: number;
    total: number;
  };
}> {
  const params = new URLSearchParams();

  params.set("filters[tags][slug][$eq]", tag);
  params.set("locale", locale);

  params.set("sort[0]", "publishedAt:desc");
  params.set("pagination[page]", String(page));
  params.set("pagination[pageSize]", String(pageSize));

  params.set("populate[categories][fields][0]", "slug");
  params.set("populate[categories][fields][1]", "name");

  params.set("populate[tags][fields][0]", "slug");
  params.set("populate[tags][fields][1]", "name");

  params.set("populate[cover][fields][0]", "url");

  const url = `${STRAPI_URL}/api/posts?${params.toString()}`;

  const res = await fetch(url, { cache: "no-store" });
  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Strapi ${res.status}: ${text}`);
  }

  const json = await res.json();

  return {
    posts: json.data.map(mapStrapiPostToPreview),
    pagination: json.meta.pagination,
  };
}
/* ------------------------------------------------------------
* Fetch posts by CATEGORY
* ---------------------------------------------------------- */
export async function fetchPostsByCategory(
  category: string,
  locale: string,
  page = 1,
  pageSize = 10
): Promise<{
  posts: BlogPostPreview[];
  pagination: {
    page: number;
    pageSize: number;
    pageCount: number;
    total: number;
  };
}> {
  const params = new URLSearchParams();

  params.set("filters[categories][slug][$eq]", category);
  params.set("locale", locale);

  params.set("sort[0]", "publishedAt:desc");
  params.set("pagination[page]", String(page));
  params.set("pagination[pageSize]", String(pageSize));

  params.set("populate[categories][fields][0]", "slug");
  params.set("populate[categories][fields][1]", "name");

  params.set("populate[tags][fields][0]", "slug");
  params.set("populate[tags][fields][1]", "name");

  params.set("populate[cover][fields][0]", "url");

  const res = await fetch(
    `${process.env.STRAPI_URL}/api/posts?${params.toString()}`,
    { cache: "no-store" }
  );

  if (!res.ok) {
    throw new Error(`Strapi error: ${res.status}`);
  }

  const json = await res.json();

  return {
    posts: json.data.map(mapStrapiPostToPreview),
    pagination: json.meta.pagination,
  };
}
/* ------------------------------------------------------------
 * 2. Fetch single post by slug + locale (Primary)
 * ---------------------------------------------------------- */

type FetchPostBySlugParams = {
  slug: string;
  locale: string;
};

export async function fetchPostBySlug({
  slug,
  locale,
}: FetchPostBySlugParams): Promise<StrapiPost | null> {
  const params = new URLSearchParams();

  params.set("filters[slug][$eq]", slug);
  params.set("locale", locale);
  params.set("pagination[pageSize]", "1");

  params.set("populate[localizations][fields][0]", "slug");
  params.set("populate[localizations][fields][1]", "locale");
  params.set("populate[localizations][fields][2]", "title");

  params.set("populate[categories][fields][0]", "slug");
  params.set("populate[categories][fields][1]", "name");

  params.set("populate[tags][fields][0]", "slug");
  params.set("populate[tags][fields][1]", "name");

  params.set("populate[cover][fields][0]", "url");

  const url = `${STRAPI_URL}/api/posts?${params.toString()}`;

  const res = await fetch(url, { cache: "no-store" });
  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Strapi ${res.status}: ${text}`);
  }

  const json: { data: StrapiPost[] } = await res.json();
  return json.data[0] ?? null;
}

/* ------------------------------------------------------------
 * 3. Fetch post by ANY slug (Fallback / Redirect)
 * ---------------------------------------------------------- */

type FetchPostByAnySlugParams = {
  slug: string;
};

export async function fetchPostByAnySlug({
  slug,
}: FetchPostByAnySlugParams): Promise<StrapiPost | null> {
  const params = new URLSearchParams();

  params.set("filters[$or][0][slug][$eq]", slug);
  params.set("filters[$or][1][localizations][slug][$eq]", slug);
  params.set("pagination[pageSize]", "1");

  params.set("populate[categories][fields][0]", "slug");
  params.set("populate[categories][fields][1]", "name");

  params.set("populate[localizations][fields][0]", "slug");
  params.set("populate[localizations][fields][1]", "locale");

  const url = `${STRAPI_URL}/api/posts?${params.toString()}`;

  const res = await fetch(url, { cache: "no-store" });
  if (!res.ok) return null;

  const json: { data: StrapiPost[] } = await res.json();
  return json.data[0] ?? null;
}
