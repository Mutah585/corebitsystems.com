// src/app/[lang]/page.tsx

import Hero from "@/components/Hero";
import Stats from "@/components/Stats";
import About from "@/components/About";
import Services from "@/components/Services";
import Contact from "@/components/Contact";
import GDPRBanner from "@/components/GDPRBanner";

import BlogSection from "@/components/blog/BlogSection"; // ⬅ default import
import { getAllPosts } from "@/lib/blog/mockPosts";

import { getDictionary } from "@/lib/dictionary";
import { locales, defaultLocale, type Locale } from "@/lib/i18n";

import { StructuredData } from "@/seo/SeoHead";
import { generateSeo } from "@/seo/generateSeo";
import { buildAllJsonLd } from "@/seo/jsonld/all";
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

  return generateSeo({
    lang,
    path: `/${lang}`,
    title: t.home.title,
    description: t.home.subtitle,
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

  /* Hero translation */
  const heroT = {
    title: dict.home.title,
    subtitle: dict.home.subtitle,
    cta: dict.home.cta,
  };

  /* JSON-LD for homepage */
  const jsonLd = buildAllJsonLd({
    includeOrganization: false,
    includeWebsite: false,
    specific: {
      kind: "WebPage",
      data: {
        "@type": "WebPage",
        name: dict.home.title,
        description: dict.home.subtitle,
        url: `${SEO_BASE.siteUrl}/${lang}`,
        dateModified: new Date().toISOString(),
      },
    },
  });

  // 🔹 берём все посты для секции блога
  const blogPosts = getAllPosts();

  return (
    <main className="min-h-screen bg-corebit-dark text-corebit-light relative">
      {/* Full structured data */}
      <StructuredData jsonLd={jsonLd} />

      {/* HOMEPAGE SECTIONS */}
      <Hero t={heroT} lang={lang} />

      <Stats t={dict.stats} lang={lang} />

      <About t={dict.about} lang={lang} />

      <Services t={dict.services} lang={lang} />

      {/* 🔹 Секция блога на главной */}
      <BlogSection posts={blogPosts} locale={lang} />

      <Contact t={dict.contact} lang={lang} />

      <GDPRBanner t={dict.gdpr} lang={lang} />
    </main>
  );
}
