// src/app/[lang]/contact/page.tsx
import Contact from "@/components/Contact";
import { getDictionary } from "@/lib/dictionary";
import { locales, defaultLocale, type Locale } from "@/lib/i18n";

import { generateSeo } from "@/seo/generateSeo";
import { StructuredData } from "@/seo/StructuredData";
import { buildAllJsonLd } from "@/seo/jsonld/all";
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
 * SEO — премиум-уровень, автоматизированное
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
 * CONTACT PAGE — enterprise SEO
 * ------------------------------------------------------ */
export default async function ContactPage({ params }: PageProps) {
  const { lang } = await params;
  const locale = resolveLocale(lang);
  const dict = await getDictionary(locale);

  const pageUrl = `${SEO_BASE.canonicalUrl}/${locale}/contact`;

  /* JSON-LD (идеальный ContactPage) */
  const jsonLd = buildAllJsonLd({
    includeOrganization: false, // глобально в RootLayout
    includeWebsite: false,

    breadcrumbs: [
      { name: "Home", url: `${SEO_BASE.canonicalUrl}/${locale}` },
      { name: dict.contact.title, url: pageUrl },
    ],

    specific: {
      kind: "WebPage",
      data: {
        name: dict.contact.title,
        description: dict.contact.subtitle,
        url: pageUrl,
        dateModified: new Date().toISOString(),
        inLanguage: locale,

        // Google ContactPage semantics
        "@type": "ContactPage",
        isPartOf: {
          "@type": "WebSite",
          name: SEO_BASE.siteName,
          url: SEO_BASE.canonicalUrl,
        },

        about: {
          "@type": "Organization",
          name: SEO_BASE.siteName,
          url: SEO_BASE.canonicalUrl,
          email: "info@corebitsystems.com",
          telephone: "+35921234567",
        },
      },
    },
  });

  return (
    <main className="min-h-screen bg-corebit-dark text-corebit-light relative pt-24 pb-16 px-4 sm:px-6 lg:px-8">
      {/* JSON-LD */}
      <StructuredData jsonLd={jsonLd} />

      {/* UI */}
      <Contact t={dict.contact} />
    </main>
  );
}
