// src/app/[lang]/page.tsx
import Hero from '@/components/Hero'
import Stats from '@/components/Stats'
import About from '@/components/About'
import Services from '@/components/Services'
import Contact from '@/components/Contact'
import GDPRBanner from '@/components/GDPRBanner' // ← НОВЫЙ БАННЕР
import Script from 'next/script'
import type { Metadata } from 'next'
import { getDictionary } from '@/lib/dictionary'
import { locales, defaultLocale, type Locale } from '@/lib/i18n'

// === МЕТАДАННЫЕ ===
const metadataLocales = {
  ru: { title: 'Corebit Systems — IT-экосистема от VIP Transfer', locale: 'ru_RU' },
  en: { title: 'Corebit Systems — IT ecosystem by VIP Transfer', locale: 'en_US' },
  bg: { title: 'Corebit Systems — IT екосистема от VIP Transfer', locale: 'bg_BG' },
} as const

// Type guard
function isValidLocale(lang: string): lang is Locale {
  return locales.includes(lang as Locale)
}

// Получаем lang из params
async function getLocale(params: Promise<{ lang: string }>): Promise<Locale> {
  const { lang } = await params
  return isValidLocale(lang) ? lang : defaultLocale
}

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const locale = await getLocale(params)
  const meta = metadataLocales[locale]

  return {
    title: meta.title,
    description: 'Corebit Systems — международная IT-экосистема из Болгарии и Европы.',
    metadataBase: new URL('https://corebitsystems.com'),
    openGraph: {
      title: meta.title,
      description: 'SaaS-решения, веб-разработка, мобильные приложения.',
      url: 'https://corebitsystems.com',
      siteName: 'Corebit Systems',
      locale: meta.locale,
      type: 'website',
    },
    twitter: { card: 'summary_large_image' },
  }
}

// === JSON-LD ===
const orgDescriptions = {
  ru: 'Corebit Systems — международная IT-компания, часть VIP Transfer.',
  en: 'Corebit Systems — international IT company, part of VIP Transfer.',
  bg: 'Corebit Systems — международна IT компания, част от VIP Transfer.',
} as const

// === ГЛАВНАЯ СТРАНИЦА ===
export default async function HomePage({ params }: { params: Promise<{ lang: string }> }) {
  const lang = await getLocale(params)
  const t = await getDictionary(lang)

  const heroT = {
    title: t.home.title,
    subtitle: t.home.subtitle,
    cta: t.home.cta || 'Get Started',
  }

  return (
    <main className="min-h-screen bg-corebit-dark text-corebit-light relative">
      {/* JSON-LD */}
      <Script
        id="jsonld-org"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'Organization',
            name: 'Corebit Systems',
            url: 'https://corebitsystems.com',
            logo: 'https://corebitsystems.com/logo.png',
            email: 'info@corebitsystems.com',
            description: orgDescriptions[lang],
            inLanguage: lang,
          }),
        }}
      />

      {/* КОНТЕНТ */}
      <Hero t={heroT} lang={lang} />
      <Stats t={t.stats} lang={lang} />
      <About t={t.about} lang={lang} />
      <Services t={t.services} lang={lang} />
      <Contact t={t.contact} />

      {/* GDPR BANNER — ПОД КОНТЕНТОМ, НО ПОВЕРХ ВСЕГО */}
      <GDPRBanner t={t.gdpr} lang={lang}/>
    </main>
  )
}