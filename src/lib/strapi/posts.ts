// src/lib/strapi/posts.ts
import "server-only"

const STRAPI_URL = process.env.STRAPI_URL

if (!STRAPI_URL) {
  throw new Error("STRAPI_URL is not defined")
}

/* ------------------------------------------------------------
 * Types — Strapi v5 (FLAT, REAL RESPONSE)
 * ---------------------------------------------------------- */

export type StrapiCategory = {
  id: number
  name: string
  slug: string
}

export type StrapiTag = {
  id: number
  name: string
  slug: string
}

export type StrapiMedia = {
  id: number
  url: string
}

export type StrapiPost = {
  id: number

  title?: string
  slug?: string
  excerpt?: string
  content?: unknown

  publishedAt?: string
  createdAt?: string
  updatedAt?: string
  locale?: string

  category?: StrapiCategory | null
  tags?: StrapiTag[]

  cover?: StrapiMedia | null
}

/* ------------------------------------------------------------
 * Fetch params
 * ---------------------------------------------------------- */

type FetchPostsParams = {
  locale: string
  page?: number
  pageSize?: number
}

/* ------------------------------------------------------------
 * Fetch posts — Strapi v5 (CORRECT populate syntax)
 * ---------------------------------------------------------- */

export async function fetchPosts({
  locale,
  page = 1,
  pageSize = 10,
}: FetchPostsParams): Promise<{
  posts: StrapiPost[]
  pagination: {
    page: number
    pageSize: number
    pageCount: number
    total: number
  }
}> {
  const params = new URLSearchParams()

  // sorting + pagination
  params.set("sort[0]", "publishedAt:desc")
  params.set("pagination[page]", String(page))
  params.set("pagination[pageSize]", String(pageSize))

  // locale (Strapi i18n)
  params.set("locale", locale)

  // ✅ Strapi v5 populate (OBJECT syntax only)
  params.set("populate[category][fields][0]", "slug")
  params.set("populate[category][fields][1]", "name")

  params.set("populate[tags][fields][0]", "slug")
  params.set("populate[tags][fields][1]", "name")

  params.set("populate[cover][fields][0]", "url")

  const url = `${STRAPI_URL}/api/posts?${params.toString()}`

  console.log("STRAPI URL:", url)

  const res = await fetch(url, {
    cache: "no-store",
  })

  if (!res.ok) {
    const text = await res.text()
    throw new Error(`Strapi ${res.status}: ${text}`)
  }

  const json: {
    data: StrapiPost[]
    meta: {
      pagination: {
        page: number
        pageSize: number
        pageCount: number
        total: number
      }
    }
  } = await res.json()

  return {
    posts: json.data,
    pagination: json.meta.pagination,
  }
}
type FetchPostBySlugParams = {
  slug: string
  locale: string
}

export async function fetchPostBySlug({
  slug,
  locale,
}: FetchPostBySlugParams): Promise<StrapiPost | null> {
  const params = new URLSearchParams()

  // filter by slug
  params.set("filters[slug][$eq]", slug)

  // locale
  params.set("locale", locale)

  // only one post
  params.set("pagination[pageSize]", "1")

  // populate — чуть шире, чем в листинге
  params.set("populate[category][fields][0]", "slug")
  params.set("populate[category][fields][1]", "name")

  params.set("populate[tags][fields][0]", "slug")
  params.set("populate[tags][fields][1]", "name")

  params.set("populate[cover][fields][0]", "url")

  const url = `${STRAPI_URL}/api/posts?${params.toString()}`

  console.log("STRAPI SLUG URL:", url)

  const res = await fetch(url, {
    cache: "no-store",
  })

  if (!res.ok) {
    const text = await res.text()
    throw new Error(`Strapi ${res.status}: ${text}`)
  }

  const json: {
    data: StrapiPost[]
  } = await res.json()

  return json.data[0] ?? null
}