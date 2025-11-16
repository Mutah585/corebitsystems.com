// src/types/dictionary.ts
import type { ServiceSlug, ServiceItemKey } from "@/lib/services"

/* ========== GDPR БЛОК ========== */
export interface GDPRSection {
  banner: {
    title: string
    description: string
    privacyLink: string
    cookieLink: string
    settings: string
    rejectAll: string
    acceptAll: string
  }
  settings: {
    title: string
    description: string
    back: string
    rejectAll: string
    save: string
    categories: {
      necessary: { title: string; alwaysOn: string; description: string }
      analytics: { title: string; description: string }
      marketing: { title: string; description: string }
      preferences: { title: string; description: string }
    }
  }
}

/* ========== SERVICES БЛОК ========== */
export interface ServicesSection {
  title?: string
  subtitle?: string
  pricingTitle: string
  learnMore: string
  welcomeBack?: string
  servicesVisited?: string
  getInTouch?: string
  contactUs?: string
  readyToStart?: string
  web?: string
  mobile?: string
  saas?: string

  // Заголовки и описания категорий услуг
  serviceTitles: Record<ServiceSlug, string>
  serviceDescriptions: Record<ServiceSlug, string>

  // Названия конкретных сервисов
  serviceItems: Record<ServiceItemKey, string>

  // Детали для каждого item
  serviceDetails?: Partial<
    Record<
      ServiceItemKey,
      {
        description?: string
        benefits?: string[]
        deliverables?: string[]
      }
    >
  >

  // Цены
  servicePrices?: Partial<Record<ServiceItemKey, string>>

  // UI-подписи
  labels?: {
    price: string
    whyItMatters?: string
    whatYouGet?: string
  }
}

/* ========== FOOTER БЛОК ========== */
export interface FooterSection {
  rights: string
  companyDescription: string
  services: string
  navigation: string
  contact: string
  contactUs: string
  privacyPolicy: string
  termsOfService: string
  cookiePolicy: string
  sitemap: string
  servicesList: {
    web: string
    mobile: string
    support: string
    integrations: string
    packages: string
  }
  navList: {
    home: string
    services: string
    about: string
    projects: string
    contact: string
  }
}

/* ========== ГЛАВНЫЙ СЛОВАРЬ ========== */
export interface Dictionary {
  home: {
    title: string
    subtitle: string
    cta?: string
  }

  stats?: Record<string, string | number>
  about?: Record<string, string>
  services?: ServicesSection
  contact?: Record<string, string>
  nav?: Record<string, string>
  footer?: FooterSection

  // 404
  notFound?: {
    title: string
    descriptionMeta: string
    description: string
    button: string
  }

  // GDPR — ПОЛНОСТЬЮ ИНТЕГРИРОВАН
  gdpr: GDPRSection
}