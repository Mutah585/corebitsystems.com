// src/app/[lang]/terms/page.tsx
import Link from "next/link";

import { StructuredData } from "@/seo/SeoHead";
import { buildAllJsonLd } from "@/seo/jsonld/all";

import { getDictionary } from "@/lib/dictionary";
import { locales, defaultLocale, type Locale } from "@/lib/i18n";

import { generateSeo } from "@/seo/generateSeo";
import { SEO_BASE } from "@/seo/config";

import type { TermsSection } from "@/lib/dictionary/type";
import type { Metadata } from "next";

/* --------------------------------------------------------
 * Locale Normalizer
 * -------------------------------------------------------- */
function resolveLocale(lang: string): Locale {
  return locales.includes(lang as Locale) ? (lang as Locale) : defaultLocale;
}

interface PageProps {
  params: Promise<{ lang: string }>;
}

/* --------------------------------------------------------
 * Metadata (via Corebit SEO Engine)
 * -------------------------------------------------------- */
export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { lang } = await params;
  const locale = resolveLocale(lang);
  const dict = await getDictionary(locale);

  return generateSeo({
    lang: locale,
    path: `/${locale}/terms`,
    title: dict.terms.title,
    description: dict.terms.description,
  });
}

/* --------------------------------------------------------
 * Page
 * -------------------------------------------------------- */
export default async function TermsPage({ params }: PageProps) {
  const { lang } = await params;
  const locale = resolveLocale(lang);
  const dict = await getDictionary(locale);

  /* Localized date */
  const localeDate =
    locale === "bg" ? "bg-BG" : locale === "ru" ? "ru-RU" : "en-GB";

  const lastUpdated = new Date().toLocaleDateString(localeDate, {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  const sections = Object.values(dict.terms.sections) as TermsSection[];

  /* --------------------------------------------------------
   * JSON-LD
   * -------------------------------------------------------- */
  const jsonLd = buildAllJsonLd({
    includeOrganization: true,
    includeWebsite: true,

    breadcrumbs: [
      { name: dict.nav.home, url: `${SEO_BASE.siteUrl}/${locale}` },
      { name: dict.terms.title, url: `${SEO_BASE.siteUrl}/${locale}/terms` },
    ],

    specific: {
      kind: "WebPage",
      data: {
        name: dict.terms.title,
        description: dict.terms.description,
        url: `${SEO_BASE.siteUrl}/${locale}/terms`,
        dateModified: new Date().toISOString(),
      },
    },
  });

  /* --------------------------------------------------------
   * Render
   * -------------------------------------------------------- */
  return (
    <main className="min-h-screen bg-corebit-dark text-corebit-light px-4 sm:px-6 lg:px-8 pt-24 pb-12">
      <StructuredData jsonLd={jsonLd} />

      <div className="max-w-4xl mx-auto">
        {/* Title */}
        <h1 className="text-3xl sm:text-4xl font-bold text-[#00C2C2] mb-10 text-center">
          {dict.terms.title}
        </h1>

        {/* Content */}
        <div className="space-y-8 text-base sm:text-lg leading-relaxed text-[#cccccc]">
          {sections.map((section, i) => (
            <section key={i}>
              <h2 className="text-[#00C2C2] text-xl font-semibold mb-4">
                {section.title}
              </h2>

              {"text" in section && <p>{section.text}</p>}

              {"list" in section && (
                <ul className="list-disc list-inside space-y-2">
                  {section.list.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </div>

        {/* Last updated */}
        <p className="text-sm text-[#999999] mt-12 text-center">
          {dict.terms.lastUpdated}: {lastUpdated}
        </p>
      </div>
    </main>
  );
}
