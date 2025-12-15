// src/app/[lang]/privacy/page.tsx
import Link from "next/link";

import { getDictionary } from "@/lib/dictionary";
import { locales, defaultLocale, type Locale } from "@/lib/i18n";

import { generateSeo } from "@/seo/generateSeo";
import { StructuredData } from "@/seo/SeoHead";
import { buildAllJsonLd, type BreadcrumbItem } from "@/seo/jsonld/all";
import { SEO_BASE } from "@/seo/config";

import { buildBreadcrumbs } from "@/lib/breadcrumbs";

interface PageProps {
  params: Promise<{ lang: string }>;
}

/* --------------------------------------------------------
 * Locale resolver
 * ------------------------------------------------------ */
function resolveLocale(lang: string): Locale {
  return locales.includes(lang as Locale) ? (lang as Locale) : defaultLocale;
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

  /* Localized date */
  const localeForDate =
    locale === "bg" ? "bg-BG" : locale === "ru" ? "ru-RU" : "en-GB";

  const lastUpdated = new Date().toLocaleDateString(localeForDate, {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  const pagePath = `/${locale}/privacy`;
  const pageUrl = `${SEO_BASE.siteUrl}${pagePath}`;

  /* --------------------------------------------------------
   * Breadcrumbs — авто через новый движок
   * ------------------------------------------------------ */
  const rawCrumbs = await buildBreadcrumbs(locale, pagePath, dict);

  const breadcrumbs: BreadcrumbItem[] = rawCrumbs.map((c) => ({
    name: c.label,
    url: c.href ?? pagePath, // 👈 всегда string, без undefined
  }));

  /* --------------------------------------------------------
   * JSON-LD V8 — WebPage + PrivacyPolicy
   * ------------------------------------------------------ */
  const jsonLd = buildAllJsonLd({
    includeOrganization: false,
    includeWebsite: false,

    breadcrumbs: breadcrumbs.length ? breadcrumbs : undefined,

    specific: {
      kind: "WebPage",
      data: {
        "@type": "WebPage",
        name: dict.privacyPolicy.title,
        description: dict.privacyPolicy.sections.introduction.text,
        url: pageUrl,
        inLanguage: locale,
        datePublished: "2023-01-01",
        dateModified: new Date().toISOString(),

        primaryImageOfPage: `${SEO_BASE.siteUrl}/og-corebit.jpg`,

        isPartOf: {
          "@type": "WebSite",
          name: SEO_BASE.siteName,
          url: SEO_BASE.siteUrl,
        },

        mainEntity: {
          "@type": "PrivacyPolicy",
          name: dict.privacyPolicy.title,
          description: dict.privacyPolicy.sections.introduction.text,
          inLanguage: locale,

          publisher: {
            "@type": "Organization",
            name: SEO_BASE.siteName,
            url: SEO_BASE.siteUrl,

            contactPoint: [
              {
                "@type": "ContactPoint",
                email: SEO_BASE.contacts.email,
                telephone: SEO_BASE.contacts.phone,
                contactType: "customer support",
                availableLanguage: ["en", "ru", "bg"],
              },
            ],
          },
        },
      },
    },
  });

  return (
    <main className="min-h-screen bg-corebit-dark text-corebit-light px-4 sm:px-6 lg:px-8 pt-24 pb-12">
      <StructuredData jsonLd={jsonLd} />

      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl sm:text-4xl font-bold text-[#00C2C2] mb-10 text-center">
          {dict.privacyPolicy.title}
        </h1>

        <div className="space-y-8 text-base sm:text-lg leading-relaxed text-[#cccccc]">
          {/* Introduction */}
          <section>
            <h2 className="text-[#00C2C2] text-xl font-semibold mb-4">
              {dict.privacyPolicy.sections.introduction.title}
            </h2>
            <p>{dict.privacyPolicy.sections.introduction.text}</p>
          </section>

          {/* Data collected */}
          <section>
            <h2 className="text-[#00C2C2] text-xl font-semibold mb-4">
              {dict.privacyPolicy.sections.dataCollected.title}
            </h2>
            <ul className="list-disc list-inside space-y-2">
              {dict.privacyPolicy.sections.dataCollected.items.map(
                (item, idx) => (
                  <li key={idx}>{item}</li>
                )
              )}
            </ul>
          </section>

          {/* Data usage */}
          <section>
            <h2 className="text-[#00C2C2] text-xl font-semibold mb-4">
              {dict.privacyPolicy.sections.dataUsage.title}
            </h2>
            <ul className="list-disc list-inside space-y-2">
              {dict.privacyPolicy.sections.dataUsage.items.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
          </section>

          {/* Data protection */}
          <section>
            <h2 className="text-[#00C2C2] text-xl font-semibold mb-4">
              {dict.privacyPolicy.sections.dataProtection.title}
            </h2>
            <p>{dict.privacyPolicy.sections.dataProtection.text}</p>
          </section>

          {/* Rights */}
          <section>
            <h2 className="text-[#00C2C2] text-xl font-semibold mb-4">
              {dict.privacyPolicy.sections.rights.title}
            </h2>
            <p>
              {dict.privacyPolicy.sections.rights.text}{" "}
              <Link
                href={`mailto:${SEO_BASE.contacts.email}`}
                className="text-[#00C2C2] underline"
              >
                {SEO_BASE.contacts.email}
              </Link>
              .
            </p>
          </section>

          {/* Updates */}
          <section>
            <h2 className="text-[#00C2C2] text-xl font-semibold mb-4">
              {dict.privacyPolicy.sections.updates.title}
            </h2>
            <p>{dict.privacyPolicy.sections.updates.text}</p>
          </section>
        </div>

        <p className="text-sm text-[#999999] mt-12 text-center">
          {dict.privacyPolicy.sections.lastUpdated}: {lastUpdated}
        </p>
      </div>
    </main>
  );
}
