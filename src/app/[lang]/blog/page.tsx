// src/app/[lang]/blog/page.tsx

import Link from "next/link";
import { getDictionary } from "@/lib/dictionary";
import { locales, type Locale, defaultLocale } from "@/lib/i18n";

import { generateSeo } from "@/seo/generateSeo";
import { buildAllJsonLd } from "@/seo/jsonld/all";
import { StructuredData, SeoHead } from "@/seo/SeoHead";

import Breadcrumbs from "@/components/Breadcrumbs";
import { buildBreadcrumbs } from "@/lib/breadcrumbs";

import BlogSection from "@/components/blog/BlogSection";
import BlogCategoryFilter from "@/components/blog/BlogCategoryFilter";
import BlogPagination from "@/components/blog/BlogPagination";

import {
  getAllPostsPreview,
  getAllCategories,
} from "@/lib/blog/mockPosts";

import { blogUI } from "@/components/blog/blogUI";
import { SEO_BASE } from "@/seo/config";

interface PageProps {
  params: Promise<{ lang: string }>;
  searchParams?: Promise<{
    category?: string | string[];
    page?: string | string[];
  }>;
}

/* --------------------------------------------------------
 * Locale resolver
 * ------------------------------------------------------ */
function resolveLocale(lang: string): Locale {
  return locales.includes(lang as Locale) ? (lang as Locale) : defaultLocale;
}

/* --------------------------------------------------------
 * SEO metadata (Next 15: params must be awaited!)
 * ------------------------------------------------------ */
export async function generateMetadata(props: PageProps) {
  const { lang } = await props.params;

  const locale = resolveLocale(lang);
  const dict = await getDictionary(locale);

  const title = dict.blog?.title || blogUI[locale].listing.title;
  const description =
    dict.blog?.description || blogUI[locale].listing.subtitle;

  return generateSeo({
    lang: locale,
    path: `/${locale}/blog`,
    title,
    description,
    ogAccent: "blog",
  });
}

/* --------------------------------------------------------
 * PAGE — Blog Index (main blog page) + pagination
 * ------------------------------------------------------ */
export default async function BlogIndexPage(props: PageProps) {
  const { lang } = await props.params;
  const search = props.searchParams ? await props.searchParams : undefined;

  const locale = resolveLocale(lang);
  const dict = await getDictionary(locale);
  const ui = blogUI[locale];

  /* CATEGORY SELECTION */
  const rawCategory = search?.category;
  const category =
    typeof rawCategory === "string" && rawCategory.trim().length > 0
      ? rawCategory
      : null;

  /* PAGE SELECTION */
  const rawPage = search?.page;
  const pageParam =
    typeof rawPage === "string"
      ? rawPage
      : Array.isArray(rawPage)
      ? rawPage[0]
      : undefined;

  let currentPage = pageParam ? parseInt(pageParam, 10) : 1;
  if (!Number.isFinite(currentPage) || currentPage < 1) {
    currentPage = 1;
  }

  const PER_PAGE = 9;

  /* POSTS */
  const allPostsSorted = getAllPostsPreview()
    .slice()
    .sort((a, b) => {
      const ad = new Date(a.date).getTime();
      const bd = new Date(b.date).getTime();
      return bd - ad;
    });

  const categories = getAllCategories();

  const filteredPosts = category
    ? allPostsSorted.filter((p) => p.category === category)
    : allPostsSorted;

  const totalPages = Math.max(
    1,
    Math.ceil(filteredPosts.length / PER_PAGE)
  );

  if (currentPage > totalPages) {
    currentPage = totalPages;
  }

  const start = (currentPage - 1) * PER_PAGE;
  const pagePosts = filteredPosts.slice(start, start + PER_PAGE);

  const pageUrl = `${SEO_BASE.siteUrl}/${locale}/blog`;

  /* --------------------------------------------------------
   * AUTO-BREADCRUMBS (Home → Blog)
   * ------------------------------------------------------ */
  const crumbs = buildBreadcrumbs(locale, `/${locale}/blog`, dict);

  /* --------------------------------------------------------
   * JSON-LD (CollectionPage) — теперь использует auto-crumbs!!!
   * ------------------------------------------------------ */
  const jsonLd = buildAllJsonLd({
    breadcrumbs: crumbs.map((c) => ({
  name: c.label,
  url: c.href ?? pageUrl, // ALWAYS a string
})),
    specific: {
      kind: "WebPage",
      data: {
        "@type": "CollectionPage",
        name: dict.blog.title,
        description: dict.blog.description,
        url: pageUrl,
        dateModified: new Date().toISOString(),
        inLanguage: locale,
        availableLanguage: locales as string[],
        hasPart: pagePosts.map((post) => ({
          "@type": "Article",
          name: post.localeData[locale].title,
          url: `${pageUrl}/${post.slug}`,
        })),
      },
    },
  });

  return (
    <>
      <SeoHead />
      <StructuredData jsonLd={jsonLd} />

      {/* BREADCRUMBS */}
      <div className="max-w-7xl mx-auto px-6 lg:px-10 pt-10 relative z-10">
        <Breadcrumbs crumbs={crumbs} />
      </div>

      <div
        className="
          relative min-h-screen 
          pt-20 pb-44 
          max-w-7xl mx-auto 
          px-6 lg:px-10
        "
      >
        {/* BACKGROUND GLOW */}
        <div
          className="
            pointer-events-none absolute inset-0
            bg-gradient-to-b 
            from-[#00C2C2]/10 via-transparent to-transparent
            blur-3xl opacity-60
          "
        />

        {/* HEADER */}
        <header className="relative mb-16 flex flex-col gap-4">
          <h1
            className="
              text-5xl md:text-6xl 
              font-light tracking-tight 
              text-[#00C2C2]
              drop-shadow-[0_0_22px_rgba(0,194,194,0.35)]
            "
          >
            {ui.section.title}
          </h1>

          <p
            className="
              text-neutral-300 
              text-lg md:text-xl 
              mt-3 max-w-3xl leading-relaxed
            "
          >
            {ui.section.subtitle}
          </p>
        </header>

        {/* CATEGORY FILTER */}
        {categories.length > 0 && (
          <div className="relative mb-16">
            <BlogCategoryFilter
              categories={categories}
              activeCategory={category}
              locale={locale}
            />
          </div>
        )}

        {/* POSTS + PAGINATION */}
        <div className="relative">
          {pagePosts.length > 0 ? (
            <>
              <BlogSection posts={pagePosts} locale={locale} />
              <BlogPagination
                locale={locale}
                currentPage={currentPage}
                totalPages={totalPages}
                category={category}
              />
            </>
          ) : (
            <div
              className="
                mt-20 rounded-3xl 
                border border-white/10 
                bg-white/[0.02] 
                px-6 py-14 text-center
              "
            >
              <p className="text-neutral-400 text-base">
                {ui.listing.noResults}
              </p>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
