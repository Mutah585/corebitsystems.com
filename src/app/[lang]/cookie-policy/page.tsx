// src/app/[lang]/cookie-policy/page.tsx
import Link from "next/link";

import { getDictionary } from "@/lib/dictionary";
import { locales, defaultLocale, type Locale } from "@/lib/i18n";

import { StructuredData } from "@/seo/SeoHead";
import { generateSeo } from "@/seo/generateSeo";
import { buildAllJsonLd } from "@/seo/jsonld/all";
import { SEO_BASE } from "@/seo/config";
import { buildBreadcrumbs } from "@/lib/breadcrumbs"; // ✅ новый движок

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
 * SEO metadata (AI-driven)
 * ------------------------------------------------------ */
export async function generateMetadata({ params }: PageProps) {
  const { lang } = await params;
  const locale = resolveLocale(lang);

  const dict = await getDictionary(locale);

  return generateSeo({
    lang: locale,
    path: `/${locale}/cookie-policy`,
    title: dict.cookiePolicy.title,
    description: dict.cookiePolicy.sections.whatAreCookies.text,
  });
}

/* --------------------------------------------------------
 * Cookie Policy Page
 * ------------------------------------------------------ */
export default async function CookiePolicyPage({ params }: PageProps) {
  const { lang } = await params;
  const locale = resolveLocale(lang);

  const dict = await getDictionary(locale);

  /* Localized date */
  const localeForDate =
    locale === "bg" ? "bg-BG" : locale === "ru" ? "ru-RU" : "en-GB";

  const lastUpdatedFormatted = new Date().toLocaleDateString(localeForDate, {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  const pagePath = `/${locale}/cookie-policy`;
  const pageUrl = `${SEO_BASE.siteUrl}/${locale}/cookie-policy`;

  /* --------------------------------------------------------
   * Breadcrumbs V10.1 — через новый движок
   * ------------------------------------------------------ */
  const rawCrumbs = await buildBreadcrumbs(locale, pagePath, dict);
  const breadcrumbs = rawCrumbs.map((c) => ({
    name: c.label,
    url: c.href ?? pagePath,
  }));

  /* --------------------------------------------------------
   * JSON-LD V8 — WebPage + mainEntity (CookiePolicy)
   * ------------------------------------------------------ */
  const jsonLd = buildAllJsonLd({
    includeOrganization: false,
    includeWebsite: false,

    breadcrumbs: breadcrumbs.length ? breadcrumbs : undefined,

    specific: {
      kind: "WebPage",
      data: {
        "@type": "WebPage",
        name: dict.cookiePolicy.title,
        description: dict.cookiePolicy.sections.whatAreCookies.text,
        url: pageUrl,
        inLanguage: locale,
        dateModified: new Date().toISOString(),
        datePublished: "2023-01-01",

        primaryImageOfPage: `${SEO_BASE.siteUrl}/og-corebit.jpg`,

        isPartOf: {
          "@type": "WebSite",
          name: SEO_BASE.siteName,
          url: SEO_BASE.siteUrl,
        },

        mainEntity: {
          "@type": "PrivacyPolicy",
          name: dict.cookiePolicy.title,
          about: "Cookie usage on website",
          inLanguage: locale,
        },
      },
    },
  });

  return (
    <main className="min-h-screen bg-corebit-dark text-corebit-light px-4 sm:px-6 lg:px-8 pt-24 pb-12">
      <StructuredData jsonLd={jsonLd} />

      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl sm:text-4xl font-bold text-[#00C2C2] mb-10 text-center">
          {dict.cookiePolicy.title}
        </h1>

        <div className="prose prose-invert max-w-none text-base sm:text-lg leading-relaxed text-[#cccccc] space-y-8">
          {/* What cookies are */}
          <section>
            <h2 className="text-[#00C2C2] text-xl font-semibold mb-4">
              {dict.cookiePolicy.sections.whatAreCookies.title}
            </h2>
            <p>{dict.cookiePolicy.sections.whatAreCookies.text}</p>
          </section>

          {/* Types of cookies */}
          <section>
            <h2 className="text-[#00C2C2] text-xl font-semibold mb-4">
              {dict.cookiePolicy.sections.types.title}
            </h2>

            <div className="space-y-4">
              {/* Essential */}
              <div className="p-4 bg-white/5 rounded-lg">
                <h3 className="text-lg font-semibold mb-2 text-[#00C2C2]">
                  {dict.cookiePolicy.sections.types.essentialTitle}
                </h3>
                <p>{dict.cookiePolicy.sections.types.essential}</p>
              </div>

              {/* Analytical */}
              <div className="p-4 bg-white/5 rounded-lg">
                <h3 className="text-lg font-semibold mb-2 text-[#00C2C2]">
                  {dict.cookiePolicy.sections.types.analyticalTitle}
                </h3>
                <p>{dict.cookiePolicy.sections.types.analytical}</p>
              </div>

              {/* Functional */}
              <div className="p-4 bg-white/5 rounded-lg">
                <h3 className="text-lg font-semibold mb-2 text-[#00C2C2]">
                  {dict.cookiePolicy.sections.types.functionalTitle}
                </h3>
                <p>{dict.cookiePolicy.sections.types.functional}</p>
              </div>
            </div>
          </section>

          {/* Manage */}
          <section>
            <h2 className="text-[#00C2C2] text-xl font-semibold mb-4">
              {dict.cookiePolicy.sections.manage.title}
            </h2>
            <p>
              {dict.cookiePolicy.sections.manage.text}{" "}
              <Link
                href="https://www.aboutcookies.org"
                className="text-[#00C2C2] underline"
                target="_blank"
                rel="noopener noreferrer"
              >
                aboutcookies.org
              </Link>
              .
            </p>
          </section>

          {/* Contact */}
          <section>
            <h2 className="text-[#00C2C2] text-xl font-semibold mb-4">
              {dict.cookiePolicy.sections.contact.title}
            </h2>
            <p>
              {dict.cookiePolicy.sections.contact.text}{" "}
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
              {dict.cookiePolicy.sections.updates.title}
            </h2>
            <p>{dict.cookiePolicy.sections.updates.text}</p>
          </section>
        </div>

        <p className="text-sm text-[#999999] mt-12 text-center">
          {dict.cookiePolicy.sections.lastUpdated}: {lastUpdatedFormatted}
        </p>
      </div>
    </main>
  );
}
