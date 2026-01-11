// src/app/[lang]/page.tsx

import Hero from "@/components/Hero";
import Stats from "@/components/Stats";
import About from "@/components/About";
import HomeServicesSection from "@/components/services/HomeServicesSection";
import Contact from "@/components/Contact";

import HomeBlogSection from "@/components/blog/HomeBlogSection";

import { getDictionary } from "@/lib/dictionary";
import { locales, defaultLocale, type Locale } from "@/lib/i18n";

import { StructuredData } from "@/seo/SeoHead";
import { generateSeo } from "@/seo/generateSeo";
import { buildAllJsonLd } from "@/seo/jsonld/all";
import { buildBreadcrumbs } from "@/lib/breadcrumbs";
import { SEO_BASE } from "@/seo/config";

import { fetchPosts } from "@/lib/strapi/posts";
import type { BlogPostPreview } from "@/types/blog";

/* --------------------------------------------------------
 * Helpers
 * ------------------------------------------------------ */

function normalizeLocale(lang: string): Locale {
  return locales.includes(lang as Locale) ? (lang as Locale) : defaultLocale;
}

async function getLocale(
  params: Promise<{ lang: string }>
): Promise<Locale> {
  const { lang } = await params;
  return normalizeLocale(lang);
}

/* --------------------------------------------------------
 * SEO
 * ------------------------------------------------------ */

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const lang = await getLocale(params);
  const dict = await getDictionary(lang);

  const contentForDescription = [
    dict.home.subtitle,
    dict.services.title,
    dict.services.subtitle ?? dict.services.intro,
  ]
    .filter(Boolean)
    .join(". ");

  return generateSeo({
    lang,
    path: `/${lang}`,
    title: dict.home.title,
    autoDescriptionFromContent: contentForDescription,
  });
}

/* --------------------------------------------------------
 * PAGE
 * ------------------------------------------------------ */

export default async function HomePage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const lang = await getLocale(params);
  const dict = await getDictionary(lang);

  /* ---------------------------------------------
   * Hero texts
   * ------------------------------------------- */

  const heroT = {
    title: dict.home.title,
    subtitle: dict.home.subtitle,
    cta: dict.home.cta,
  };

  /* ---------------------------------------------
   * SEO / JSON-LD
   * ------------------------------------------- */

  /**
   * Главная страница — breadcrumbs не нужны.
   * buildBreadcrumbs(...) вернёт []
   */
  const breadcrumbs = await buildBreadcrumbs(lang, `/${lang}`, dict);

  const jsonLd = buildAllJsonLd({
    includeOrganization: false,
    includeWebsite: false,
    breadcrumbs: breadcrumbs.length
      ? breadcrumbs.map((c) => ({
          name: c.label,
          url: c.href!,
        }))
      : undefined,
    specific: {
      kind: "WebPage",
      data: {
        "@type": "WebPage",
        name: dict.home.title,
        description: dict.home.subtitle,
        url: `${SEO_BASE.siteUrl}/${lang}`,
        dateModified: new Date().toISOString(),
        inLanguage: lang,
      },
    },
  });

  /* ---------------------------------------------
   * BLOG — fetch from Strapi (latest 3 posts)
   * ------------------------------------------- */

  let blogPosts: BlogPostPreview[] = [];

try {
  const res = await fetchPosts({
    locale: lang,
    page: 1,
    pageSize: 3,
  });

  blogPosts = res.posts;
} catch (err) {
  // ❗ HomePage НЕ должна падать из-за Strapi
  blogPosts = [];
}

  /* ---------------------------------------------
   * Render
   * ------------------------------------------- */

  return (
    <main className="min-h-screen bg-corebit-dark text-corebit-light relative overflow-x-clip">
      <StructuredData jsonLd={jsonLd} />

      <Hero t={heroT} lang={lang} />
      <Stats t={dict.stats} lang={lang} />
      <About t={dict.aboutPreview} lang={lang} />
      <HomeServicesSection locale={lang} dict={dict.services} />

      {/* BLOG PREVIEW SECTION (Strapi, 3 latest posts) */}
      <HomeBlogSection posts={blogPosts} locale={lang} />

      <Contact t={dict.contact} lang={lang} />
    </main>
  );
}
