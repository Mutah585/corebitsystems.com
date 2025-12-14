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

import { generateSeo } from "@/seo/generateSeo";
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

  if (!isValidServiceSlug(slug) || !isValidItemKey(slug as ServiceSlug, item))
    notFound();

  const locale = resolveLocale(lang);
  const dict = await getDictionary(locale);
  const section = dict.services;

  const data = getServiceItem(slug as ServiceSlug, item as ServiceItemKey);
  if (!data) notFound();

  const itemKey = item as ServiceItemKey;

  const title = section.serviceItems[itemKey] ?? data.title;
  const description =
    section.serviceDetails?.[itemKey]?.description ?? data.description;
  const benefits =
    section.serviceDetails?.[itemKey]?.benefits ?? data.benefits;
  const deliverables =
    section.serviceDetails?.[itemKey]?.deliverables ?? data.deliverables;
  const price = section.servicePrices?.[itemKey] ?? data.price;

  const relativePath = `/${locale}/services/${slug}/${itemKey}`;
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

  return (
    <main className="min-h-screen relative pt-16 pb-28 text-[#ededed]">
      <StructuredData jsonLd={jsonLd} />

      {/* BACKGROUND */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-[#0a0a0a]/45 via-[#0c0c0c]/55 to-[#141414]/65 backdrop-blur-[1px]" />

      {/* BREADCRUMBS */}
      <div className="max-w-7xl mx-auto px-6 pt-6 mb-8">
        <Breadcrumbs crumbs={crumbs} />
      </div>

      {/* CONTENT */}
      <div className="max-w-5xl mx-auto px-6">
        {/* HEADER */}
        <div className="text-center">
          <h1 className="text-4xl md:text-5xl font-semibold text-white tracking-tight">
            {title}
          </h1>

          {description && (
            <p className="mt-4 text-lg text-[#d1d1d1] max-w-3xl mx-auto">
              {description}
            </p>
          )}

          {/* PRICE */}
          <div className="mt-10 mb-14 inline-flex items-center justify-center px-10 py-4 rounded-2xl border border-[#00C2C2]/30 bg-[#00C2C2]/10 backdrop-blur-xl">
            <span className="text-xl font-semibold text-[#00C2C2]">
              {section.labels.price}: {price}
            </span>
          </div>
        </div>

        {/* DETAILS GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-14">
          {!!benefits?.length && (
            <div>
              <h2 className="text-xl font-semibold text-white mb-4">
                {section.labels.whyItMatters}
              </h2>
              <ul className="space-y-2 text-[#cccccc]">
                {benefits.map((b, i) => (
                  <li key={i}>• {b}</li>
                ))}
              </ul>
            </div>
          )}

          {!!deliverables?.length && (
            <div>
              <h2 className="text-xl font-semibold text-white mb-4">
                {section.labels.whatYouGet}
              </h2>
              <ul className="space-y-2 text-[#cccccc]">
                {deliverables.map((d, i) => (
                  <li key={i}>• {d}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
