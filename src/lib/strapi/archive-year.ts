import "server-only";

import type { Locale } from "@/lib/i18n";
import type { BlogPostPreview } from "@/types/blog";
import { fetchBlogCollection } from "./blogData";
import { mapStrapiPostToPreview } from "./adapters";
import { toStrapiLocale } from "./strapiLocale";

async function postsBetween(locale: Locale, from: string, to: string): Promise<BlogPostPreview[]> {
  const params = new URLSearchParams({
    locale: toStrapiLocale(locale),
    "filters[publishedAt][$gte]": from,
    "filters[publishedAt][$lt]": to,
    "sort[0]": "publishedAt:desc",
    "populate[category]": "true",
    "populate[tags]": "true",
    "populate[cover]": "true",
    "pagination[pageSize]": "100",
  });
  const posts: BlogPostPreview[] = [];
  let pageCount = 1;
  for (let page = 1; page <= pageCount; page++) {
    params.set("pagination[page]", String(page));
    const { data, meta } = await fetchBlogCollection<unknown>("posts", params);
    pageCount = meta?.pagination?.pageCount ?? 1;
    posts.push(...data.map((post) => mapStrapiPostToPreview(post, locale)));
  }
  return posts;
}

export async function fetchArchiveYear(year: string, locale: Locale): Promise<BlogPostPreview[]> {
  return postsBetween(locale, `${year}-01-01`, `${Number(year) + 1}-01-01`);
}

export async function fetchArchiveMonth(year: string, month: number, locale: Locale): Promise<BlogPostPreview[]> {
  if (!Number.isInteger(month) || month < 1 || month > 12) return [];
  const from = `${year}-${String(month).padStart(2, "0")}-01`;
  const to = month === 12
    ? `${Number(year) + 1}-01-01`
    : `${year}-${String(month + 1).padStart(2, "0")}-01`;
  return postsBetween(locale, from, to);
}
