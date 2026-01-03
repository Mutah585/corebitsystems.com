// src/types/blog.ts
import type { BlogCategory, BlogTag } from "./blog-taxonomy"

export interface BlogPostPreview {
  slug: string
  title: string
  description: string
  date: string
  readingTimeMinutes?: number
  cover: string | null

  category: BlogCategory
  tags: BlogTag[]
}