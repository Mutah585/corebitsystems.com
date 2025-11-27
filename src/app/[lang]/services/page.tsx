// src/app/[lang]/services/page.tsx
import Services from "@/components/Services";
import Breadcrumbs from "@/components/Breadcrumbs";

import { getDictionary } from "@/lib/dictionary";
import { locales, defaultLocale, type Locale } from "@/lib/i18n";

import { generateSeo } from "@/seo/generateSeo";
import { StructuredData } from "@/seo/SeoHead";
import { buildAllJsonLd } from "@/seo/jsonld/all";
import { SEO_BASE } from "@/seo/config";

interface PageProps {
  params: Promise<{ lang: string }>;
}

function resolveLocale(lang: string): Locale {
  return locales.includes(lang as Locale) ? (lang as Locale) : defaultLocale;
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
    path: `/${locale}/services`,
    title: dict.services.title,
    description: dict.services.subtitle,
  });
}

/* --------------------------------------------------------
 * Services Main Page
 * ------------------------------------------------------ */
export default async function ServicesPage({ params }: PageProps) {
  const { lang } = await params;
  const locale = resolveLocale(lang);
  const dict = await getDictionary(locale);

  const pageUrl = `${SEO_BASE.siteUrl}/${locale}/services`;

  const crumbs = [
    { label: dict.nav.home, href: `/${locale}` },
    { label: dict.nav.services, href: `/${locale}/services` },
  ];

  /* --------------------------------------------------------
   * JSON-LD
   * ------------------------------------------------------ */
  const jsonLd = buildAllJsonLd({
    breadcrumbs: crumbs.map((c) => ({
      name: c.label,
      url: `${SEO_BASE.siteUrl}${c.href}`,
    })),

    specific: {
      kind: "WebPage",
      data: {
        "@type": "CollectionPage",
        name: dict.services.title,
        description: dict.services.subtitle,
        url: pageUrl,
        inLanguage: locale,
        dateModified: new Date().toISOString(),

        hasPart: [
          {
            "@type": "Service",
            name: dict.services.serviceTitles["web-development"],
            url: `${pageUrl}/web-development`,
          },
          {
            "@type": "Service",
            name: dict.services.serviceTitles["mobile-apps"],
            url: `${pageUrl}/mobile-apps`,
          },
          {
            "@type": "Service",
            name: dict.services.serviceTitles["support-maintenance"],
            url: `${pageUrl}/support-maintenance`,
          },
          {
            "@type": "Service",
            name: dict.services.serviceTitles["it-integrations"],
            url: `${pageUrl}/it-integrations`,
          },
          {
            "@type": "Service",
            name: dict.services.serviceTitles["packages"],
            url: `${pageUrl}/packages`,
          },
        ],
      },
    },
  });

  return (
    <main className="min-h-screen text-corebit-light relative pt-20 pb-16">
      <StructuredData jsonLd={jsonLd} />

      {/* Background */}
      <div
        className="
          absolute inset-0 -z-10
          bg-gradient-to-b 
          from-[#0b0b0b]/25
          via-[#0e0e0e]/35
          to-[#151515]/45
          backdrop-blur-[1px]
        "
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 mb-6">
        <Breadcrumbs crumbs={crumbs} />
      </div>

      {/* ❗️Без motion — сервисная страница чисто серверная */}
      <Services t={dict.services} lang={locale} />
    </main>
  );
}
