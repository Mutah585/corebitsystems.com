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
import { getCanonical } from "@/seo/config";

/* -------------------------------------------------------- */
/* Helpers */
/* -------------------------------------------------------- */
function resolveLocale(lang: string): Locale {
  return locales.includes(lang as Locale) ? (lang as Locale) : defaultLocale;
}

function isServiceSlug(v: string): v is ServiceSlug {
  return Object.prototype.hasOwnProperty.call(servicesData, v);
}

/* -------------------------------------------------------- */
/* SEO */
/* -------------------------------------------------------- */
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

/* -------------------------------------------------------- */
/* PAGE */
/* -------------------------------------------------------- */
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

  /* ---------------- Breadcrumbs ---------------- */
  const rawCrumbs = await buildBreadcrumbs(locale, relativePath, dict);

  const breadcrumbs: BreadcrumbItem[] = rawCrumbs.map((c) => ({
    name: c.label,
    url: c.href ?? relativePath,
  }));

  const uiCrumbs = rawCrumbs.map((c) => ({
    label: c.label,
    href: c.href ?? relativePath,
  }));

  /* ---------------- JSON-LD ---------------- */
  const jsonLd = buildAllJsonLd({
    includeOrganization: false,
    includeWebsite: false,
    breadcrumbs,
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
    <main className="min-h-screen relative pt-16 pb-24">
      <StructuredData jsonLd={jsonLd} />

      {/* BACKGROUND */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-[#0b0b0b]/30 via-[#0d0d0d]/40 to-[#151515]/50" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* BREADCRUMBS */}
        <div className="pt-6 mb-6">
          <Breadcrumbs crumbs={uiCrumbs} />
        </div>

        {/* HERO */}
        <div className="max-w-4xl mx-auto text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-semibold text-[#00C2C2]">
            {title}
          </h1>
          <p className="mt-4 text-base md:text-lg text-[#cfcfcf]">
            {description}
          </p>
        </div>

        {/* PRICING */}
        <SectionWrapper parallax>
          <h2 className="text-xl md:text-2xl font-medium text-center text-white mb-10">
            {section.pricingTitle}
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">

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
                    className="group relative block"
                  >
                    {/* GLOW LAYER */}
                    <div
                      className="
                        pointer-events-none absolute -inset-5 rounded-3xl
                        opacity-0 group-hover:opacity-100 transition-opacity duration-500
                        blur-2xl
                        bg-[radial-gradient(ellipse_at_center,rgba(0,194,194,0.22),transparent_65%)]
                      "
                    />

                    {/* CARD */}
                    <div
                      className="
                        relative h-full flex flex-col
                        rounded-2xl border border-white/10
                        bg-white/5 backdrop-blur-md
                        p-7
                        transition-transform duration-300
                        group-hover:scale-[1.025]
                      "
                    >
                      {/* TITLE */}
                      <h3 className="min-h-[56px] text-lg font-semibold text-white tracking-tight">
                        {section.serviceItems[key]}
                      </h3>

                      {/* PRICE */}
                      <div className="min-h-[48px] flex items-center text-2xl font-bold text-[#00C2C2] mt-3">
                        {price}
                      </div>

                      {/* FEATURES */}
                      <ul className="mt-5 space-y-1.5 text-sm text-[#cccccc]">
                        {details.map((d, i) => (
                          <li key={i}>• {d}</li>
                        ))}
                      </ul>

                      {/* CTA */}
                      <div className="mt-auto pt-6 flex items-center text-sm font-medium text-[#00C2C2] opacity-0 group-hover:opacity-100 transition">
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
