// src/app/[lang]/services/page.tsx
import Services from '@/components/Services'
import Script from 'next/script'
import Breadcrumbs from '@/components/Breadcrumbs'
import { getDictionary } from '@/lib/dictionary'
import { locales, defaultLocale, type Locale } from '@/lib/i18n'
import type { Metadata } from 'next'

function getLocale(lang: string): Locale {
  return locales.includes(lang as Locale) ? (lang as Locale) : defaultLocale
}

const metadataLocales = {
  en: {
    title: 'Our Services — Corebit Systems',
    description: 'Comprehensive digital solutions tailored to your business needs.',
  },
  ru: {
    title: 'Наши услуги — Corebit Systems',
    description: 'Комплексные цифровые решения под задачи вашего бизнеса.',
  },
  bg: {
    title: 'Нашите услуги — Corebit Systems',
    description: 'Цялостни дигитални решения според нуждите на вашия бизнес.',
  },
} as const

type MetaLocale = keyof typeof metadataLocales

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>
}): Promise<Metadata> {
  const { lang } = await params
  const locale = getLocale(lang)

  return {
    ...metadataLocales[locale as MetaLocale],
    metadataBase: new URL('https://corebitsystems.com'),
  }
}

const servicesList = {
  en: [
    { name: 'Web Development', description: 'Building websites and online stores.' },
    { name: 'Mobile Apps', description: 'iOS and Android application development.' },
    { name: 'Support & Maintenance', description: 'Reliable support for websites and apps.' },
    { name: 'IT Integrations', description: 'CRM & API integrations.' },
    { name: 'Service Packages', description: 'Ready-made packages for businesses.' },
  ],
  ru: [
    { name: 'Веб-разработка', description: 'Создание сайтов и интернет-магазинов.' },
    { name: 'Мобильные приложения', description: 'Разработка для iOS и Android.' },
    { name: 'Поддержка и сопровождение', description: 'Поддержка сайтов и приложений.' },
    { name: 'IT-интеграции', description: 'CRM и API интеграции.' },
    { name: 'Пакеты услуг', description: 'Готовые решения для бизнеса.' },
  ],
  bg: [
    { name: 'Уеб разработка', description: 'Създаване на сайтове и онлайн магазини.' },
    { name: 'Мобилни приложения', description: 'Разработка за iOS и Android.' },
    { name: 'Поддръжка', description: 'Надеждна поддръжка на сайтове и приложения.' },
    { name: 'IT интеграции', description: 'CRM и API интеграции.' },
    { name: 'Пакети услуги', description: 'Готови бизнес решения.' },
  ],
}

export default async function ServicesPage({
  params,
}: {
  params: Promise<{ lang: string }>
}) {
  const { lang } = await params
  const validatedLang = getLocale(lang)
  const dict = await getDictionary(validatedLang)

  const crumbs = [
    { label: dict.nav.home, href: `/${validatedLang}` },
    { label: dict.nav.services, href: `/${validatedLang}/services` },
  ]

  return (
    <main
      className="
        min-h-screen text-[#ededed] 
        relative
        pt-16
      "
    >
      {/* Background */}
      <div
        className="
          absolute inset-0 
          bg-gradient-to-b 
          from-[#0b0b0b]/25
          via-[#0e0e0e]/35
          to-[#151515]/45
          backdrop-blur-[1px]
          -z-10
        "
      />

      {/* JSON-LD */}
      <Script
        id="services-jsonld"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'WebPage',
            name: metadataLocales[validatedLang].title,
            inLanguage: validatedLang,
            mainEntity: servicesList[validatedLang].map((s) => ({
              '@type': 'Service',
              name: s.name,
              description: s.description,
            })),
          }),
        }}
      />

      {/* Breadcrumbs */}
      <div
        className="
          max-w-7xl 
          mx-auto 
          px-4 sm:px-6 lg:px-8 
          mb-6

          pt-4     
          sm:pt-6   
          md:pt-7   
        "
      >
        <Breadcrumbs crumbs={crumbs} />
      </div>

      {/* Content */}
      <Services t={dict.services} lang={validatedLang} />
    </main>
  )
}
