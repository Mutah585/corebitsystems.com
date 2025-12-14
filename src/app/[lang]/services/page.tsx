// src/app/[lang]/services/page.tsx
import Breadcrumbs from "@/components/Breadcrumbs";
import Services from "@/components/services/Services";

import { getDictionary } from "@/lib/dictionary";
import { locales, defaultLocale, type Locale } from "@/lib/i18n";

import { generateSeo } from "@/seo/generateSeo";
import { StructuredData, SeoHead } from "@/seo/SeoHead";
import { buildAllJsonLd, type BreadcrumbItem } from "@/seo/jsonld/all";
import { buildBreadcrumbs } from "@/lib/breadcrumbs";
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
 * PAGE — Services (aligned with Blog)
 * ------------------------------------------------------ */
export default async function ServicesPage({ params }: PageProps) {
  const { lang } = await params;
  const locale = resolveLocale(lang);
  const dict = await getDictionary(locale);

  const relativePath = `/${locale}/services`;
  const canonicalUrl = getCanonical(relativePath);

  /* --------------------------------------------------------
   * Breadcrumbs
   * ------------------------------------------------------ */
  const crumbs = await buildBreadcrumbs(locale, relativePath, dict);

  const breadcrumbs: BreadcrumbItem[] = crumbs.map((c) => ({
    name: c.label,
    url: c.href ?? canonicalUrl,
  }));

  /* --------------------------------------------------------
   * JSON-LD — CollectionPage with Service items
   * ------------------------------------------------------ */
  const hasPart = Object.entries(dict.services.serviceTitles).map(
    ([slug, title]) => ({
      "@type": "Service",
      name: title,
      url: `${canonicalUrl}/${slug}`,
    })
  );

  const jsonLd = buildAllJsonLd({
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
    <>
      <SeoHead />
      <StructuredData jsonLd={jsonLd} />

      {/* Breadcrumbs — exactly like Blog */}
      <div className="max-w-7xl mx-auto px-6 lg:px-10 pt-24">
        <Breadcrumbs crumbs={crumbs} />
      </div>

      {/* Main content — exactly like Blog */}
      <main className="relative max-w-7xl mx-auto px-6 lg:px-10 pt-20 pb-44">
        <header className="mb-14 space-y-4">
          <h1 className="text-5xl md:text-6xl font-light text-[#00C2C2]">
            {dict.services.title}
          </h1>
          <p className="text-neutral-300 text-lg md:text-xl max-w-3xl">
            {dict.services.subtitle}
          </p>
        </header>

        <Services t={dict.services} lang={locale} />
      </main>
    </>
  );
}
