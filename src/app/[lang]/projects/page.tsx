// src/app/[lang]/projects/page.tsx
import Projects from "@/components/Projects";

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
   * JSON-LD — CORRECT TYPE: CollectionPage
   * ------------------------------------------------------ */
  const jsonLd = buildAllJsonLd({
    includeOrganization: false,
    includeWebsite: false,

    breadcrumbs: [
      { name: "Home", url: `${SEO_BASE.siteUrl}/${locale}` },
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

  return (
    <main className="min-h-screen bg-corebit-dark text-corebit-light pt-24 pb-16 px-4 sm:px-6 lg:px-8">
      <StructuredData jsonLd={jsonLd} />

      {/* ✔ Передаём язык */}
      <Projects t={dict.projects} lang={locale} />
    </main>
  );
}
