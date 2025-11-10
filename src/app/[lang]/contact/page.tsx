// src/app/contact/page.tsx
import Contact from '@/components/Contact'
import Script from 'next/script'
import { headers } from 'next/headers'
import type { Metadata } from 'next'

// Мультиязычные метаданные
const metadataLocales = {
  en: {
    title: 'Contact Us - Corebit Systems',
    description: 'Get in touch with Corebit Systems for collaboration and support.',
    openGraph: {
      title: 'Contact Us - Corebit Systems',
      description: 'Get in touch with Corebit Systems for collaboration and support.',
      url: 'https://corebitsystems.com/contact',
      siteName: 'Corebit Systems',
      locale: 'en_US',
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: 'Contact Us - Corebit Systems',
      description: 'Get in touch with Corebit Systems for collaboration and support.',
    },
  },
  ru: {
    title: 'Контакты — Corebit Systems',
    description: 'Свяжитесь с Corebit Systems для сотрудничества и поддержки.',
    openGraph: {
      title: 'Контакты — Corebit Systems',
      description: 'Свяжитесь с Corebit Systems для сотрудничества и поддержки.',
      url: 'https://corebitsystems.com/contact',
      siteName: 'Corebit Systems',
      locale: 'ru_RU',
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: 'Контакты — Corebit Systems',
      description: 'Свяжитесь с Corebit Systems для сотрудничества и поддержки.',
    },
  },
  bg: {
    title: 'Контакти — Corebit Systems',
    description: 'Свържете се с Corebit Systems за сътрудничество и поддръжка.',
    openGraph: {
      title: 'Контакти — Corebit Systems',
      description: 'Свържете се с Corebit Systems за сътрудничество и поддръжка.',
      url: 'https://corebitsystems.com/contact',
      siteName: 'Corebit Systems',
      locale: 'bg_BG',
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: 'Контакти — Corebit Systems',
      description: 'Свържете се с Corebit Systems за сътрудничество и поддръжка.',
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

export default async function ContactPage() {
  const lang = await getLocaleFromHeaders()

  return (
    <main className="min-h-screen text-[#ededed]">
      {/* ✅ JSON-LD для ContactPoint */}
      <Script
        id="jsonld-contact"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'ContactPage',
            name: metadataLocales[lang].title,
            url: 'https://corebitsystems.com/contact',
            inLanguage: lang,
            mainEntity: {
              '@type': 'ContactPoint',
              contactType: 'customer support',
              email: 'info@corebitsystems.com',
              availableLanguage: ['en', 'ru', 'bg'],
            },
          }),
        }}
      />

      <Contact />
    </main>
  )
}