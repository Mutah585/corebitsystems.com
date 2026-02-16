// src/app/[lang]/projects/page.tsx
import Projects from "@/components/Projects";

import { getDictionary } from "@/lib/dictionary";
import { locales, defaultLocale, type Locale } from "@/lib/i18n";

import Breadcrumbs from "@/components/Breadcrumbs";

import { generateSeo } from "@/seo/generateSeo";
import { StructuredData } from "@/seo/SeoHead";
import { buildAllJsonLd, type BreadcrumbItem } from "@/seo/jsonld/all";
import { buildBreadcrumbs } from "@/lib/breadcrumbs";
import { SEO_BASE, getCanonical } from "@/seo/config";

import { fetchProjects } from "@/lib/strapi/projects";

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
    // ✅ ВАЖНО: передаём путь С локалью, чтобы canonical/hreflang были 100% консистентны
    path: `/${locale}/projects`,
    title: dict.projects.title,
    description: dict.projects.subtitle,
    ogAccent: "projects",
  });
}

/* --------------------------------------------------------
 * PROJECTS PAGE
 * ------------------------------------------------------ */
export default async function ProjectsPage({ params }: PageProps) {
  const { lang } = await params;
  const locale = resolveLocale(lang);

  const [dict, projects] = await Promise.all([
    getDictionary(locale),
    fetchProjects(locale),
  ]);

  const relativePath = `/${locale}/projects`;
  const pageUrl = getCanonical(relativePath);

  /* --------------------------------------------------------
   * Breadcrumbs — V10
   * ------------------------------------------------------ */
  const rawCrumbs = await buildBreadcrumbs(locale, relativePath, dict);

  const breadcrumbs: BreadcrumbItem[] = rawCrumbs.map((c) => ({
    name: c.label,
    url: getCanonical(c.href ?? relativePath),
  }));

  const uiCrumbs = rawCrumbs.map((c) => ({
    label: c.label,
    href: c.href ?? relativePath,
  }));

  /* --------------------------------------------------------
   * JSON-LD — WebPage (authority)
   * ------------------------------------------------------ */
  const jsonLd = buildAllJsonLd({
    includeOrganization: false,
    includeWebsite: false,

    breadcrumbs: breadcrumbs.length ? breadcrumbs : undefined,

    specific: {
      kind: "WebPage",
      data: {
        "@type": "WebPage",
        name: dict.projects.title,
        url: pageUrl,
        description: dict.projects.subtitle,
        dateModified: new Date().toISOString(),
        inLanguage: locale,
        availableLanguage: [...locales],

        isPartOf: {
          "@type": "WebSite",
          name: SEO_BASE.siteName,
          url: SEO_BASE.siteUrl,
        },
      },
    },
  });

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
        <Breadcrumbs crumbs={uiCrumbs} />
      </div>

      {/* Projects */}
      <Projects t={dict.projects} lang={locale} projects={projects} />
    </main>
  );
}
