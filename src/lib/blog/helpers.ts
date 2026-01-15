// src/lib/blog/helpers.ts
import type { CombinedPost, StrapiBlogPost } from "@/types/blog";

export function isStrapiPost(p: CombinedPost): p is StrapiBlogPost {
  return typeof (p as StrapiBlogPost).attributes !== "undefined";
}
