// src/app/[lang]/services/page.tsx
import Services from '@/components/Services'
import Script from 'next/script'
import type { Metadata } from 'next'
import { getDictionary } from '@/lib/dictionary'
import { locales, defaultLocale, type Locale as AppLocale } from '@/lib/i18n'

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

type MetadataLocale = keyof typeof metadataLocales

// Получаем lang из параметров URL (а не из headers!)
async function getLocale(params: Promise<{ lang: string }>): Promise<AppLocale> {
  const { lang } = await params
  return locales.includes(lang as AppLocale) ? (lang as AppLocale) : defaultLocale
}

// Динамические метаданные - исправляем чтобы брали из параметров
export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const locale = await getLocale(params)
  return {
    ...metadataLocales[locale as MetadataLocale],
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

// Исправляем компонент - добавляем params
export default async function ServicesPage({ params }: { params: Promise<{ lang: string }> }) {
  const lang = await getLocale(params) // ← Используем параметры URL, а не headers!
  const dict = await getDictionary(lang)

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
            name: metadataLocales[lang as MetadataLocale].title,
            url: `https://corebitsystems.com/${lang}/services`, // ← исправляем URL
            inLanguage: lang,
            mainEntity: servicesData[lang as MetadataLocale].map((service) => ({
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

      {/* Передаем словарь в Services компонент */}
      <Services t={dict.services} />
    </main>
  )
}