// src/lib/strapi/tags.ts
import { strapiFetch } from "./client";
import type { BlogTag } from "@/types/blog-taxonomy";

/**
 * Strapi v5 — FLAT response
 * ❗ locale НЕ передаём намеренно
 */
type StrapiTag = {
  id: number;
  name: string;
  slug: string;
  locale: string;
};

export async function fetchTags(): Promise<BlogTag[]> {
  const params = new URLSearchParams();

  // ❗ НИКАКОГО locale
  params.set("sort[0]", "name:asc");
  params.set("pagination[pageSize]", "100");

  const res: { data: StrapiTag[] } = await strapiFetch(
    `/tags?${params.toString()}`
  );

  return res.data.map((t) => ({
    id: t.id,
    name: t.name,
    slug: t.slug,
  }));
}
