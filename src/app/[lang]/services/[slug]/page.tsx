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
import { buildAllJsonLd } from "@/seo/jsonld/all";
import { SEO_BASE } from "@/seo/config";

interface PageProps {
  params: Promise<{ lang: string; slug: string }>;
}

/* --------------------------------------------------------
 * Locale & slug validators
 * ------------------------------------------------------ */
function resolveLocale(lang: string): Locale {
  return locales.includes(lang as Locale) ? (lang as Locale) : defaultLocale;
}

function isServiceSlug(v: string): v is ServiceSlug {
  return Object.prototype.hasOwnProperty.call(servicesData, v);
}

/* --------------------------------------------------------
 * Dynamic SEO metadata
 * ------------------------------------------------------ */
export async function generateMetadata({ params }: PageProps) {
  const { lang, slug } = await params;

  if (!isServiceSlug(slug))
    return { title: "Service Not Found | Corebit Systems" };

  const locale = resolveLocale(lang);
  const dict = await getDictionary(locale);

  return generateSeo({
    lang: locale,
    path: `/${locale}/services/${slug}`,
    title: dict.services.serviceTitles[slug],
    description: dict.services.serviceDescriptions[slug],
  });
}

/* --------------------------------------------------------
 * SERVICE PAGE
 * ------------------------------------------------------ */
export default async function ServicePage({ params }: PageProps) {
  const { lang, slug } = await params;

  if (!isServiceSlug(slug)) notFound();

  const locale = resolveLocale(lang);
  const dict = await getDictionary(locale);

  const section = dict.services;
  const service = servicesData[slug];

  if (!service) notFound();

  const itemsMap = getServiceItemsMap(slug);
  if (!itemsMap) notFound();

  const serviceTitle = section.serviceTitles[slug];
  const serviceDescription = section.serviceDescriptions[slug];

  const pageUrl = `${SEO_BASE.siteUrl}/${locale}/services/${slug}`;

  /* --------------------------------------------------------
   * JSON-LD: Service + OfferCatalog + Breadcrumbs
   * ------------------------------------------------------ */
  const jsonLd = buildAllJsonLd({
    breadcrumbs: [
      { name: dict.nav.home, url: `${SEO_BASE.siteUrl}/${locale}` },
      {
        name: dict.nav.services,
        url: `${SEO_BASE.siteUrl}/${locale}/services`,
      },
      { name: serviceTitle, url: pageUrl },
    ],

    specific: {
      kind: "service",
      data: {
        name: serviceTitle,
        description: serviceDescription,
        url: pageUrl,
      },
    },
  });

  return (
    <main className="min-h-screen text-corebit-light relative pt-20 pb-20">
      <StructuredData jsonLd={jsonLd} />

      {/* Background */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-[#0b0b0b]/25 via-[#0d0d0d]/35 to-[#151515]/45 backdrop-blur-[1px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Breadcrumbs */}
        <div className="pt-4 sm:pt-6 md:pt-7 mb-6">
          <Breadcrumbs
            crumbs={[
              { label: dict.nav.home, href: `/${locale}` },
              { label: dict.nav.services, href: `/${locale}/services` },
              { label: serviceTitle, href: `/${locale}/services/${slug}` },
            ]}
          />
        </div>

        {/* Title + Description */}
        <SectionWrapper parallax className="max-w-4xl mx-auto text-center">
          <h1 className="mt-2 text-4xl font-extrabold text-[#00C2C2] tracking-tight">
            {serviceTitle}
          </h1>

          <p className="mt-4 text-lg text-[#cfcfcf] mx-auto max-w-2xl">
            {serviceDescription}
          </p>
        </SectionWrapper>

        {/* Pricing */}
        <SectionWrapper parallax className="mt-12">
          <h2 className="text-2xl font-semibold text-center text-white mb-8">
            {section.pricingTitle}
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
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

                    <div
                      className="
                        flex items-center text-[#00C2C2] text-sm font-medium opacity-0 
                        group-hover:opacity-100 group-hover:translate-x-1 
                        transition-all duration-300 mt-4
                      "
                    >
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
