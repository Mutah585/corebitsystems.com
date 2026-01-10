import { strapiFetch } from "./client"
import { adaptServiceSeo } from "@/lib/adapters/serviceSeo"
import type { ServiceSeo } from "@/lib/adapters/serviceSeo"
import type { StrapiServiceSeo } from "@/lib/strapi/types/service-seo"

/**
 * Strapi collection response shape
 */
interface StrapiCollectionResponse<T> {
  data: T[]
}

export async function fetchServiceSeoBySlug(
  slug: string,
  locale: string
): Promise<ServiceSeo | null> {
  const params = new URLSearchParams({
    "filters[slug][$eq]": slug,
    locale,
    "populate[useCases]": "true",
    "populate[faq]": "true",
  })

  const res = await strapiFetch<StrapiCollectionResponse<StrapiServiceSeo>>(
    `/service-seos?${params.toString()}`
  )

  const item = res.data[0]
  if (!item) return null

  return adaptServiceSeo(item)
}
