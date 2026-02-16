// src/app/[lang]/terms/page.tsx
import Link from "next/link";

import { getDictionary } from "@/lib/dictionary";
import { locales, defaultLocale, type Locale } from "@/lib/i18n";

import { generateSeo } from "@/seo/generateSeo";
import { StructuredData } from "@/seo/SeoHead";
import { buildAllJsonLd } from "@/seo/jsonld/all";
import { SEO_BASE } from "@/seo/config";

import { buildBreadcrumbs } from "@/lib/breadcrumbs";
import Breadcrumbs from "@/components/Breadcrumbs";

import type { TermsSection } from "@/types/i18n";
import type { Metadata } from "next";

/**
 * Update this ONLY when you materially change the Terms page content.
 * Format: YYYY-MM-DD
 */
const TERMS_LAST_UPDATED = "2026-02-16";

/* --------------------------------------------------------
 * Locale resolver
 * ------------------------------------------------------ */
function resolveLocale(lang: string): Locale {
  return locales.includes(lang as Locale) ? (lang as Locale) : defaultLocale;
}

interface PageProps {
  params: Promise<{ lang: string }>;
}

/* --------------------------------------------------------
 * SEO metadata
 * ------------------------------------------------------ */
export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { lang } = await params;
  const locale = resolveLocale(lang);
  const dict = await getDictionary(locale);

  return generateSeo({
    lang: locale,
    path: `/${locale}/terms`,
    title: dict.terms.title,
    description: dict.terms.description,
    ogAccent: "legal",
  });
}

/* --------------------------------------------------------
 * TERMS PAGE
 * ------------------------------------------------------ */
export default async function TermsPage({ params }: PageProps) {
  const { lang } = await params;
  const locale = resolveLocale(lang);
  const dict = await getDictionary(locale);

  /* Localized date */
  const localeForDate =
    locale === "bg" ? "bg-BG" : locale === "ru" ? "ru-RU" : "en-GB";

  const lastUpdated = new Date(
    `${TERMS_LAST_UPDATED}T00:00:00Z`,
  ).toLocaleDateString(localeForDate, {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  const pagePath = `/${locale}/terms`;
  const pageUrl = `${SEO_BASE.siteUrl}${pagePath}`;

  const sections = Object.values(dict.terms.sections) as TermsSection[];

  /* --------------------------------------------------------
   * Breadcrumbs
   * ------------------------------------------------------ */
  const rawCrumbs = await buildBreadcrumbs(locale, pagePath, dict);

  // UI breadcrumbs (label / href)
  const uiBreadcrumbs = rawCrumbs.map((c) => ({
    label: c.label,
    href: c.href ?? pagePath,
  }));

  // JSON-LD breadcrumbs (name / url)
  const jsonLdBreadcrumbs = rawCrumbs
    .filter((c) => c.href)
    .map((c) => ({
      name: c.label,
      url: `${SEO_BASE.siteUrl}${c.href}`,
    }));

  /* --------------------------------------------------------
   * JSON-LD
   * ------------------------------------------------------ */
  const jsonLd = buildAllJsonLd({
    includeOrganization: false,
    includeWebsite: false,
    breadcrumbs: jsonLdBreadcrumbs.length ? jsonLdBreadcrumbs : undefined,
    specific: {
      kind: "WebPage",
      data: {
        "@type": "WebPage",
        name: dict.terms.title,
        description: dict.terms.description,
        url: pageUrl,
        inLanguage: locale,
        dateModified: `${TERMS_LAST_UPDATED}T00:00:00Z`,
        primaryImageOfPage: `${SEO_BASE.siteUrl}/og-corebit.jpg`,
        isPartOf: {
          "@type": "WebSite",
          name: SEO_BASE.siteName,
          url: SEO_BASE.siteUrl,
        },
        mainEntity: {
          "@type": "TermsOfService",
          name: dict.terms.title,
          description: dict.terms.description,
          inLanguage: locale,
        },
      },
    },
  });

  return (
    <main
      className="min-h-screen bg-corebit-dark text-corebit-light px-4 sm:px-6 lg:px-8 pt-24 pb-12"
      data-testid="terms-page"
    >
      <StructuredData jsonLd={jsonLd} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8 sm:mb-12">
        {/* Breadcrumbs */}
        <Breadcrumbs crumbs={uiBreadcrumbs} className="mb-8" />

        <h1 className="text-3xl sm:text-4xl font-bold text-[#00C2C2] mb-6 text-center">
          {dict.terms.title}
        </h1>

        {/* ACCEPTANCE NOTICE — browse-wrap */}
        <p className="mb-10 text-sm sm:text-base text-center text-[#aaaaaa] max-w-3xl mx-auto">
          {dict.terms.acceptance}
        </p>

        <div className="space-y-8 text-base sm:text-lg leading-relaxed text-[#cccccc]">
          {sections.map((section, i) => (
            <section key={i} className="space-y-4">
              <h2 className="text-[#00C2C2] text-xl font-semibold">
                {section.title}
              </h2>

              {"text" in section && section.text && <p>{section.text}</p>}

              {"list" in section && Array.isArray(section.list) && (
                <ul className="list-disc list-inside space-y-2">
                  {section.list.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </div>

        {/* ACCEPTANCE (REPEAT FOR ENFORCEABILITY) */}
        <p className="text-xs text-[#777777] mt-12 text-center max-w-3xl mx-auto">
          {dict.terms.acceptance}
        </p>

        {/* LAST UPDATED */}
        <p className="text-sm text-[#999999] mt-6 text-center">
          {dict.terms.lastUpdated}: {lastUpdated}
        </p>
      </div>
    </main>
  );
}
