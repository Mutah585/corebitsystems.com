// src/lib/strapi/posts.ts
import 'server-only'

const STRAPI_URL = process.env.STRAPI_URL

if (!STRAPI_URL) {
  throw new Error('STRAPI_URL is not defined')
}

export type StrapiPost = {
  id: number
  documentId: string
  title: string
  slug: string
  excerpt: string
  content: unknown
  publishedAt: string
  category?: {
    name: string
    slug: string
  }
  tags?: {
    name: string
    slug: string
  }[]
}

type FetchPostsParams = {
  locale: string
  page?: number
  pageSize?: number
}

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

  // locale
  params.set('locale', locale)

  // fields
  params.append('fields[0]', 'title')
  params.append('fields[1]', 'slug')
  params.append('fields[2]', 'excerpt')
  params.append('fields[3]', 'content')
  params.append('fields[4]', 'publishedAt')

  // populate category
  params.append('populate[category][fields][0]', 'name')
  params.append('populate[category][fields][1]', 'slug')

  // populate tags
  params.append('populate[tags][fields][0]', 'name')
  params.append('populate[tags][fields][1]', 'slug')

  // sorting
  params.append('sort[0]', 'publishedAt:desc')

  // pagination
  params.append('pagination[page]', String(page))
  params.append('pagination[pageSize]', String(pageSize))

  const url = `${STRAPI_URL}/api/posts?${params.toString()}`

  const res = await fetch(url, {
    // важно для SSR / RSC
    cache: 'no-store',
  })

  if (!res.ok) {
    throw new Error(`Failed to fetch posts: ${res.status}`)
  }

  const json = await res.json()

  return {
    posts: json.data,
    pagination: json.meta.pagination,
  }
}
