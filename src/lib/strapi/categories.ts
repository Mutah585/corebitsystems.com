// src/lib/strapi/categories.ts
import "server-only";

import { strapiFetch } from "./client";
import type { BlogCategory } from "@/types/blog-taxonomy";

type StrapiCategory = {
  id: number;
  name: string;
  slug: string;
  posts?: { id: number }[];
};

export async function fetchCategoriesWithCounts(): Promise<BlogCategory[]> {
  const params = new URLSearchParams();

  params.set("sort[0]", "name:asc");
  params.set("pagination[pageSize]", "100");
  params.set("populate[posts][fields][0]", "id");

  const res = await strapiFetch<{ data: StrapiCategory[] }>(
    `/categories?${params.toString()}`
  );

  const categories = res?.data ?? [];

  return categories.map((c) => ({
    id: c.id,
    name: c.name,
    slug: c.slug,
    count: c.posts?.length ?? 0,
  }));
}
