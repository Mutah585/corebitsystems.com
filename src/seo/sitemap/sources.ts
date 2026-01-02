import { servicesData, slugifyItem } from '@/lib/services'
import { locales, type Locale } from '@/lib/i18n'
import { staticRoutes } from '@/seo/routes'
import { SEO_BASE } from '@/seo/config'

export interface SitemapEntry {
  url: string
  priority?: number
  changeFrequency?: 'daily' | 'weekly' | 'monthly' | 'yearly'
  lastModified?: Date
}

const base = SEO_BASE.siteUrl
const lastmod = new Date() // ✅ одна дата на генерацию

const u = (lang: Locale, path: string) =>
  `${base}/${lang}${path}`

/* ---------------- STATIC ---------------- */
export function getStaticEntries(): SitemapEntry[] {
  return locales.flatMap(lang =>
    staticRoutes.map(route => ({
      url: u(lang, route.path),
      priority: route.priority,
      changeFrequency: route.freq,
      lastModified: lastmod,
    }))
  )
}

/* ---------------- SERVICES ---------------- */
export function getServiceEntries(): SitemapEntry[] {
  return locales.flatMap(lang =>
    Object.entries(servicesData).flatMap(([slug, service]) => {
      const entries: SitemapEntry[] = []

      // Root service page
      entries.push({
        url: u(lang, `/services/${slug}`),
        priority: 0.9,
        changeFrequency: 'weekly',
        lastModified: lastmod,
      })

      // Service items
      service.pricing.forEach(category => {
        category.items.forEach(item => {
          entries.push({
            url: u(
              lang,
              `/services/${slug}/${slugifyItem(item.name)}`
            ),
            priority: 0.8,
            changeFrequency: 'monthly',
            lastModified: lastmod,
          })
        })
      })

      return entries
    })
  )
}
