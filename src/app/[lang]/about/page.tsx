// src/app/[lang]/about/page.tsx
import Script from 'next/script'
import type { Metadata } from 'next'
import { getDictionary } from '@/lib/dictionary'
import { locales, defaultLocale, type Locale as AppLocale } from '@/lib/i18n'

const metadataLocales = {
  en: {
    title: 'About Corebit Systems',
    description:
      'Corebit Systems is an international IT company providing fast, reliable and tailored digital solutions.',
    openGraph: {
      title: 'About Corebit Systems',
      description:
        'Corebit Systems is an international IT company providing fast, reliable and tailored digital solutions.',
      url: 'https://corebitsystems.com/en/about',
      siteName: 'Corebit Systems',
      locale: 'en_US',
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: 'About Corebit Systems',
      description:
        'Corebit Systems is an international IT company providing fast, reliable and tailored digital solutions.',
    },
  },
  ru: {
    title: 'О Corebit Systems',
    description:
      'Corebit Systems — международная IT‑компания, предоставляющая быстрые, надёжные и индивидуальные цифровые решения.',
    openGraph: {
      title: 'О Corebit Systems',
      description:
        'Corebit Systems — международная IT‑компания, предоставляющая быстрые, надёжные и индивидуальные цифровые решения.',
      url: 'https://corebitsystems.com/ru/about',
      siteName: 'Corebit Systems',
      locale: 'ru_RU',
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: 'О Corebit Systems',
      description:
        'Corebit Systems — международная IT‑компания, предоставляющая быстрые, надёжные и индивидуальные цифровые решения.',
    },
  },
  bg: {
    title: 'За Corebit Systems',
    description:
      'Corebit Systems е международна IT компания, предоставяща бързи, надеждни и персонализирани дигитални решения.',
    openGraph: {
      title: 'За Corebit Systems',
      description:
        'Corebit Systems е международна IT компания, предоставяща бързи, надеждни и персонализирани дигитални решения.',
      url: 'https://corebitsystems.com/bg/about',
      siteName: 'Corebit Systems',
      locale: 'bg_BG',
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: 'За Corebit Systems',
      description:
        'Corebit Systems е международна IT компания, предоставяща бързи, надеждни и персонализирани дигитални решения.',
    },
  },
} as const

type MetadataLocale = keyof typeof metadataLocales

function getLocale(lang: string): AppLocale {
  return locales.includes(lang as AppLocale) ? (lang as AppLocale) : defaultLocale
}

interface PageProps {
  params: Promise<{ lang: string }>
}

// ── Динамические метаданные ──────────────────────────────
export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { lang } = await params
  const locale = getLocale(lang)
  return {
    ...metadataLocales[locale as MetadataLocale],
    metadataBase: new URL('https://corebitsystems.com'),
  }
}

// ── Страница About ───────────────────────────────────────
export default async function AboutPage({ params }: PageProps) {
  const { lang } = await params
  const validatedLang = getLocale(lang)
  const dict = await getDictionary(validatedLang)

  return (
    <main className="min-h-screen bg-corebit-dark text-corebit-light px-4 sm:px-6 lg:px-8 pt-24 pb-12">
      {/* ✅ JSON-LD для AboutPage */}
      <Script
        id="jsonld-about"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'AboutPage',
            name: metadataLocales[validatedLang as MetadataLocale].title,
            url: `https://corebitsystems.com/${validatedLang}/about`,
            inLanguage: validatedLang,
            mainEntity: {
              '@type': 'Organization',
              name: 'Corebit Systems',
              url: 'https://corebitsystems.com',
              email: 'info@corebitsystems.com',
              description: metadataLocales[validatedLang as MetadataLocale].description,
            },
          }),
        }}
      />

      <div className="max-w-4xl mx-auto text-center">
        <h1 className="text-3xl sm:text-4xl font-bold text-[#00C2C2] mb-8">
          {dict.about.title}
        </h1>
        <p className="text-lg sm:text-xl leading-relaxed text-[#cccccc]">
          {dict.about.text}
        </p>
      </div>
    </main>
  )
}