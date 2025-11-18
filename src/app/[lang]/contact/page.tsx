// src/app/[lang]/contact/page.tsx
import Contact from '@/components/Contact'
import Script from 'next/script'
import type { Metadata } from 'next'
import { getDictionary } from '@/lib/dictionary'
import { locales, defaultLocale, type Locale as AppLocale } from '@/lib/i18n'

const metadataLocales = {
  en: {
    title: 'Contact Us - Corebit Systems',
    description: 'Get in touch with Corebit Systems for collaboration and support.',
    openGraph: {
      title: 'Contact Us - Corebit Systems',
      description: 'Get in touch with Corebit Systems for collaboration and support.',
      url: 'https://corebitsystems.com/en/contact',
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
      url: 'https://corebitsystems.com/ru/contact',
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
      url: 'https://corebitsystems.com/bg/contact',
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

type MetadataLocale = keyof typeof metadataLocales

interface PageProps {
  params: Promise<{ lang: string }>
}

// ✅ Динамические метаданные по URL
export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { lang } = await params
  const validatedLang = locales.includes(lang as AppLocale) ? (lang as AppLocale) : defaultLocale
  return {
    ...metadataLocales[validatedLang as MetadataLocale],
    metadataBase: new URL('https://corebitsystems.com'),
  }
}

export default async function ContactPage({ params }: PageProps) {
  const { lang } = await params
  const validatedLang = locales.includes(lang as AppLocale) ? (lang as AppLocale) : defaultLocale
  const dict = await getDictionary(validatedLang)

  return (
    <main className="min-h-screen text-[#ededed]">
      {/* ✅ JSON-LD для ContactPage */}
      <Script
        id="jsonld-contact"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'ContactPage',
            name: metadataLocales[validatedLang as MetadataLocale].title,
            url: `https://corebitsystems.com/${validatedLang}/contact`,
            inLanguage: validatedLang,
            mainEntity: {
              '@type': 'ContactPoint',
              contactType: 'customer support',
              email: 'info@corebitsystems.com',
              availableLanguage: ['en', 'ru', 'bg'],
            },
          }),
        }}
      />

      {/* ✅ Секция Contact получает переводы */}
      <Contact t={dict.contact} />
    </main>
  )
}