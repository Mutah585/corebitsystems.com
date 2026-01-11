// src/app/[lang]/about/page.tsx

import Breadcrumbs from "@/components/Breadcrumbs";
import AboutPageClient from "./AboutPageClient";

import { getDictionary } from "@/lib/dictionary";
import { locales, defaultLocale, type Locale } from "@/lib/i18n";

import { generateSeo } from "@/seo/generateSeo";
import { StructuredData } from "@/seo/SeoHead";
import { buildAllJsonLd, type BreadcrumbItem } from "@/seo/jsonld/all";
import { buildBreadcrumbs } from "@/lib/breadcrumbs";
import { SEO_BASE } from "@/seo/config";

import { fetchAboutPage } from "@/lib/strapi/about";
import { resolveAbout } from "@/lib/resolvers/resolveAbout";

/* -------------------------------------------------------- */
interface PageProps {
  params: Promise<{ lang: string }>;
}

function resolveLocale(lang: string): Locale {
  return locales.includes(lang as Locale) ? (lang as Locale) : defaultLocale;
}

/* -------------------------------------------------------- */
/* SEO */
export async function generateMetadata({ params }: PageProps) {
  const { lang } = await params;
  const locale = resolveLocale(lang);

  const dict = await getDictionary(locale);
  let cmsAbout = null;

  try {
    cmsAbout = await fetchAboutPage(locale);
  } catch {
    cmsAbout = null;
  }

  const about = resolveAbout(cmsAbout, dict.about);

  return generateSeo({
    lang: locale,
    path: `/${locale}/about`,
    title: about.title,
    description: about.intro.slice(0, 160),
  });
}

/* -------------------------------------------------------- */
/* PAGE */
export default async function AboutPage({ params }: PageProps) {
  const { lang } = await params;
  const locale = resolveLocale(lang);

  const dict = await getDictionary(locale);
  let cmsAbout = null;

  try {
    cmsAbout = await fetchAboutPage(locale);
  } catch {
    cmsAbout = null;
  }

  const about = resolveAbout(cmsAbout, dict.about);

  const relativePath = `/${locale}/about`;
  const pageUrl = `${SEO_BASE.siteUrl}${relativePath}`;

  const breadcrumbs = await buildBreadcrumbs(locale, relativePath, dict);

  const jsonBreadcrumbs: BreadcrumbItem[] = breadcrumbs.map((c) => ({
    name: c.label,
    url: c.href ?? pageUrl,
  }));

  const jsonLd = buildAllJsonLd({
    includeOrganization: false,
    includeWebsite: false,
    breadcrumbs: jsonBreadcrumbs,
    specific: {
      kind: "WebPage",
      data: {
        "@type": "AboutPage",
        name: about.title,
        description: about.intro,
        url: pageUrl,
        inLanguage: locale,
        dateModified: new Date().toISOString(),
        about: {
          "@type": "Organization",
          name: "Corebit Systems",
          url: SEO_BASE.siteUrl,
        },
        primaryImageOfPage: {
          "@type": "ImageObject",
          url: `${SEO_BASE.siteUrl}/og-corebit.jpg`,
        },
      },
    },
  });

  return (
    <main
      className="
        min-h-screen bg-corebit-dark text-corebit-light
        pt-24 pb-16 sm:pb-24
      "
    >
      <StructuredData jsonLd={jsonLd} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8 sm:mb-12">
        <Breadcrumbs crumbs={breadcrumbs} />
      </div>

      {/* 👉 ВЕСЬ UI В CLIENT, ДАННЫЕ УЖЕ РЕЗОЛВЛЕНЫ */}
      <AboutPageClient about={about} />
    </main>
  );
}
