import { notFound } from "next/navigation"
import type { Metadata } from "next"
import Link from "next/link"
import Script from "next/script"

import SectionWrapper from "@/components/layout/SectionWrapper"
import {
  getServiceItem,
  serviceItemsData,
  ServiceSlug,
  ServiceItemKey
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

function isValidServiceSlug(slug: string): slug is ServiceSlug {
  return Object.keys(serviceItemsData).includes(slug)
}

function isValidItemKey(slug: ServiceSlug, key: string): key is ServiceItemKey {
  return Object.keys(serviceItemsData[slug]).includes(key)
}

// ─────────────────────────────────────────────
// Metadata
// ─────────────────────────────────────────────
export async function generateMetadata({
  params
}: {
  params: Promise<{ slug: string; item: string; lang: string }>
}): Promise<Metadata> {
  const { slug, item, lang } = await params

  if (!isValidServiceSlug(slug) || !isValidItemKey(slug, item)) {
    return { title: "Service Not Found – Corebit Systems" }
  }

  const locale = isValidLocale(lang) ? lang : defaultLocale
  const dict = await getDictionary(locale)
  const data = getServiceItem(slug, item as ServiceItemKey)

  if (!data) return { title: "Service Not Found – Corebit Systems" }

  const itemTitle =
    dict.services?.serviceItems?.[item as ServiceItemKey] ?? data.title

  return {
    title: `${itemTitle} – Corebit Systems`,
    description: data.description,
    openGraph: {
      title: itemTitle,
      description: data.description,
      url: `https://corebitsystems.com/${locale}/services/${slug}/${item}`,
      type: "article"
    }
  }
}

// ─────────────────────────────────────────────
// Page
// ─────────────────────────────────────────────
export default async function ServiceItemPage({
  params
}: {
  params: Promise<{ slug: string; item: string; lang: string }>
}) {
  const { slug, item, lang } = await params

  if (!isValidServiceSlug(slug) || !isValidItemKey(slug, item)) {
    notFound()
  }

  const validatedLang = isValidLocale(lang) ? lang : defaultLocale
  const dict = (await getDictionary(validatedLang)) as Dictionary
  const section = dict.services as ServicesSection | undefined

  const data = getServiceItem(slug as ServiceSlug, item as ServiceItemKey)
  if (!data) notFound()

  // Localized content
  const itemTitle =
    section?.serviceItems?.[item as ServiceItemKey] ?? data.title

  const localizedDescription =
    section?.serviceDetails?.[item as ServiceItemKey]?.description ??
    data.description

  const localizedBenefits =
    section?.serviceDetails?.[item as ServiceItemKey]?.benefits ??
    data.benefits

  const localizedDeliverables =
    section?.serviceDetails?.[item as ServiceItemKey]?.deliverables ??
    data.deliverables

  const localizedPrice =
    section?.servicePrices?.[item as ServiceItemKey] ?? data.price

  const labelPrice = section?.labels?.price ?? "Price"
  const labelWhy = section?.labels?.whyItMatters ?? "Why it matters"
  const labelWhat = section?.labels?.whatYouGet ?? "What you get"

  // JSON-LD
  const jsonLD = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: itemTitle,
    description: localizedDescription,
    provider: {
      "@type": "Organization",
      name: "Corebit Systems",
      url: "https://corebitsystems.com"
    },
    offers: {
      "@type": "Offer",
      price: localizedPrice,
      priceCurrency: "EUR",
      url: `https://corebitsystems.com/${validatedLang}/services/${slug}/${item}`
    }
  }

  // Unified crumbs
  const crumbs = [
    { label: dict.nav?.home ?? "Home", href: `/${validatedLang}` },
    { label: dict.nav?.services ?? "Services", href: `/${validatedLang}/services` },
    {
      label: section?.serviceTitles?.[slug] ?? slug,
      href: `/${validatedLang}/services/${slug}`
    },
    {
      label: section?.serviceItems?.[item as ServiceItemKey] ?? item
    }
  ]

  return (
    <main
      className="
        text-[#ededed] 
        min-h-screen 
        relative 
        pt-20
      "
    >
      {/* Background with premium-grade dimming */}
      <div
        className="
          absolute inset-0 
          bg-gradient-to-b 
          from-[#0a0a0a]/40 
          via-[#0c0c0c]/50 
          to-[#141414]/60 
          backdrop-blur-[1px]
          -z-10
        "
      />

      <Script
        id="jsonld-service-item"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLD) }}
      />

      {/* Breadcrumbs — full-width, LEFT aligned */}
      <div
        className="
          w-full 
          max-w-7xl 
          mx-auto
          px-4 sm:px-6 lg:px-8
          pt-6
          mb-6
        "
      >
        <Breadcrumbs crumbs={crumbs} />
      </div>

      {/* Content container */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">

        <SectionWrapper parallax>
          <h1 className="text-3xl font-extrabold text-white mb-4 tracking-tight text-center">
            {itemTitle}
          </h1>

          {localizedDescription && (
            <p className="text-lg text-[#d1d1d1] mb-6 text-center">
              {localizedDescription}
            </p>
          )}

          {/* Price */}
          <div className="bg-white/5 backdrop-blur border border-white/10 rounded-2xl p-6 mb-6 text-center">
            <p className="text-xl font-bold text-[#00C2C2]">
              {labelPrice}: {localizedPrice}
            </p>
          </div>

          {/* Why */}
          {localizedBenefits?.length ? (
            <div className="mb-8">
              <h2 className="text-xl font-semibold text-white mb-3">
                {labelWhy}
              </h2>
              <ul className="list-disc list-inside text-[#cccccc] space-y-1">
                {localizedBenefits.map((b, i) => (
                  <li key={i}>{b}</li>
                ))}
              </ul>
            </div>
          ) : null}

          {/* Deliverables */}
          {localizedDeliverables?.length ? (
            <div className="mb-8">
              <h2 className="text-xl font-semibold text-white mb-3">
                {labelWhat}
              </h2>
              <ul className="list-disc list-inside text-[#cccccc] space-y-1">
                {localizedDeliverables.map((d, i) => (
                  <li key={i}>{d}</li>
                ))}
              </ul>
            </div>
          ) : null}

        </SectionWrapper>
      </div>
    </main>
  )
}
