// src/app/[lang]/projects/page.tsx
import Projects from "@/components/Projects";

import { getDictionary } from "@/lib/dictionary";
import { locales, defaultLocale, type Locale } from "@/lib/i18n";

import Breadcrumbs from "@/components/Breadcrumbs";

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
 * SEO metadata
 * ------------------------------------------------------ */
export async function generateMetadata({ params }: PageProps) {
  const { lang } = await params;
  const locale = resolveLocale(lang);
  const dict = await getDictionary(locale);

  return generateSeo({
    lang: locale,
    path: `/${locale}/projects`,
    title: dict.projects.title,
    description: dict.projects.subtitle,
  });
}

/* --------------------------------------------------------
 * PROJECTS PAGE
 * ------------------------------------------------------ */
export default async function ProjectsPage({ params }: PageProps) {
  const { lang } = await params;
  const locale = resolveLocale(lang);
  const dict = await getDictionary(locale);

  const pageUrl = `${SEO_BASE.siteUrl}/${locale}/projects`;

  /* --------------------------------------------------------
   * JSON-LD — правильный CollectionPage
   * ------------------------------------------------------ */
  const jsonLd = buildAllJsonLd({
    includeOrganization: false,
    includeWebsite: false,

    breadcrumbs: [
      { name: dict.nav.home, url: `${SEO_BASE.siteUrl}/${locale}` },
      { name: dict.projects.title, url: pageUrl },
    ],

    specific: {
      kind: "WebPage",
      data: {
        "@type": "CollectionPage",
        name: dict.projects.title,
        url: pageUrl,
        description: dict.projects.subtitle,
        dateModified: new Date().toISOString(),
        inLanguage: locale,

        isPartOf: {
          "@type": "WebSite",
          name: SEO_BASE.siteName,
          url: SEO_BASE.siteUrl,
        },
      },
    },
  });

  const crumbs = [
    { label: dict.nav.home, href: `/${locale}` },
    { label: dict.nav.projects, href: `/${locale}/projects` },
  ];

  return (
    <main className="min-h-screen text-corebit-light relative pt-24 pb-16">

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
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-6">
        <Breadcrumbs crumbs={crumbs} />
      </div>

      {/* Projects grid */}
      <Projects t={dict.projects} lang={locale} />
    </main>
  );
}
