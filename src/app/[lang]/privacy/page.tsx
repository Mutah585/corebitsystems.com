// src/app/[lang]/privacy/page.tsx
import Link from "next/link";

import { getDictionary } from "@/lib/dictionary";
import { locales, defaultLocale, type Locale } from "@/lib/i18n";

import { generateSeo } from "@/seo/generateSeo";
import { StructuredData } from "@/seo/SeoHead";
import { buildAllJsonLd } from "@/seo/jsonld/all";
import { SEO_BASE } from "@/seo/config";

import { buildBreadcrumbs } from "@/lib/breadcrumbs";
import Breadcrumbs from "@/components/Breadcrumbs";

/**
 * Update this ONLY when you materially change the Privacy Policy content.
 * Format: YYYY-MM-DD
 */
const PRIVACY_LAST_UPDATED = "2026-02-16";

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
export async function generateMetadata({ params }: PageProps) {
  const { lang } = await params;
  const locale = resolveLocale(lang);
  const dict = await getDictionary(locale);

  return generateSeo({
    lang: locale,
    path: `/${locale}/privacy`,
    title: dict.privacyPolicy.title,
    description: dict.privacyPolicy.sections.introduction.text,
  });
}

/* --------------------------------------------------------
 * PRIVACY POLICY PAGE
 * ------------------------------------------------------ */
export default async function PrivacyPolicyPage({ params }: PageProps) {
  const { lang } = await params;
  const locale = resolveLocale(lang);
  const dict = await getDictionary(locale);
  const S = dict.privacyPolicy.sections;

  /* Localized date */
  const localeForDate =
    locale === "bg" ? "bg-BG" : locale === "ru" ? "ru-RU" : "en-GB";

  const lastUpdated = new Date(
    `${PRIVACY_LAST_UPDATED}T00:00:00Z`,
  ).toLocaleDateString(localeForDate, {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  const pagePath = `/${locale}/privacy`;
  const pageUrl = `${SEO_BASE.siteUrl}${pagePath}`;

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
        name: dict.privacyPolicy.title,
        description: S.introduction.text,
        url: pageUrl,
        inLanguage: locale,
        datePublished: SEO_BASE.privacyPublishedDate,
        dateModified: `${PRIVACY_LAST_UPDATED}T00:00:00Z`,
        primaryImageOfPage: `${SEO_BASE.siteUrl}/og-corebit.jpg`,
        isPartOf: {
          "@type": "WebSite",
          name: SEO_BASE.siteName,
          url: SEO_BASE.siteUrl,
        },
        mainEntity: {
          "@type": "PrivacyPolicy",
          name: dict.privacyPolicy.title,
          description: S.introduction.text,
          inLanguage: locale,
        },
      },
    },
  });

  return (
    <main
      className="min-h-screen bg-corebit-dark text-corebit-light px-4 sm:px-6 lg:px-8 pt-24 pb-12"
      data-testid="privacy-page"
    >
      <StructuredData jsonLd={jsonLd} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8 sm:mb-12">
        {/* Breadcrumbs */}
        <Breadcrumbs crumbs={uiBreadcrumbs} className="mb-8" />

        <h1 className="text-3xl sm:text-4xl font-bold text-[#00C2C2] mb-10 text-center">
          {dict.privacyPolicy.title}
        </h1>

        <div className="space-y-10 text-base sm:text-lg leading-relaxed text-[#cccccc]">
          <Section id="introduction" title={S.introduction.title}>
            <p>{S.introduction.text}</p>
          </Section>

          <Section id="scope" title={S.scope.title}>
            <p>{S.scope.text}</p>
          </Section>

          <Section id="data-collected" title={S.dataCollected.title}>
            <ul className="list-disc list-inside space-y-2">
              {S.dataCollected.items.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
          </Section>

          <Section id="data-usage" title={S.dataUsage.title}>
            <ul className="list-disc list-inside space-y-2">
              {S.dataUsage.items.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
          </Section>

          <Section id="legal-basis" title={S.legalBasis.title}>
            <ul className="list-disc list-inside space-y-2">
              {S.legalBasis.items.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
          </Section>

          <Section id="cookies" title={S.cookies.title}>
            <p>
              {S.cookies.text}{" "}
              <Link
                href={`/${locale}/cookie-policy`}
                className="text-[#00C2C2] underline underline-offset-4"
              >
                {S.cookies.linkLabel}
              </Link>
            </p>
          </Section>

          <Section id="data-sharing" title={S.dataSharing.title}>
            <p>{S.dataSharing.text}</p>
          </Section>

          <Section
            id="international-transfers"
            title={S.internationalTransfers.title}
          >
            <p>{S.internationalTransfers.text}</p>
          </Section>

          <Section id="data-retention" title={S.dataRetention.title}>
            <p>{S.dataRetention.text}</p>
          </Section>

          <Section id="security" title={S.security.title}>
            <p>{S.security.text}</p>
          </Section>

          <Section id="rights" title={S.rights.title}>
            <p>
              {S.rights.text} {S.rights.linkText}{" "}
              <Link
                href={`/${locale}/privacy-request`}
                className="text-[#00C2C2] underline underline-offset-4"
              >
                {S.rights.linkLabel}
              </Link>
              .
            </p>
          </Section>

          <Section id="children" title={S.children.title}>
            <p>{S.children.text}</p>
          </Section>

          <Section id="updates" title={S.updates.title}>
            <p>{S.updates.text}</p>
          </Section>

          <Section id="contact" title={S.contact.title}>
            <p>
              {S.contact.text}{" "}
              <Link
                href={`mailto:${SEO_BASE.contacts.email}`}
                className="text-[#00C2C2] underline underline-offset-4"
              >
                {SEO_BASE.contacts.email}
              </Link>
            </p>
          </Section>
        </div>

        <p className="text-sm text-[#999999] mt-12 text-center">
          {S.lastUpdated}: {lastUpdated}
        </p>
      </div>
    </main>
  );
}

/* --------------------------------------------------------
 * Section helper
 * ------------------------------------------------------ */
function Section({
  title,
  children,
  id,
}: {
  title: string;
  children: React.ReactNode;
  id?: string;
}) {
  return (
    <section id={id} className="space-y-4 scroll-mt-24">
      <h2 className="text-[#00C2C2] text-xl font-semibold">{title}</h2>
      {children}
    </section>
  );
}
