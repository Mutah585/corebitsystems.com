// src/app/services/page.tsx
import Services from '@/components/Services'
import Script from 'next/script'
import { headers } from 'next/headers'
import type { Metadata } from 'next'

// Мультиязычные метаданные
const metadataLocales = {
  ru: {
    title: 'Услуги Corebit Systems — часть VIP Transfer',
    description:
      'IT-инфраструктура, юридическая безопасность и SaaS-направления от Corebit Systems — международной структуры VIP Transfer.',
    openGraph: {
      title: 'Услуги Corebit Systems — часть VIP Transfer',
      description:
        'IT-инфраструктура, юридическая безопасность и SaaS-направления от Corebit Systems — международной структуры VIP Transfer.',
      url: 'https://corebitsystems.com/services',
      siteName: 'Corebit Systems',
      locale: 'ru_RU',
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: 'Услуги Corebit Systems — часть VIP Transfer',
      description:
        'IT-инфраструктура, юридическая безопасность и SaaS-направления от Corebit Systems — международной структуры VIP Transfer.',
    },
  },
  en: {
    title: 'Corebit Systems Services — part of VIP Transfer',
    description:
      'IT infrastructure, legal security, and SaaS directions from Corebit Systems — an international structure of VIP Transfer.',
    openGraph: {
      title: 'Corebit Systems Services — part of VIP Transfer',
      description:
        'IT infrastructure, legal security, and SaaS directions from Corebit Systems — an international structure of VIP Transfer.',
      url: 'https://corebitsystems.com/services',
      siteName: 'Corebit Systems',
      locale: 'en_US',
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: 'Corebit Systems Services — part of VIP Transfer',
      description:
        'IT infrastructure, legal security, and SaaS directions from Corebit Systems — an international structure of VIP Transfer.',
    },
  },
  bg: {
    title: 'Услуги Corebit Systems — част от VIP Transfer',
    description:
      'IT инфраструктура, юридическа сигурност и SaaS направления от Corebit Systems — международна структура на VIP Transfer.',
    openGraph: {
      title: 'Услуги Corebit Systems — част от VIP Transfer',
      description:
        'IT инфраструктура, юридическа сигурност и SaaS направления от Corebit Systems — международна структура на VIP Transfer.',
      url: 'https://corebitsystems.com/services',
      siteName: 'Corebit Systems',
      locale: 'bg_BG',
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: 'Услуги Corebit Systems — част от VIP Transfer',
      description:
        'IT инфраструктура, юридическа сигурност и SaaS направления от Corebit Systems — международна структура на VIP Transfer.',
    },
  },
} as const

type Locale = keyof typeof metadataLocales

// Автоопределение языка
async function getLocaleFromHeaders(): Promise<Locale> {
  const headersList = await headers()
  const acceptLanguage = headersList.get('accept-language')
  return acceptLanguage
    ? (acceptLanguage.split(',')[0].split('-')[0].toLowerCase() as Locale)
    : 'en'
}

// Динамические метаданные
export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocaleFromHeaders()
  return {
    ...metadataLocales[locale],
    metadataBase: new URL('https://corebitsystems.com'),
  }
}

// JSON-LD описания услуг
const servicesData = {
  ru: [
    { name: 'Frontend-разработка', description: 'Создание UI/UX решений на Next.js, React, Tailwind.' },
    { name: 'CMS и Backend', description: 'Интеграция Strapi и PostgreSQL для масштабируемых проектов.' },
    { name: 'SEO и автоматизация', description: 'Мультиязычные архитектуры, автоматизация SEO и workflow.' },
  ],
  en: [
    { name: 'Frontend Development', description: 'Building UI/UX solutions with Next.js, React, Tailwind.' },
    { name: 'CMS and Backend', description: 'Integration of Strapi and PostgreSQL for scalable projects.' },
    { name: 'SEO and Automation', description: 'Multilingual architectures, SEO automation, and workflow.' },
  ],
  bg: [
    { name: 'Frontend разработка', description: 'Създаване на UI/UX решения с Next.js, React, Tailwind.' },
    { name: 'CMS и Backend', description: 'Интеграция на Strapi и PostgreSQL за мащабируеми проекти.' },
    { name: 'SEO и автоматизация', description: 'Многоезични архитектури, SEO автоматизация и workflow.' },
  ],
} as const

export default async function ServicesPage() {
  const lang = await getLocaleFromHeaders()

  return (
    <main className="min-h-screen text-[#ededed]">
      {/* ✅ JSON-LD для списка услуг */}
      <Script
        id="jsonld-services"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'WebPage',
            name: metadataLocales[lang].title,
            url: 'https://corebitsystems.com/services',
            inLanguage: lang,
            mainEntity: servicesData[lang].map((service) => ({
              '@type': 'Service',
              name: service.name,
              description: service.description,
              provider: {
                '@type': 'Organization',
                name: 'Corebit Systems',
              },
            })),
          }),
        }}
      />

      <Services />
    </main>
  )
}