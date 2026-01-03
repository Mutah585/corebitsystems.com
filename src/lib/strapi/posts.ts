// src/lib/strapi/posts.ts
import "server-only"

import type { StrapiBlogPost } from "@/types/blog-strapi"

const STRAPI_URL = process.env.STRAPI_URL

if (!STRAPI_URL) {
  throw new Error("STRAPI_URL is not defined")
}

/* ------------------------------------------------------------
 * Types
 * ---------------------------------------------------------- */

type FetchPostsParams = {
  locale: string
  page?: number
  pageSize?: number
}

/* ------------------------------------------------------------
 * Fetch posts (RAW Strapi v4)
 * ---------------------------------------------------------- */

export async function fetchPosts({
  locale,
  page = 1,
  pageSize = 10,
}: FetchPostsParams) {
  const params = new URLSearchParams()

  // ❗️пока БЕЗ locale
  params.append("sort[0]", "publishedAt:desc")
  params.append("pagination[page]", String(page))
  params.append("pagination[pageSize]", String(pageSize))

  const url = `${STRAPI_URL}/api/posts?${params.toString()}`

  console.log("STRAPI URL:", url)

  const res = await fetch(url, { cache: "no-store" })

  if (!res.ok) {
    const text = await res.text()
    throw new Error(`Strapi ${res.status}: ${text}`)
  }

  const json = await res.json()

  return {
    posts: json.data,
    pagination: json.meta.pagination,
  }
}
