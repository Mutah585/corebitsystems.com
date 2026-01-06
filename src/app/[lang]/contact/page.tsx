// src/app/[lang]/contact/page.tsx

import Contact from "@/components/Contact";

import { getDictionary } from "@/lib/dictionary";
import { locales, defaultLocale, type Locale } from "@/lib/i18n";

import { generateSeo } from "@/seo/generateSeo";
import { StructuredData } from "@/seo/SeoHead";
import { buildAllJsonLd, type BreadcrumbItem } from "@/seo/jsonld/all";
import { buildBreadcrumbs } from "@/lib/breadcrumbs"; // ✅ новый движок
import { SEO_BASE } from "@/seo/config";

import Breadcrumbs from "@/components/Breadcrumbs";

interface PageProps {
  params: Promise<{ lang: string }>;
}

function resolveLocale(lang: string): Locale {
  return locales.includes(lang as Locale) ? (lang as Locale) : defaultLocale;
}

/* --------------------------------------------------------
 * SEO
 * -------------------------------------------------------- */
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
 * PAGE
 * -------------------------------------------------------- */
export default async function ContactPage({ params }: PageProps) {
  const { lang } = await params;
  const locale = resolveLocale(lang);
  const dict = await getDictionary(locale);

  const relativePath = `/${locale}/contact`;
  const pageUrl = `${SEO_BASE.siteUrl}${relativePath}`;

  /* --------------------------------------------------------
   * Breadcrumbs autogen (V10)
   * -------------------------------------------------------- */
  const rawCrumbs = await buildBreadcrumbs(locale, relativePath, dict);

  // JSON-LD строго требует url: string
  const jsonCrumbs: BreadcrumbItem[] = rawCrumbs.map((c) => ({
    name: c.label,
    url: c.href ?? pageUrl,
  }));

  // UI допускает отсутствие ссылки
  const uiCrumbs = rawCrumbs.map((c) => ({
    label: c.label,
    href: c.href,
  }));

  /* --------------------------------------------------------
   * JSON-LD — ContactPage
   * -------------------------------------------------------- */
  const jsonLd = buildAllJsonLd({
    includeOrganization: false,
    includeWebsite: false,
    breadcrumbs: jsonCrumbs,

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

      {/* UI breadcrumbs */}
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <Breadcrumbs crumbs={uiCrumbs} />
      </div>

      <Contact t={dict.contact} lang={locale} />
    </main>
  );
}
