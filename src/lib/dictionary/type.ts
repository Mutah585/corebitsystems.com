// src/lib/dictionary/type.ts
import type { ServiceSlug, ServiceItemKey } from '@/lib/services'

interface TermsSectionText {
  title: string
  text: string
}

interface TermsSectionList {
  title: string
  list: string[]
}

export type TermsSection = TermsSectionText | TermsSectionList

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
  terms: {
    title: string
    description: string
    sections: {
      acceptance: TermsSectionText
      services: TermsSectionText
      responsibilities: TermsSectionList
      ip: TermsSectionText
      liability: TermsSectionText
      changes: TermsSectionText
      [key: string]: TermsSection
    }
    lastUpdated: string
  }
}
