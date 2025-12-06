// src/app/[lang]/blog/tag/[tag]/page.tsx

import Link from "next/link";
import { notFound } from "next/navigation";

import { getDictionary } from "@/lib/dictionary";
import { locales, type Locale, defaultLocale } from "@/lib/i18n";

import { generateSeo } from "@/seo/generateSeo";
import { buildAllJsonLd } from "@/seo/jsonld/all";
import { StructuredData, SeoHead } from "@/seo/SeoHead";

import Breadcrumbs from "@/components/Breadcrumbs";
import { buildBreadcrumbs } from "@/seo/breadcrumbs";

import BlogSection from "@/components/blog/BlogSection";
import { filterByTag } from "@/lib/blog/mockPosts"; // corrected API
import { blogUI } from "@/components/blog/blogUI";

/* --------------------------------------------------------
 * Types
 * ------------------------------------------------------ */
interface PageProps {
  params: { lang: string; tag: string };
}

/* --------------------------------------------------------
 * Locale resolver
 * ------------------------------------------------------ */
function resolveLocale(l: string): Locale {
  return locales.includes(l as Locale) ? (l as Locale) : defaultLocale;
}

/* --------------------------------------------------------
 * SEO
 * ------------------------------------------------------ */
export async function generateMetadata({ params }: PageProps) {
  const locale = resolveLocale(params.lang);
  const tag = params.tag;

  return generateSeo({
    lang: locale,
    path: `/${locale}/blog/tag/${tag}`,
    title: `#${tag}`,
    description: `Articles tagged with ${tag}`,
    ogAccent: "#00C2C2",
  });
}

/* --------------------------------------------------------
 * PAGE
 * ------------------------------------------------------ */
export default async function TagPage({ params }: PageProps) {
  const locale = resolveLocale(params.lang);
  const dict = await getDictionary(locale);
  const ui = blogUI[locale];

  const tag = params.tag;
  const posts = filterByTag(tag); // fixed

  if (!posts.length) return notFound();

  const pageUrl = `https://corebitsystems.com/${locale}/blog/tag/${tag}`;

  /* --------------------------------------------------------
   * JSON-LD
   * ------------------------------------------------------ */
  const jsonLd = buildAllJsonLd({
    breadcrumbs: [
      { name: dict.nav.home, url: `/${locale}` },
      { name: dict.blog.title, url: `/${locale}/blog` },
      { name: "#" + tag, url: `/${locale}/blog/tag/${tag}` },
    ],
    specific: {
      kind: "WebPage",
      data: {
        "@type": "CollectionPage",
        name: `Tag: ${tag}`,
        description: `Articles tagged with ${tag}`,
        url: pageUrl,
        inLanguage: locale,
        dateModified: new Date().toISOString(),
        hasPart: posts.map((p) => ({
          "@type": "Article",
          name: p.localeData[locale].title,
          url: `${pageUrl}/${p.slug}`,
        })),
      },
    },
  });

  /* --------------------------------------------------------
   * AUTO-BREADCRUMBS
   * ------------------------------------------------------ */
  const auto = buildBreadcrumbs(locale, `/${locale}/blog/tag/${tag}`, dict);

  const crumbs = [
    { label: dict.nav.home, href: `/${locale}` },
    { label: dict.blog.title, href: `/${locale}/blog` },
    ...auto.slice(2), // чтобы не дублировать blog/tag
  ];

  return (
    <>
      <SeoHead />
      <StructuredData jsonLd={jsonLd} />

      {/* BREADCRUMBS */}
      <div className="max-w-7xl mx-auto px-6 lg:px-10 pt-10 relative z-10">
        <Breadcrumbs crumbs={crumbs} />
      </div>

      {/* PAGE CONTENT */}
      <div
        className="
          relative min-h-screen
          pt-20 pb-40
          max-w-7xl mx-auto
          px-6 lg:px-10
        "
      >
        {/* Background glow */}
        <div
          className="
            pointer-events-none absolute inset-0
            bg-gradient-to-b
            from-[#00C2C2]/10 via-transparent to-transparent
            blur-3xl opacity-60
          "
        />

        {/* HEADER */}
        <header className="relative mb-14">
          <h1
            className="
              text-5xl md:text-6xl
              font-light tracking-tight
              text-[#00C2C2]
              drop-shadow-[0_0_22px_rgba(0,194,194,0.35)]
            "
          >
            #{tag}
          </h1>

          <p
            className="
              text-neutral-300 
              text-lg md:text-xl
              mt-4 max-w-2xl leading-relaxed
            "
          >
            {locale === "ru"
              ? `Статьи с тегом «${tag}»`
              : locale === "bg"
              ? `Статии с таг „${tag}“`
              : `Articles tagged with “${tag}”`}
          </p>
        </header>

        {/* POSTS */}
        <div className="relative">
          <BlogSection posts={posts} locale={locale} />
        </div>
      </div>
    </>
  );
}
