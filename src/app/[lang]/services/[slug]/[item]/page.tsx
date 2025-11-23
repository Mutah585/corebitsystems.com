// src/app/[lang]/services/[slug]/[item]/page.tsx
import { notFound } from "next/navigation";
import Link from "next/link";

import SectionWrapper from "@/components/layout/SectionWrapper";
import {
  getServiceItem,
  serviceItemsData,
  type ServiceSlug,
  type ServiceItemKey,
} from "@/lib/services";

import { getDictionary } from "@/lib/dictionary";
import { locales, defaultLocale, type Locale } from "@/lib/i18n";

import Breadcrumbs from "@/components/Breadcrumbs";

import { generateSeo } from "@/seo/generateSeo";
import { StructuredData } from "@/seo/StructuredData";
import { buildAllJsonLd } from "@/seo/jsonld/all";
import { SEO_BASE } from "@/seo/config";

interface PageProps {
  params: Promise<{ slug: string; item: string; lang: string }>;
}

/* --------------------------------------------------------
 * Validators
 * ------------------------------------------------------ */
function resolveLocale(lang: string): Locale {
  return locales.includes(lang as Locale) ? (lang as Locale) : defaultLocale;
}

function isValidServiceSlug(slug: string): slug is ServiceSlug {
  return Object.prototype.hasOwnProperty.call(serviceItemsData, slug);
}

function isValidItemKey(slug: ServiceSlug, key: string): key is ServiceItemKey {
  return Object.prototype.hasOwnProperty.call(serviceItemsData[slug], key);
}

/* --------------------------------------------------------
 * Metadata (через generateSeo)
 * ------------------------------------------------------ */
export async function generateMetadata({ params }: PageProps) {
  const { slug, item, lang } = await params;

  if (!isValidServiceSlug(slug) || !isValidItemKey(slug, item)) {
    return { title: "Service Not Found | Corebit Systems" };
  }

  const locale = resolveLocale(lang);
  const dict = await getDictionary(locale);
  const data = getServiceItem(slug, item as ServiceItemKey);

  if (!data) {
    return { title: "Service Not Found | Corebit Systems" };
  }

  const itemTitle =
    dict.services.serviceItems[item as ServiceItemKey] ?? data.title;

  return generateSeo({
    lang: locale,
    path: `/${locale}/services/${slug}/${item}`,
    title: itemTitle,
    description: data.description,
  });
}

/* --------------------------------------------------------
 * PAGE
 * ------------------------------------------------------ */
export default async function ServiceItemPage({ params }: PageProps) {
  const { slug, item, lang } = await params;

  if (!isValidServiceSlug(slug) || !isValidItemKey(slug as ServiceSlug, item)) {
    notFound();
  }

  const locale = resolveLocale(lang);
  const dict = await getDictionary(locale);
  const section = dict.services;

  const data = getServiceItem(slug as ServiceSlug, item as ServiceItemKey);
  if (!data) notFound();

  const itemKey = item as ServiceItemKey;
  const serviceSlug = slug as ServiceSlug;

  /* --------------------------------------------------------
   * Localized content
   * ------------------------------------------------------ */
  const itemTitle = section.serviceItems[itemKey] ?? data.title;

  const localizedDescription =
    section.serviceDetails?.[itemKey]?.description ?? data.description;

  const localizedBenefits =
    section.serviceDetails?.[itemKey]?.benefits ?? data.benefits;

  const localizedDeliverables =
    section.serviceDetails?.[itemKey]?.deliverables ?? data.deliverables;

  const localizedPrice =
    section.servicePrices?.[itemKey] ?? data.price;

  const labelPrice = section.labels.price;
  const labelWhy = section.labels.whyItMatters;
  const labelWhat = section.labels.whatYouGet;

  /* --------------------------------------------------------
   * JSON-LD (идеальный, единый WebPage)
   * ------------------------------------------------------ */

  const jsonLd = buildAllJsonLd({
    includeOrganization: false,
    includeWebsite: false,

    breadcrumbs: [
      { name: dict.nav.home, url: `/${locale}` },
      { name: dict.nav.services, url: `/${locale}/services` },
      {
        name: section.serviceTitles[serviceSlug] ?? serviceSlug,
        url: `/${locale}/services/${serviceSlug}`,
      },
      {
        name: itemTitle,
        url: `/${locale}/services/${serviceSlug}/${itemKey}`,
      },
    ],

    specific: {
      kind: "WebPage",
      data: {
        "@type": "ServicePage",
        name: itemTitle,
        description: localizedDescription,
        url: `${SEO_BASE.canonicalUrl}/${locale}/services/${serviceSlug}/${itemKey}`,
        dateModified: new Date().toISOString(),

        /**
         * Главная сущность страницы — Service
         * Это ключ к SEO для detail-страниц услуг
         */
        mainEntity: {
          "@context": "https://schema.org",
          "@type": "Service",
          name: itemTitle,
          description: localizedDescription,
          provider: {
            "@type": "Organization",
            name: "Corebit Systems",
            url: SEO_BASE.canonicalUrl,
          },
          offers: {
            "@type": "Offer",
            price: localizedPrice,
            priceCurrency: "EUR",
            url: `${SEO_BASE.canonicalUrl}/${locale}/services/${serviceSlug}/${itemKey}`,
          },
          areaServed: "Worldwide",
          serviceType: serviceSlug,
        },
      },
    },
  });

  /* --------------------------------------------------------
   * Breadcrumbs for UI
   * ------------------------------------------------------ */
  const crumbs = [
    { label: dict.nav.home, href: `/${locale}` },
    { label: dict.nav.services, href: `/${locale}/services` },
    {
      label: section.serviceTitles[serviceSlug] ?? serviceSlug,
      href: `/${locale}/services/${serviceSlug}`,
    },
    { label: itemTitle },
  ];

  /* --------------------------------------------------------
   * RENDER
   * ------------------------------------------------------ */
  return (
    <main
      className="
        text-[#ededed] 
        min-h-screen 
        relative 
        pt-20
      "
    >
      <StructuredData jsonLd={jsonLd} />

      {/* Background */}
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

      {/* Breadcrumbs */}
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

      {/* Content */}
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

          {/* Why it matters */}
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

          {/* What you get */}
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
  );
}
