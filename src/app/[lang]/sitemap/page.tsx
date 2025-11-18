import Link from 'next/link'
import Script from 'next/script'
import type { Metadata } from 'next'
import { getDictionary } from '@/lib/dictionary'
import { locales, defaultLocale, type Locale as AppLocale } from '@/lib/i18n'
import { servicesData, slugifyItem, type ServiceItemKey, type ServiceSlug } from '@/lib/services'
import type { SitemapDict } from '@/lib/dictionary/type'

function getLocale(lang: string): AppLocale {
  return locales.includes(lang as AppLocale) ? (lang as AppLocale) : defaultLocale
}

interface PageProps {
  params: Promise<{ lang: string }>
}

// ── Метаданные ─────────────────────────────
export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { lang } = await params
  const validatedLang = getLocale(lang)
  const dict = await getDictionary(validatedLang)

  return {
    title: dict.sitemap.title + ' — Corebit Systems',
    description: dict.sitemap.title + ': ' + dict.sitemap.services,
    metadataBase: new URL('https://corebitsystems.com'),
  }
}

// ── Утилиты ─────────────────────────────
function getServiceLabel(dict: SitemapDict, key: ServiceItemKey, fallback: string): string {
  return dict.services.serviceItems[key] ?? fallback
}

function getServiceTitle(dict: SitemapDict, slug: ServiceSlug, fallback: string): string {
  return dict.services.serviceTitles[slug] ?? fallback
}

// ── Страница Sitemap ─────────────────────
export default async function SitemapPage({ params }: PageProps) {
  const { lang } = await params
  const validatedLang = getLocale(lang)
  const dict = await getDictionary(validatedLang)

  const staticPages = [
    { name: dict.sitemap.home, url: `/${validatedLang}` },
    { name: dict.sitemap.about, url: `/${validatedLang}/about` },
    { name: dict.footer.navList.projects, url: `/${validatedLang}/projects` },
    { name: dict.sitemap.contact, url: `/${validatedLang}/contact` },
    { name: dict.sitemap.privacy, url: `/${validatedLang}/privacy` },
    { name: dict.sitemap.terms, url: `/${validatedLang}/terms` },
    { name: dict.sitemap.cookie, url: `/${validatedLang}/cookie-policy` },
    { name: dict.sitemap.sitemap, url: `/${validatedLang}/sitemap` },
  ]

  const servicesPages = Object.entries(servicesData).flatMap(([slug, service]) => {
    const typedSlug = slug as ServiceSlug
    const baseUrl = `/${validatedLang}/services/${typedSlug}`
    const items = service.pricing.flatMap((cat) =>
      cat.items.map((item) => ({
        name: getServiceLabel(dict, item.name as ServiceItemKey, item.name),
        url: `${baseUrl}/${slugifyItem(item.name)}`,
      }))
    )
    return [
      {
        name: getServiceTitle(dict, typedSlug, service.title),
        url: baseUrl,
      },
      ...items,
    ]
  })

  const navigationEntities = [...staticPages, ...servicesPages].map((page) => ({
    '@type': 'SiteNavigationElement',
    name: page.name,
    url: `https://corebitsystems.com${page.url}`,
  }))

  return (
    <main className="min-h-screen bg-corebit-dark text-[#ededed] px-4 sm:px-6 lg:px-8 pt-24 pb-12">
      <Script
        id="jsonld-sitemap"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'WebPage',
            name: dict.sitemap.title + ' — Corebit Systems',
            url: `https://corebitsystems.com/${validatedLang}/sitemap`,
            inLanguage: validatedLang,
            dateModified: new Date().toISOString(),
            mainEntity: navigationEntities,
            publisher: {
              '@type': 'Organization',
              name: 'Corebit Systems',
              url: 'https://corebitsystems.com',
            },
          }),
        }}
      />

      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl sm:text-4xl font-bold text-[#00C2C2] mb-10 text-center">
          {dict.sitemap.title}
        </h1>

        <ul className="space-y-6 text-lg">
          {staticPages.map((item) => (
            <li key={item.url}>
              <Link href={item.url} className="flex items-center gap-3 hover:text-[#00C2C2] transition-colors">
                <div className="w-2 h-2 bg-[#00C2C2] rounded-full"></div>
                {item.name}
              </Link>
            </li>
          ))}

          <li>
            <Link href={`/${validatedLang}/services`} className="flex items-center gap-3 hover:text-[#00C2C2] transition-colors">
              <div className="w-2 h-2 bg-[#00C2C2] rounded-full"></div>
              {dict.sitemap.services}
            </Link>

            <ul className="ml-6 mt-2 space-y-3 text-sm text-[#cccccc]">
              {Object.entries(servicesData).map(([slug, service]) => {
                const typedSlug = slug as ServiceSlug
                return (
                  <li key={typedSlug}>
                    <Link href={`/${validatedLang}/services/${typedSlug}`} className="flex items-center gap-2 hover:text-[#00C2C2] transition-colors">
                      <div className="w-1.5 h-1.5 bg-[#00C2C2] rounded-full"></div>
                      {getServiceTitle(dict, typedSlug, service.title)}
                    </Link>

                    <ul className="ml-6 mt-1 space-y-1 text-xs text-[#999999]">
                      {service.pricing.flatMap((cat) =>
                        cat.items.map((item) => {
                          const itemSlug = slugifyItem(item.name)
                          const label = getServiceLabel(dict, item.name as ServiceItemKey, item.name)
                          return (
                            <li key={item.name}>
                              <Link href={`/${validatedLang}/services/${typedSlug}/${itemSlug}`} className="hover:text-[#00C2C2] transition-colors">
                                {label}
                              </Link>
                            </li>
                          )
                        })
                      )}
                    </ul>
                  </li>
                )
              })}
            </ul>
          </li>
        </ul>

        <p className="mt-12 text-sm text-[#cccccc] text-center">
          {dict.sitemap.xml}:{' '}
          <a href="/sitemap.xml" className="text-[#00C2C2] underline" target="_blank" rel="noopener">
            /sitemap.xml
          </a>
        </p>
      </div>
    </main>
  )
}