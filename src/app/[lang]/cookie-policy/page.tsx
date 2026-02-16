// src/app/[lang]/cookie-policy/page.tsx
import Link from "next/link";

import { getDictionary } from "@/lib/dictionary";
import { locales, defaultLocale, type Locale } from "@/lib/i18n";

import { StructuredData } from "@/seo/SeoHead";
import { generateSeo } from "@/seo/generateSeo";
import { buildAllJsonLd } from "@/seo/jsonld/all";
import { SEO_BASE } from "@/seo/config";

import { buildBreadcrumbs } from "@/lib/breadcrumbs";
import Breadcrumbs from "@/components/Breadcrumbs";

/**
 * Update this ONLY when you materially change the Cookie Policy content.
 * Format: YYYY-MM-DD
 */
const COOKIE_POLICY_LAST_UPDATED = "2026-02-16";

/**
 * If you have a canonical published date in your SEO config, it should be used here.
 * Prefer adding `cookiePolicyPublishedDate` to SEO_BASE in `src/seo/config.ts`.
 *
 * For now, we keep the old hardcoded published date as a safe fallback (no behavior loss).
 */
const COOKIE_POLICY_PUBLISHED_DATE =
  "2023-01-01" as const;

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
    path: `/${locale}/cookie-policy`,
    title: dict.cookiePolicy.title,
    description: dict.cookiePolicy.sections.intro.text,
  });
}

/* --------------------------------------------------------
 * COOKIE POLICY PAGE
 * ------------------------------------------------------ */
export default async function CookiePolicyPage({ params }: PageProps) {
  const { lang } = await params;
  const locale = resolveLocale(lang);
  const dict = await getDictionary(locale);

  const localeForDate =
    locale === "bg" ? "bg-BG" : locale === "ru" ? "ru-RU" : "en-GB";

  const lastUpdatedFormatted = new Date(
    `${COOKIE_POLICY_LAST_UPDATED}T00:00:00Z`,
  ).toLocaleDateString(localeForDate, {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  const pagePath = `/${locale}/cookie-policy`;
  const pageUrl = `${SEO_BASE.siteUrl}${pagePath}`;

  /* --------------------------------------------------------
   * Breadcrumbs
   * ------------------------------------------------------ */
  const rawCrumbs = await buildBreadcrumbs(locale, pagePath, dict);

  // UI breadcrumbs
  const uiBreadcrumbs = rawCrumbs.map((c) => ({
    label: c.label,
    href: c.href ?? pagePath,
  }));

  // JSON-LD breadcrumbs
  const jsonLdBreadcrumbs = rawCrumbs
    .filter((c) => c.href)
    .map((c) => ({
      name: c.label,
      url: `${SEO_BASE.siteUrl}${c.href}`,
    }));

  const cp = dict.cookiePolicy;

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
        name: cp.title,
        description: cp.sections.intro.text,
        url: pageUrl,
        inLanguage: locale,
        dateModified: `${COOKIE_POLICY_LAST_UPDATED}T00:00:00Z`,
        datePublished: COOKIE_POLICY_PUBLISHED_DATE,
        primaryImageOfPage: `${SEO_BASE.siteUrl}/og-corebit.jpg`,
        isPartOf: {
          "@type": "WebSite",
          name: SEO_BASE.siteName,
          url: SEO_BASE.siteUrl,
        },
        // Cookie Policy is commonly modeled as PrivacyPolicy in schema.org usage.
        mainEntity: {
          "@type": "PrivacyPolicy",
          name: cp.title,
          description: "Information about cookies and similar technologies",
          inLanguage: locale,
        },
      },
    },
  });

  return (
    <main className="min-h-screen bg-corebit-dark text-corebit-light px-4 sm:px-6 lg:px-8 pt-28 pb-16">
      <StructuredData jsonLd={jsonLd} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8 sm:mb-12">
        {/* Breadcrumbs */}
        <Breadcrumbs crumbs={uiBreadcrumbs} className="mb-8" />

        {/* Header */}
        <header className="mb-12 text-center">
          <h1 className="text-3xl sm:text-4xl font-bold text-[#00E2E2] mb-4">
            {cp.title}
          </h1>

          <div className="inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/5 px-5 py-2 text-sm text-[#9fbaba]">
            <span>{cp.meta.lastUpdatedLabel}:</span>
            <span className="text-[#cfeaea]">{lastUpdatedFormatted}</span>
          </div>
        </header>

        {/* Intro */}
        <section className="rounded-2xl border border-white/10 bg-gradient-to-b from-white/6 to-white/3 px-6 py-6 mb-10">
          <p className="text-base sm:text-lg leading-relaxed text-[#d2d2d2]">
            {cp.sections.intro.text}
          </p>
        </section>

        {/* Content */}
        <div className="space-y-12 text-base sm:text-lg leading-relaxed text-[#cccccc]">
          <Section title={cp.sections.whatAreCookies.title}>
            <p>{cp.sections.whatAreCookies.text}</p>

            <ul className="mt-4 space-y-2 list-disc list-inside text-[#cfcfcf]">
              <li>{cp.sections.whatAreCookies.bullets.session}</li>
              <li>{cp.sections.whatAreCookies.bullets.persistent}</li>
            </ul>
          </Section>

          <Section title={cp.sections.whoWeAre.title}>
            <p>{cp.sections.whoWeAre.text}</p>
            <p className="mt-4">
              <Link
                href={`/${locale}/privacy`}
                className="text-[#00E2E2] underline underline-offset-4"
              >
                {cp.sections.whoWeAre.privacyPolicyLinkLabel}
              </Link>
            </p>
          </Section>

          <Section title={cp.sections.types.title}>
            <div className="grid gap-4">
              <CookieTypeCard
                title={cp.sections.types.necessary.title}
                text={cp.sections.types.necessary.text}
                legalBasis={cp.sections.types.necessary.legalBasis}
              />

              <CookieTypeCard
                title={cp.sections.types.analytics.title}
                text={cp.sections.types.analytics.text}
                legalBasis={cp.sections.types.analytics.legalBasis}
                examplesTitle={cp.sections.types.analytics.examplesTitle}
                examples={cp.sections.types.analytics.examples}
              />

              <CookieTypeCard
                title={cp.sections.types.marketing.title}
                text={cp.sections.types.marketing.text}
                legalBasis={cp.sections.types.marketing.legalBasis}
                examplesTitle={cp.sections.types.marketing.examplesTitle}
                examples={cp.sections.types.marketing.examples}
              />

              <CookieTypeCard
                title={cp.sections.types.preferences.title}
                text={cp.sections.types.preferences.text}
                legalBasis={cp.sections.types.preferences.legalBasis}
              />
            </div>
          </Section>

          <Section title={cp.sections.thirdParty.title}>
            <p>{cp.sections.thirdParty.text}</p>
          </Section>

          <Section title={cp.sections.duration.title}>
            <p>{cp.sections.duration.text}</p>
            <ul className="mt-4 space-y-2 list-disc list-inside text-[#cfcfcf]">
              <li>{cp.sections.duration.bullets.session}</li>
              <li>{cp.sections.duration.bullets.persistent}</li>
            </ul>
            <p className="mt-4 text-[#aebbbb]">{cp.sections.duration.note}</p>
          </Section>

          <Section title={cp.sections.managing.title}>
            <p>{cp.sections.managing.text}</p>
            <ul className="mt-4 space-y-2 list-disc list-inside text-[#cfcfcf]">
              {cp.sections.managing.options.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
            <p className="mt-4 text-[#aebbbb]">{cp.sections.managing.note}</p>
          </Section>

          <Section title={cp.sections.rights.title}>
            <p>{cp.sections.rights.text}</p>
            <ul className="mt-4 space-y-2 list-disc list-inside text-[#cfcfcf]">
              {cp.sections.rights.items.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
            <p className="mt-4 text-[#aebbbb]">{cp.sections.rights.note}</p>
          </Section>

          <Section title={cp.sections.updates.title}>
            <p>{cp.sections.updates.text}</p>
          </Section>

          <Section title={cp.sections.contact.title}>
            <p>{cp.sections.contact.text}</p>
            <p className="mt-4">
              <Link
                href={`/${locale}/privacy`}
                className="text-[#00E2E2] underline underline-offset-4"
              >
                {cp.sections.contact.privacyPolicyLinkLabel}
              </Link>
            </p>
          </Section>
        </div>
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
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="space-y-4">
      <h2 className="text-xl sm:text-2xl font-semibold text-[#00E2E2]">
        {title}
      </h2>
      {children}
    </section>
  );
}

function CookieTypeCard({
  title,
  text,
  legalBasis,
  examplesTitle,
  examples,
}: {
  title: string;
  text: string;
  legalBasis: string;
  examplesTitle?: string;
  examples?: string[];
}) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 px-6 py-5 transition-colors hover:border-[#00C2C2]/40">
      <div className="flex items-start justify-between gap-6">
        <h3 className="text-lg font-semibold text-[#00E2E2]">{title}</h3>
        <span className="shrink-0 rounded-full border border-white/10 bg-black/20 px-3 py-1 text-xs text-[#9fbaba]">
          {legalBasis}
        </span>
      </div>

      <p className="mt-3 text-[#d0d0d0]">{text}</p>

      {examples && examples.length ? (
        <div className="mt-4">
          <p className="text-sm text-[#9fbaba]">{examplesTitle}</p>
          <ul className="mt-2 space-y-1 list-disc list-inside text-[#cfcfcf]">
            {examples.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
        </div>
      ) : null}
    </div>
  );
}
