// src/app/[lang]/services/[slug]/[item]/page.tsx

import { notFound } from "next/navigation";
import Breadcrumbs from "@/components/Breadcrumbs";

import {
  getServiceItem,
  serviceItemsData,
  type ServiceSlug,
  type ServiceItemKey,
} from "@/lib/services";

import { getDictionary } from "@/lib/dictionary";
import { locales, defaultLocale, type Locale } from "@/lib/i18n";

import { StructuredData } from "@/seo/SeoHead";
import { buildAllJsonLd } from "@/seo/jsonld/all";

import { buildBreadcrumbs } from "@/lib/breadcrumbs";
import { getCanonical } from "@/seo/config";

/* --------------------------------------------------------
 * Helpers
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
 * PAGE
 * ------------------------------------------------------ */
export default async function ServiceItemPage({
  params,
}: {
  params: Promise<{ slug: string; item: string; lang: string }>;
}) {
  const { slug, item, lang } = await params;

  if (!isValidServiceSlug(slug) || !isValidItemKey(slug as ServiceSlug, item)) {
    notFound();
  }

  const locale = resolveLocale(lang);
  const dict = await getDictionary(locale);

  const section = dict.services;
  const seoItems = dict.servicesItemsSeo;

  const serviceSlug = slug as ServiceSlug;
  const itemKey = item as ServiceItemKey;

  const data = getServiceItem(serviceSlug, itemKey);
  if (!data) notFound();

  /* --------------------------------------------------------
   * Layer priority (SEO → UI → data)
   * ------------------------------------------------------ */
  const seoItem = seoItems?.[serviceSlug]?.[itemKey];

  const title =
    seoItem?.h1 ??
    section.serviceItems[itemKey] ??
    data.title;

  const description =
    seoItem?.intro ??
    section.serviceDetails?.[itemKey]?.description ??
    data.description;

  const benefits =
    seoItem?.whyChoose ??
    section.serviceDetails?.[itemKey]?.benefits ??
    data.benefits ??
    [];

  const deliverables =
    seoItem?.outcomes ??
    section.serviceDetails?.[itemKey]?.deliverables ??
    data.deliverables ??
    [];

  const price =
    section.servicePrices?.[itemKey] ?? data.price;

  /* --------------------------------------------------------
   * SEO
   * ------------------------------------------------------ */
  const relativePath = `/${locale}/services/${serviceSlug}/${itemKey}`;
  const canonicalUrl = getCanonical(relativePath);

  const crumbs = await buildBreadcrumbs(locale, relativePath, dict);

  const jsonLd = buildAllJsonLd({
    includeOrganization: false,
    includeWebsite: false,
    breadcrumbs: crumbs.map((c) => ({
      name: c.label,
      url: c.href ?? relativePath,
    })),
    specific: {
      kind: "service",
      data: {
        name: title,
        description,
        url: canonicalUrl,
      },
    },
  });

  /* --------------------------------------------------------
   * RENDER
   * ------------------------------------------------------ */
  return (
    <main className="relative min-h-screen pt-20 pb-32 text-[#ededed]">
      <StructuredData jsonLd={jsonLd} />

      {/* BACKGROUND */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-[#0a0a0a]/50 via-[#0c0c0c]/60 to-[#141414]/80 backdrop-blur-[1px]" />

      {/* BREADCRUMBS */}
      <div className="max-w-7xl mx-auto px-6 mb-10">
        <Breadcrumbs crumbs={crumbs} />
      </div>

      {/* CONTENT */}
      <div className="max-w-5xl mx-auto px-6">
        {/* HERO */}
        <section className="text-center mb-24">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-semibold tracking-tight text-white max-w-4xl mx-auto">
            {title}
          </h1>

          {description && (
            <p className="mt-6 text-lg md:text-xl text-[#d1d1d1] max-w-3xl mx-auto leading-relaxed">
              {description}
            </p>
          )}

          {price && (
            <div className="mt-14 inline-flex items-center justify-center px-12 py-5 rounded-2xl border border-[#00C2C2]/30 bg-[#00C2C2]/10 backdrop-blur-xl shadow-[0_0_40px_rgba(0,194,194,0.15)]">
              <span className="text-xl md:text-2xl font-semibold text-[#00C2C2]">
                {section.labels.price}: {price}
              </span>
            </div>
          )}
        </section>

        {/* DETAILS */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-16">
          {!!benefits.length && (
            <div className="relative">
              <div className="absolute -left-4 top-1 h-6 w-1 rounded-full bg-[#00C2C2]/60" />
              <h2 className="text-xl font-semibold text-white mb-6">
                {section.labels.whyItMatters}
              </h2>
              <ul className="space-y-3 text-[#cccccc] leading-relaxed">
                {benefits.map((b, i) => (
                  <li key={i} className="flex gap-3">
                    <span className="text-[#00C2C2]">—</span>
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {!!deliverables.length && (
            <div className="relative">
              <div className="absolute -left-4 top-1 h-6 w-1 rounded-full bg-white/30" />
              <h2 className="text-xl font-semibold text-white mb-6">
                {section.labels.whatYouGet}
              </h2>
              <ul className="space-y-3 text-[#cccccc] leading-relaxed">
                {deliverables.map((d, i) => (
                  <li key={i} className="flex gap-3">
                    <span className="text-white/60">—</span>
                    <span>{d}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </section>

        {/* FINAL CTA */}
        <section className="mt-28 text-center">
          <div className="inline-block px-10 py-6 rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl">
            <p className="text-lg text-white mb-4">
              Ready to discuss your project?
            </p>
            <a
              href={`/${locale}/contact`}
              className="inline-flex items-center gap-2 text-[#00C2C2] font-medium hover:underline"
            >
              Discuss your requirements →
            </a>
          </div>
        </section>
      </div>
    </main>
  );
}
