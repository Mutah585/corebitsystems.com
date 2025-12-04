// src/app/[lang]/contact/page.tsx

import Contact from "@/components/Contact";
import { getDictionary } from "@/lib/dictionary";
import { locales, defaultLocale, type Locale } from "@/lib/i18n";

import { generateSeo } from "@/seo/generateSeo";
import { StructuredData } from "@/seo/SeoHead";
import { buildAllJsonLd } from "@/seo/jsonld/all";
import { buildBreadcrumbsFromPath } from "@/seo/breadcrumbs";
import { SEO_BASE } from "@/seo/config";

/* --------------------------------------------------------
 * Locale helper
 * ------------------------------------------------------ */
function resolveLocale(lang: string): Locale {
  return locales.includes(lang as Locale) ? (lang as Locale) : defaultLocale;
}

interface PageProps {
  params: Promise<{ lang: string }>;
}

/* --------------------------------------------------------
 * SEO
 * ------------------------------------------------------ */
export async function generateMetadata({ params }: PageProps) {
  const { lang } = await params;
  const locale = resolveLocale(lang);
  const dict = await getDictionary(locale);

  return generateSeo({
    lang: locale,
    path: `/${locale}/contact`,
    title: dict.contact.title,
    description: dict.contact.subtitle,
  });
}

/* --------------------------------------------------------
 * Contact Page
 * ------------------------------------------------------ */
export default async function ContactPage({ params }: PageProps) {
  const { lang } = await params;
  const locale = resolveLocale(lang);
  const dict = await getDictionary(locale);

  const pageUrl = `${SEO_BASE.siteUrl}/${locale}/contact`;

  /* --------------------------------------------------------
   * Breadcrumbs V8 — автогенерация
   * Пример:
   *   /en/contact → [Home, Contact]
   * ------------------------------------------------------ */
  const breadcrumbs = buildBreadcrumbsFromPath(`/${locale}/contact`);

  /* --------------------------------------------------------
   * JSON-LD — ContactPage + Organization contactPoint
   * ------------------------------------------------------ */
  const jsonLd = buildAllJsonLd({
    includeOrganization: false,
    includeWebsite: false,

    breadcrumbs: breadcrumbs.length ? breadcrumbs : undefined,

    specific: {
      kind: "WebPage",
      data: {
        "@type": "ContactPage",
        name: dict.contact.title,
        description: dict.contact.subtitle,
        url: pageUrl,
        inLanguage: locale,
        dateModified: new Date().toISOString(),

        primaryImageOfPage: `${SEO_BASE.siteUrl}/og-corebit.jpg`,

        about: {
          "@type": "Organization",
          name: SEO_BASE.siteName,
          url: SEO_BASE.siteUrl,
          email: SEO_BASE.contacts.email,
          telephone: SEO_BASE.contacts.phone,

          contactPoint: [
            {
              "@type": "ContactPoint",
              telephone: SEO_BASE.contacts.phone,
              email: SEO_BASE.contacts.email,
              contactType: "customer support",
              areaServed: ["EU", "Worldwide"],
              availableLanguage: ["en", "ru", "bg"],
            },
          ],
        },
      },
    },
  });

  return (
    <main className="min-h-screen bg-corebit-dark text-corebit-light relative pt-24 pb-16 px-4 sm:px-6 lg:px-8">
      <StructuredData jsonLd={jsonLd} />

      <Contact t={dict.contact} lang={locale} />
    </main>
  );
}
