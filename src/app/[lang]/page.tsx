// src/app/[lang]/page.tsx

import Hero from "@/components/Hero";
import Stats from "@/components/Stats";
import About from "@/components/About";
import HomeServicesSection from "@/components/services/HomeServicesSection";
import Contact from "@/components/Contact";
import GDPRBanner from "@/components/GDPRBanner";

import HomeBlogSection from "@/components/blog/HomeBlogSection";
import { getAllPosts, getAllPostsPreview } from "@/lib/blog/mockPosts";

import { getDictionary } from "@/lib/dictionary";
import { locales, defaultLocale, type Locale } from "@/lib/i18n";

import { StructuredData } from "@/seo/SeoHead";
import { generateSeo } from "@/seo/generateSeo";
import { buildAllJsonLd } from "@/seo/jsonld/all";
import { buildBreadcrumbs } from "@/lib/breadcrumbs";
import { SEO_BASE } from "@/seo/config";

/* --------------------------------------------------------
 * Helpers
 * ------------------------------------------------------ */
function normalizeLocale(lang: string): Locale {
  return locales.includes(lang as Locale) ? (lang as Locale) : defaultLocale;
}

async function getLocale(params: Promise<{ lang: string }>): Promise<Locale> {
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
  const t = await getDictionary(lang);

  const contentForDescription = `${t.home.title}. ${t.home.subtitle}. ${t.services.title}`;

  return generateSeo({
    lang,
    path: `/${lang}`,
    title: t.home.title,
    description: undefined,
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

  const heroT = {
    title: dict.home.title,
    subtitle: dict.home.subtitle,
    cta: dict.home.cta,
  };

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

  const blogPosts = getAllPosts(); // если нужно где-то ещё — пусть будет

  return (
    <main className="min-h-screen bg-corebit-dark text-corebit-light relative">
      <StructuredData jsonLd={jsonLd} />

      <Hero t={heroT} lang={lang} />
      <Stats t={dict.stats} lang={lang} />
      <About t={dict.aboutPreview} lang={lang} />
      <HomeServicesSection locale={lang} dict={dict.services} />

      {/* BLOG PREVIEW SECTION (3 поста) */}
      <HomeBlogSection posts={getAllPostsPreview().slice(0, 3)} locale={lang} />

      <Contact t={dict.contact} lang={lang} />
      <GDPRBanner t={dict.gdpr} lang={lang} />
    </main>
  );
}
