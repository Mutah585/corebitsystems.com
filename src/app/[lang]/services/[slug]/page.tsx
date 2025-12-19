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
    title: dict.servicesSeo?.[slug]?.h1 ?? dict.services.serviceTitles[slug],
    description:
      dict.servicesSeo?.[slug]?.intro ??
      dict.services.serviceDescriptions[slug],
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

  const brand = dict.services;
  const seo = dict.servicesSeo?.[slug];

  const service = servicesData[slug];
  const itemsMap = getServiceItemsMap(slug);
  if (!service || !itemsMap) notFound();

  const title = brand.serviceTitles[slug];
  const description = brand.serviceDescriptions[slug];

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
        name: seo?.h1 ?? title,
        description: seo?.intro ?? description,
        url: canonicalUrl,
      },
    },
  });

  return (
    <main className="min-h-screen relative pt-16 pb-32">
      <StructuredData jsonLd={jsonLd} />

      {/* BACKGROUND */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-[#0b0b0b]/30 via-[#0d0d0d]/40 to-[#151515]/60" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* BREADCRUMBS */}
        <div className="pt-6 mb-8">
          <Breadcrumbs crumbs={uiCrumbs} />
        </div>

        {/* HERO */}
        <header className="max-w-4xl mx-auto text-center mb-24">
          <h1 className="text-4xl md:text-5xl font-semibold text-[#00C2C2]">
            {seo?.h1 ?? title}
          </h1>

          <p className="mt-5 text-base md:text-lg text-[#cfcfcf]">
            {seo?.intro ?? description}
          </p>

          <p className="mt-6 text-sm text-white/60">
            Designed for scalability, performance, and long-term business growth
          </p>
        </header>

        {/* PROBLEMS */}
        {seo?.problems && (
          <section className="mb-28">
            <h2 className="text-2xl font-semibold text-white mb-10">
              What This Service Solves
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {seo.problems.map((problem, i) => (
                <div
                  key={i}
                  className="p-6 rounded-xl bg-white/5 border border-white/10"
                >
                  <p className="text-[#d0d0d0]">{problem}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* PROCESS */}
        {seo?.process && (
          <section className="mb-28 max-w-3xl">
            <h2 className="text-2xl font-semibold text-white mb-10">
              Our Process
            </h2>

            <ol className="space-y-6">
              {seo.process.map((step, i) => (
                <li key={i} className="flex gap-5">
                  <span className="text-[#00C2C2] font-semibold">
                    {i + 1}.
                  </span>
                  <span className="text-[#d0d0d0]">{step}</span>
                </li>
              ))}
            </ol>
          </section>
        )}

        {/* USE CASES */}
        {seo?.useCases && (
          <section className="mb-28">
            <h2 className="text-2xl font-semibold text-white mb-10">
              Typical Use Cases
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {seo.useCases.map((uc, i) => (
                <div
                  key={i}
                  className="p-7 rounded-2xl bg-white/5 border border-white/10"
                >
                  <h3 className="text-lg font-semibold text-white mb-2">
                    {uc.title}
                  </h3>
                  <p className="text-[#cfcfcf]">{uc.description}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* OUTCOMES */}
        {seo?.outcomes && (
          <section className="mb-28 max-w-3xl">
            <h2 className="text-2xl font-semibold text-white mb-8">
              Business Outcomes
            </h2>

            <ul className="space-y-3">
              {seo.outcomes.map((outcome, i) => (
                <li key={i} className="flex gap-3 text-[#d0d0d0]">
                  <span className="text-[#00C2C2]">•</span>
                  {outcome}
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* WHY CHOOSE */}
        {seo?.whyChoose && (
          <section className="mb-28 max-w-3xl">
            <h2 className="text-2xl font-semibold text-white mb-8">
              Why Choose Corebit Systems
            </h2>

            <ul className="space-y-4">
              {seo.whyChoose.map((item, i) => (
                <li key={i} className="text-[#d0d0d0]">
                  {item}
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* PRICING */}
        <SectionWrapper parallax>
          <h2 className="text-xl md:text-2xl font-medium text-center text-white mb-12">
            {brand.pricingTitle}
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {service.pricing.flatMap((category) =>
              category.items.map((item) => {
                const key = item.name as ServiceItemKey;

                const price = brand.servicePrices?.[key] ?? item.price;
                const details =
                  brand.serviceDetails?.[key]?.deliverables ??
                  brand.serviceDetails?.[key]?.benefits ??
                  [];

                return (
                  <Link
                    key={item.name}
                    href={`/${locale}/services/${slug}/${item.name}`}
                    className="group relative block"
                  >
                    {/* GLOW */}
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
                      <h3 className="min-h-[56px] text-lg font-semibold text-white">
                        {brand.serviceItems[key]}
                      </h3>

                      <div className="min-h-[48px] flex items-center text-2xl font-bold text-[#00C2C2] mt-3">
                        {price}
                      </div>

                      <ul className="mt-5 space-y-1.5 text-sm text-[#cccccc]">
                        {details.map((d, i) => (
                          <li key={i}>• {d}</li>
                        ))}
                      </ul>

                      <div className="mt-auto pt-6 flex items-center text-sm font-medium text-[#00C2C2] opacity-0 group-hover:opacity-100 transition">
                        {brand.learnMore}
                      </div>
                    </div>
                  </Link>
                );
              })
            )}
          </div>
        </SectionWrapper>

        {/* FAQ */}
        {seo?.faq && (
          <section className="mt-32 max-w-3xl mx-auto">
            <h2 className="text-2xl font-semibold text-white mb-8">
              Frequently Asked Questions
            </h2>

            <div className="space-y-6">
              {seo.faq.map((f, i) => (
                <div key={i}>
                  <h3 className="font-medium text-white mb-2">
                    {f.question}
                  </h3>
                  <p className="text-[#cfcfcf]">{f.answer}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* FINAL CTA */}
        {seo?.cta && (
          <section className="text-center mt-32">
            <p className="text-xl text-white mb-6">{seo.cta}</p>

            <Link
              href={`/${locale}/contact`}
              className="
                inline-flex items-center px-7 py-3 rounded-full
                bg-[#00C2C2] text-black font-medium
                hover:bg-[#00e0e0] transition
              "
            >
              Contact Us
            </Link>
          </section>
        )}
      </div>
    </main>
  );
}
