// src/app/page.tsx
import Hero from '@/components/Hero'
import About from '@/components/About'
import Services from '@/components/Services'
import Contact from '@/components/Contact'
import Stats from '@/components/Stats'
import Script from 'next/script'
import { headers } from 'next/headers'
import type { Metadata } from 'next'

// Тексты для разных языков
const metadataLocales = {
  ru: {
    title: 'Corebit Systems — IT-экосистема от VIP Transfer',
    description:
      'Corebit Systems — часть VIP Transfer. Международная IT-структура с инфраструктурой в Болгарии и Европе, объединяющая техническую экспертизу, юридическую прозрачность и SaaS-направления.',
    openGraph: {
      title: 'Corebit Systems — IT-экосистема от VIP Transfer',
      description:
        'Corebit Systems — часть VIP Transfer. IT-экосистема с инфраструктурой в Болгарии и Европе. SaaS, юридическая безопасность, экспорт.',
      url: 'https://corebitsystems.com',
      siteName: 'Corebit Systems',
      locale: 'ru_RU',
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: 'Corebit Systems — IT-экосистема от VIP Transfer',
      description:
        'Corebit Systems — часть VIP Transfer. IT-экосистема с инфраструктурой в Болгарии и Европе. SaaS, юридическая безопасность, экспорт.',
    },
  },
  en: {
    title: 'Corebit Systems — IT ecosystem by VIP Transfer',
    description:
      'Corebit Systems — part of VIP Transfer. International IT structure with infrastructure in Bulgaria and Europe, combining technical expertise, legal transparency, and SaaS directions.',
    openGraph: {
      title: 'Corebit Systems — IT ecosystem by VIP Transfer',
      description:
        'Corebit Systems — part of VIP Transfer. IT ecosystem with infrastructure in Bulgaria and Europe. SaaS, legal security, export.',
      url: 'https://corebitsystems.com',
      siteName: 'Corebit Systems',
      locale: 'en_US',
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: 'Corebit Systems — IT ecosystem by VIP Transfer',
      description:
        'Corebit Systems — part of VIP Transfer. IT ecosystem with infrastructure in Bulgaria and Europe. SaaS, legal security, export.',
    },
  },
  bg: {
    title: 'Corebit Systems — IT екосистема от VIP Transfer',
    description:
      'Corebit Systems — част от VIP Transfer. Международна IT структура с инфраструктура в България и Европа, обединяваща техническа експертиза, юридическа прозрачност и SaaS направления.',
    openGraph: {
      title: 'Corebit Systems — IT екосистема от VIP Transfer',
      description:
        'Corebit Systems — част от VIP Transfer. IT екосистема с инфраструктура в България и Европа. SaaS, юридическа сигурност, износ.',
      url: 'https://corebitsystems.com',
      siteName: 'Corebit Systems',
      locale: 'bg_BG',
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: 'Corebit Systems — IT екосистема от VIP Transfer',
      description:
        'Corebit Systems — част от VIP Transfer. IT екосистема с инфраструктура в България и Европа. SaaS, юридическа сигурност, износ.',
    },
  },
} as const

type Locale = keyof typeof metadataLocales

// Автоопределение языка
async function getLocaleFromHeaders(): Promise<Locale> {
  const headersList = await headers()
  const acceptLanguage = headersList.get('accept-language')
  return acceptLanguage
    ? (acceptLanguage
        .split(',')[0]
        .split('-')[0]
        .toLowerCase() as Locale)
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

// Тексты для JSON-LD
const orgDescriptions = {
  ru: 'Corebit Systems — международная IT-компания, часть VIP Transfer. Создаём SaaS-решения и цифровую инфраструктуру.',
  en: 'Corebit Systems — international IT company, part of VIP Transfer. Building SaaS solutions and digital infrastructure.',
  bg: 'Corebit Systems — международна IT компания, част от VIP Transfer. Създаваме SaaS решения и дигитална инфраструктура.',
} as const

export default async function HomePage() {
  const lang = await getLocaleFromHeaders()

  return (
    <main className="min-h-screen bg-corebit-dark text-corebit-light">
      {/* ✅ JSON-LD для Organization с мультиязычным описанием */}
      <Script
        id="jsonld-home"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'Organization',
            name: 'Corebit Systems',
            url: 'https://corebitsystems.com',
            logo: 'https://corebitsystems.com/logo.png',
            email: 'info@corebitsystems.com',
            description: orgDescriptions[lang] ?? orgDescriptions.en,
            foundingLocation: {
              '@type': 'Place',
              name:
                lang === 'ru'
                  ? 'Болгария и Европа'
                  : lang === 'bg'
                  ? 'България и Европа'
                  : 'Bulgaria and Europe',
            },
            founder: {
              '@type': 'Person',
              name: 'Максим',
            },
            inLanguage: lang,
          }),
        }}
      />

      <Hero />
      <Stats />
      <About />
      <Services />
      <Contact />
    </main>
  )
}