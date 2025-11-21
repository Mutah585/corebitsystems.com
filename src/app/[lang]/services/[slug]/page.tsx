// app/[lang]/services/[slug]/page.tsx
import { notFound } from "next/navigation"
import type { Metadata } from "next"
import Link from "next/link"
import Script from "next/script"

import SectionWrapper from "@/components/layout/SectionWrapper"
import {
  servicesData,
  getServiceItemsMap,
  ServiceSlug,
  ServiceItemKey,
} from "@/lib/services"

import { getDictionary } from "@/lib/dictionary"
import { locales, defaultLocale, type Locale } from "@/lib/i18n"
import type { Dictionary, ServicesSection } from "@/types/i18n"

import Breadcrumbs from "@/components/Breadcrumbs"

// ─────────────────────────────────────────────
// Validators
// ─────────────────────────────────────────────
function isValidLocale(lang: string): lang is Locale {
  return locales.includes(lang as Locale)
}

function isServiceSlug(v: string): v is ServiceSlug {
  return Object.keys(servicesData).includes(v)
}

// ─────────────────────────────────────────────
// SEO Metadata
// ─────────────────────────────────────────────
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string; lang: string }>
}): Promise<Metadata> {
  const { slug, lang } = await params

  if (!isServiceSlug(slug)) {
    return { title: "Service Not Found – Corebit Systems" }
  }

  const locale = isValidLocale(lang) ? lang : defaultLocale
  const dict = await getDictionary(locale)

  const section = dict.services as ServicesSection
  const title = section?.serviceTitles?.[slug] ?? servicesData[slug].title
  const description =
    section?.serviceDescriptions?.[slug] ??
    servicesData[slug].description

  return {
    title: `${title} – Corebit Systems`,
    description,
    openGraph: {
      title,
      description,
      url: `https://corebitsystems.com/${locale}/services/${slug}`,
      type: "website",
    },
  }
}

// ─────────────────────────────────────────────
// Page
// ─────────────────────────────────────────────
export default async function ServicePage({
  params,
}: {
  params: Promise<{ slug: string; lang: string }>
}) {
  const { slug, lang } = await params

  if (!isServiceSlug(slug)) notFound()

  const validatedLang = isValidLocale(lang) ? lang : defaultLocale
  const dict: Dictionary = await getDictionary(validatedLang)

  const section = dict.services as ServicesSection
  const service = servicesData[slug]
  if (!service) notFound()

  const itemsMap = getServiceItemsMap(slug)
  if (!itemsMap) notFound()

  const serviceTitle = section.serviceTitles[slug]
  const serviceDescription = section.serviceDescriptions[slug]
  const pricingTitle = section.pricingTitle

  // ───────────── JSON-LD (SEO)
  const jsonLD = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: serviceTitle,
    description: serviceDescription,
    provider: {
      "@type": "Organization",
      name: "Corebit Systems",
      url: "https://corebitsystems.com",
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: `${serviceTitle} — Packages`,
      itemListElement: service.pricing.flatMap((cat) =>
        cat.items.map((item, index) => ({
          "@type": "Offer",
          position: index + 1,
          itemOffered: {
            "@type": "Service",
            name: section.serviceItems[item.name as ServiceItemKey],
            url: `https://corebitsystems.com/${validatedLang}/services/${slug}/${item.name}`,
          },
          price: section.servicePrices?.[item.name as ServiceItemKey] ?? item.price,
        }))
      ),
    },
  }

  const crumbs = [
    { label: dict.nav?.home ?? "Home", href: `/${validatedLang}` },
    { label: dict.nav?.services ?? "Services", href: `/${validatedLang}/services` },
    { label: serviceTitle, href: `/${validatedLang}/services/${slug}` },
  ]

  return (
    <main
      className="
        text-[#ededed] 
        min-h-screen relative
        pt-16
      "
    >
      <div
        className="
          absolute inset-0 
          bg-gradient-to-b from-[#0b0b0b]/25 via-[#0d0d0d]/35 to-[#151515]/45
          backdrop-blur-[1px]
          -z-10
        "
      />

      <Script
        id="jsonld-service-category"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLD) }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Breadcrumbs */}
        <div className="pt-4 sm:pt-6 md:pt-7 mb-6">
          <Breadcrumbs crumbs={crumbs} />
        </div>

        {/* Title */}
        <SectionWrapper parallax className="max-w-4xl mx-auto text-center">
          <h1 className="mt-2 text-4xl font-extrabold text-[#00C2C2] tracking-tight">
            {serviceTitle}
          </h1>

          <p className="mt-4 text-lg text-[#cfcfcf] mx-auto max-w-2xl">
            {serviceDescription}
          </p>
        </SectionWrapper>

        {/* Pricing */}
        <SectionWrapper parallax className="mt-10">
          <h2 className="text-2xl font-semibold text-center text-white mb-8">
            {pricingTitle}
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {service.pricing.flatMap((category) =>
              category.items.map((item) => {
                const key = item.name as ServiceItemKey
                const price = section.servicePrices?.[key] ?? item.price
                const details =
                  section.serviceDetails?.[key]?.deliverables ??
                  section.serviceDetails?.[key]?.benefits ??
                  []

                return (
                  <Link
                    key={item.name}
                    href={`/${validatedLang}/services/${slug}/${item.name}`}
                    className="
                      group bg-white/5 border border-white/10 rounded-2xl 
                      p-7 backdrop-blur-md 
                      hover:bg-white/10 hover:border-[#00C2C2]/40 
                      hover:scale-[1.04] transition-all duration-300 
                      flex flex-col relative
                    "
                  >
                    <div className="absolute top-3 right-3 w-2 h-2 bg-[#00C2C2] rounded-full opacity-0 group-hover:opacity-100 transition" />

                    <h3 className="text-xl font-semibold text-white mb-3">
                      {section.serviceItems[key]}
                    </h3>

                    <p className="text-2xl font-bold text-[#00C2C2] group-hover:text-white transition mb-4">
                      {price}
                    </p>

                    <ul className="text-sm text-[#cccccc] space-y-1 flex-grow">
                      {details?.map((d, i) => (
                        <li key={i}>• {d}</li>
                      ))}
                    </ul>

                    <div className="flex items-center text-[#00C2C2] text-sm font-medium opacity-0 
                          group-hover:opacity-100 group-hover:translate-x-1 
                          transition-all duration-300 mt-4">
                      {section.learnMore}
                      <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </div>
                  </Link>
                )
              })
            )}
          </div>
        </SectionWrapper>
      </div>
    </main>
  )
}
