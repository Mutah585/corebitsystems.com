import type { ServiceSlug, ServiceItemKey } from '@/lib/services'

export interface SitemapDict {
  sitemap: {
    title: string
    home: string
    about: string
    projects: string
    contact: string
    privacy: string
    terms: string
    cookie: string
    sitemap: string
    xml: string
    services: string
  }
  footer: {
    navList: {
      projects: string
    }
  }
  services: {
    serviceTitles: Record<ServiceSlug, string>
    serviceItems: Record<ServiceItemKey, string>
  }
  projects: {
  title: string
  subtitle: string
  demoCases: Record<
    'corporateSite' | 'mobileApp' | 'crmIntegration' | 'corebitSite' | 'messenger',
    { title: string; description: string }
  >
}
}