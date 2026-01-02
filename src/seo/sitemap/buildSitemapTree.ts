// src/seo/sitemap/buildSitemapTree.ts
import type { Locale } from '@/lib/i18n'
import type { Dictionary } from '@/types/i18n'
import type { UiLink } from './types'

import { servicesData, slugifyItem } from '@/lib/services'
import type { ServiceSlug, ServiceItemKey } from '@/lib/services'

/* helpers */
function getServiceLabel(
  dict: Dictionary,
  key: ServiceItemKey,
  fallback: string
): string {
  return dict.services.serviceItems[key] ?? fallback
}

function getServiceTitle(
  dict: Dictionary,
  slug: ServiceSlug,
  fallback: string
): string {
  return dict.services.serviceTitles[slug] ?? fallback
}

/**
 * SINGLE SOURCE OF TRUTH
 */
export function buildSitemapTree(
  dict: Dictionary,
  lang: Locale
): UiLink[] {
  const staticPages: UiLink[] = [
    { name: dict.sitemap.home, url: `/${lang}` },
    { name: dict.sitemap.about, url: `/${lang}/about` },
    { name: dict.sitemap.contact, url: `/${lang}/contact` },
    { name: dict.sitemap.privacy, url: `/${lang}/privacy` },
    { name: dict.sitemap.terms, url: `/${lang}/terms` },
    { name: dict.sitemap.cookie, url: `/${lang}/cookie-policy` },
    { name: dict.sitemap.sitemap, url: `/${lang}/sitemap` },
  ]

  const servicesGroup: UiLink = {
    name: dict.sitemap.services,
    url: `/${lang}/services`,
    children: Object.entries(servicesData).map(([slug, service]) => {
      const typedSlug = slug as ServiceSlug
      const baseUrl = `/${lang}/services/${typedSlug}`

      return {
        name: getServiceTitle(dict, typedSlug, service.title),
        url: baseUrl,
        children: service.pricing.flatMap(category =>
          category.items.map(item => ({
            name: getServiceLabel(
              dict,
              item.name as ServiceItemKey,
              item.name
            ),
            url: `${baseUrl}/${slugifyItem(item.name)}`,
          }))
        ),
      }
    }),
  }

  const projectsGroup: UiLink = {
    name: dict.sitemap.projects,
    url: `/${lang}/projects`,
    children: [], // позже — CMS
  }

  const blogGroup: UiLink = {
    name: dict.nav.blog,
    url: `/${lang}/blog`,
    children: [], // mock → Strapi
  }

  return [
    ...staticPages,
    servicesGroup,
    projectsGroup,
    blogGroup,
  ]
}
