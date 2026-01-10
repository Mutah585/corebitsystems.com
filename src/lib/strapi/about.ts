import { strapiFetch } from '@/lib/strapi/client'
import type { StrapiAboutPage } from '@/types/strapi-about'

export async function fetchAboutPage(locale: string): Promise<StrapiAboutPage | null> {
  try {
    const res = await strapiFetch<{ data: StrapiAboutPage | null }>(
      `/about-page?locale=${locale}`
    )
    return res?.data ?? null
  } catch {
    return null
  }
}
