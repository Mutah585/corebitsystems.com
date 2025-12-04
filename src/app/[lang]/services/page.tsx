// src/app/[lang]/services/page.tsx
import Services from "@/components/Services";
import Breadcrumbs from "@/components/Breadcrumbs";

import { getDictionary } from "@/lib/dictionary";
import { locales, defaultLocale, type Locale } from "@/lib/i18n";

import { generateSeo } from "@/seo/generateSeo";
import { StructuredData } from "@/seo/SeoHead";
import { buildAllJsonLd } from "@/seo/jsonld/all";
import { buildBreadcrumbsFromPath } from "@/seo/breadcrumbs";
import { SEO_BASE, getCanonical } from "@/seo/config";

interface PageProps {
  params: Promise<{ lang: string }>;
}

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
    path: `/${locale}/services`,
    title: dict.services.title,
    description: dict.services.subtitle,
    ogAccent: "services",
  });
}

/* --------------------------------------------------------
 * SERVICES PAGE
 * ------------------------------------------------------ */
export default async function ServicesPage({ params }: PageProps) {
  const { lang } = await params;
  const locale = resolveLocale(lang);
  const dict = await getDictionary(locale);

  const relativePath = `/${locale}/services`;
  const canonicalUrl = getCanonical(relativePath);

  /* --------------------------------------------------------
   * Breadcrumbs V8 — автогенерация
   * ------------------------------------------------------ */
  const breadcrumbs = buildBreadcrumbsFromPath(relativePath);

  const uiCrumbs = breadcrumbs.map((c) => ({
    label: c.name,
    href: c.url,
  }));

  /* --------------------------------------------------------
   * JSON-LD V8 — CollectionPage + hasPart(Service)
   * ------------------------------------------------------ */
  const hasPart = Object.entries(dict.services.serviceTitles).map(
    ([key, title]) => ({
      "@type": "Service",
      name: title,
      url: `${canonicalUrl}/${key}`,
    })
  );

  const jsonLd = buildAllJsonLd({
    includeOrganization: false,
    includeWebsite: false,

    breadcrumbs,

    specific: {
      kind: "WebPage",
      data: {
        "@type": "CollectionPage",
        name: dict.services.title,
        description: dict.services.subtitle,
        url: canonicalUrl,
        inLanguage: locale,
        dateModified: new Date().toISOString(),

        hasPart,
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

      {/* Breadcrumbs */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 mb-6">
        <Breadcrumbs crumbs={uiCrumbs} />
      </div>

      <Services t={dict.services} lang={locale} />
    </main>
  );
}
