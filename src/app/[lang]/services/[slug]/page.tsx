// src/app/[lang]/services/[slug]/page.tsx

import { notFound } from "next/navigation";
import Link from "next/link";

import SectionWrapper from "@/components/layout/SectionWrapper";
import Breadcrumbs from "@/components/Breadcrumbs";

import { getDictionary } from "@/lib/dictionary";
import { locales, defaultLocale, type Locale } from "@/lib/i18n";

import {
  servicesData,
  getServiceItemsMap,
  type ServiceSlug,
  type ServiceItemKey,
} from "@/lib/services";

import { generateSeo } from "@/seo/generateSeo";
import { StructuredData } from "@/seo/SeoHead";
import { buildAllJsonLd, type BreadcrumbItem } from "@/seo/jsonld/all";

import { buildBreadcrumbs } from "@/lib/breadcrumbs";
import { SEO_BASE, getCanonical } from "@/seo/config";

/* --------------------------------------------------------
 * Helpers
 * ------------------------------------------------------ */
function resolveLocale(lang: string): Locale {
  return locales.includes(lang as Locale) ? (lang as Locale) : defaultLocale;
}

function isServiceSlug(v: string): v is ServiceSlug {
  return Object.prototype.hasOwnProperty.call(servicesData, v);
}

/* --------------------------------------------------------
 * SEO metadata
 * ------------------------------------------------------ */
export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>;
}) {
  const { lang, slug } = await params;

  if (!isServiceSlug(slug)) {
    return { title: "Service Not Found | Corebit Systems" };
  }

  const locale = resolveLocale(lang);
  const dict = await getDictionary(locale);

  return generateSeo({
    lang: locale,
    path: `/${locale}/services/${slug}`,
    title: dict.services.serviceTitles[slug],
    description: dict.services.serviceDescriptions[slug],
    ogAccent: "serviceDetail",
  });
}

/* --------------------------------------------------------
 * PAGE
 * ------------------------------------------------------ */
export default async function ServicePage({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>;
}) {
  const { lang, slug } = await params;

  if (!isServiceSlug(slug)) notFound();

  const locale = resolveLocale(lang);
  const dict = await getDictionary(locale);
  const section = dict.services;

  const service = servicesData[slug];
  const itemsMap = getServiceItemsMap(slug);

  if (!service || !itemsMap) notFound();

  const title = section.serviceTitles[slug];
  const description = section.serviceDescriptions[slug];

  const relativePath = `/${locale}/services/${slug}`;
  const canonicalUrl = getCanonical(relativePath);

  /* --------------------------------------------------------
   * Breadcrumbs
   * ------------------------------------------------------ */
  const rawCrumbs = await buildBreadcrumbs(locale, relativePath, dict);

  const breadcrumbs: BreadcrumbItem[] = rawCrumbs.map((c) => ({
    name: c.label,
    url: c.href ?? relativePath,
  }));

  const uiCrumbs = rawCrumbs.map((c) => ({
    label: c.label,
    href: c.href ?? relativePath,
  }));

  /* --------------------------------------------------------
   * JSON-LD
   * ------------------------------------------------------ */
  const jsonLd = buildAllJsonLd({
    includeOrganization: false,
    includeWebsite: false,
    breadcrumbs: breadcrumbs.length ? breadcrumbs : undefined,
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
   * UI
   * ------------------------------------------------------ */
  return (
    <main className="min-h-screen text-corebit-light relative pt-16 pb-24">
      <StructuredData jsonLd={jsonLd} />

      {/* BACKGROUND */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-[#0b0b0b]/25 via-[#0d0d0d]/35 to-[#151515]/45 backdrop-blur-[1px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* BREADCRUMBS */}
        <div className="pt-6 mb-4">
          <Breadcrumbs crumbs={uiCrumbs} />
        </div>

        {/* HERO TITLE */}
        <div className="max-w-4xl mx-auto text-center mt-8 mb-10">
          <h1 className="text-4xl md:text-5xl font-semibold text-[#00C2C2] tracking-tight">
            {title}
          </h1>

          <p className="mt-3 text-base md:text-lg text-[#cfcfcf] mx-auto max-w-2xl">
            {description}
          </p>
        </div>

        {/* PRICING */}
        <SectionWrapper parallax>
          <h2 className="text-xl md:text-2xl font-medium text-center text-white mb-8">
            {section.pricingTitle}
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 px-2">
            {service.pricing.flatMap((category) =>
              category.items.map((item) => {
                const key = item.name as ServiceItemKey;

                const price = section.servicePrices?.[key] ?? item.price;
                const details =
                  section.serviceDetails?.[key]?.deliverables ??
                  section.serviceDetails?.[key]?.benefits ??
                  [];

                return (
                  <Link
                    key={item.name}
                    href={`/${locale}/services/${slug}/${item.name}`}
                    className="
                      group relative bg-white/5 border border-white/10 rounded-2xl 
                      p-7 backdrop-blur-md flex flex-col 
                      transition-all duration-300 
                      hover:bg-white/10 hover:border-[#00C2C2]/40 
                      hover:shadow-[0_0_25px_#00C2C280]
                      hover:scale-[1.04]
                    "
                  >
                    <div className="absolute top-3 right-3 w-2 h-2 bg-[#00C2C2] rounded-full opacity-0 group-hover:opacity-100 transition" />

                    <h3 className="text-lg font-semibold text-white mb-3 tracking-tight">
                      {section.serviceItems[key]}
                    </h3>

                    <p className="text-2xl font-bold text-[#00C2C2] group-hover:text-white transition mb-4">
                      {price}
                    </p>

                    <ul className="text-sm text-[#cccccc] space-y-1 flex-grow">
                      {details.map((d, i) => (
                        <li key={i}>• {d}</li>
                      ))}
                    </ul>

                    <div className="flex items-center text-[#00C2C2] text-sm font-medium opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all duration-300 mt-4">
                      {section.learnMore}
                      <svg
                        className="w-4 h-4 ml-1"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M9 5l7 7-7 7"
                        />
                      </svg>
                    </div>
                  </Link>
                );
              })
            )}
          </div>
        </SectionWrapper>
      </div>
    </main>
  );
}
