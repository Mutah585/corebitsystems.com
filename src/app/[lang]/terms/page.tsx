// src/app/[lang]/terms/page.tsx
import Link from "next/link";

import { StructuredData } from "@/seo/SeoHead";
import { buildAllJsonLd, type BreadcrumbItem } from "@/seo/jsonld/all";

import { getDictionary } from "@/lib/dictionary";
import { locales, defaultLocale, type Locale } from "@/lib/i18n";

import { generateSeo } from "@/seo/generateSeo";
import { SEO_BASE } from "@/seo/config";

import { buildBreadcrumbs } from "@/lib/breadcrumbs";

import type { TermsSection } from "@/types/i18n";
import type { Metadata } from "next";

/* --------------------------------------------------------
 * Locale Normalizer
 * ------------------------------------------------------ */
function resolveLocale(lang: string): Locale {
  return locales.includes(lang as Locale) ? (lang as Locale) : defaultLocale;
}

interface PageProps {
  params: Promise<{ lang: string }>;
}

/* --------------------------------------------------------
 * Metadata (SEO V8)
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
 * Page
 * ------------------------------------------------------ */
export default async function TermsPage({ params }: PageProps) {
  const { lang } = await params;
  const locale = resolveLocale(lang);
  const dict = await getDictionary(locale);

  const relativePath = `/${locale}/terms`;
  const pageUrl = `${SEO_BASE.siteUrl}${relativePath}`;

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
   * Breadcrumbs V10
   * ------------------------------------------------------ */
  const rawCrumbs = await buildBreadcrumbs(locale, relativePath, dict);

  const jsonCrumbs: BreadcrumbItem[] = rawCrumbs.map((c) => ({
    name: c.label,
    url: c.href ?? pageUrl,
  }));

  /* --------------------------------------------------------
   * JSON-LD — Legal Page (TermsOfService)
   * ------------------------------------------------------ */
  const jsonLd = buildAllJsonLd({
    includeOrganization: false,
    includeWebsite: false,
    breadcrumbs: jsonCrumbs,

    specific: {
      kind: "WebPage",
      data: {
        "@type": "WebPage",
        name: dict.terms.title,
        description: dict.terms.description,
        url: pageUrl,
        inLanguage: locale,
        dateModified: new Date().toISOString(),
        primaryImageOfPage: `${SEO_BASE.siteUrl}/og-corebit.jpg`,

        mainEntity: {
          "@type": "TermsOfService",
          name: dict.terms.title,
          description: dict.terms.description,
          url: pageUrl,
          publisher: {
            "@type": "Organization",
            name: SEO_BASE.siteName,
            url: SEO_BASE.siteUrl,
          },
        },
      },
    },
  });

  /* --------------------------------------------------------
   * Render
   * ------------------------------------------------------ */
  return (
    <main className="min-h-screen bg-corebit-dark text-corebit-light px-4 sm:px-6 lg:px-8 pt-24 pb-12">
      <StructuredData jsonLd={jsonLd} />

      <div className="max-w-4xl mx-auto">
        {/* TITLE */}
        <h1 className="text-3xl sm:text-4xl font-bold text-[#00C2C2] mb-6 text-center">
          {dict.terms.title}
        </h1>

        {/* ACCEPTANCE NOTICE — browse-wrap */}
        <p className="mb-10 text-sm sm:text-base text-center text-[#aaaaaa] max-w-3xl mx-auto">
          {dict.terms.acceptance}
        </p>

        {/* CONTENT */}
        <div className="space-y-8 text-base sm:text-lg leading-relaxed text-[#cccccc]">
          {sections.map((section, i) => (
            <section key={i}>
              <h2 className="text-[#00C2C2] text-xl font-semibold mb-4">
                {section.title}
              </h2>

              {"text" in section && section.text && (
                <p>{section.text}</p>
              )}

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
