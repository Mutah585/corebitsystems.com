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

import { getAllPostsPreview, getAllCategories } from "@/lib/blog/mockPosts";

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
 * SEO metadata
 * ------------------------------------------------------ */
export async function generateMetadata(props: PageProps) {
  const { lang } = await props.params;

  const locale = resolveLocale(lang);
  const dict = await getDictionary(locale);

  return generateSeo({
    lang: locale,
    path: `/${locale}/blog`,
    title: dict.blog?.title || blogUI[locale].listing.title,
    description: dict.blog?.description || blogUI[locale].listing.subtitle,
    ogAccent: "blog",
  });
}

/* --------------------------------------------------------
 * PAGE — Blog Index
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
  if (!Number.isFinite(currentPage) || currentPage < 1) currentPage = 1;

  const PER_PAGE = 9;

  /* POSTS */
  const allPostsSorted = getAllPostsPreview()
    .slice()
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  const categories = getAllCategories();

  const filteredPosts = category
    ? allPostsSorted.filter((p) => p.category === category)
    : allPostsSorted;

  const totalPages = Math.max(1, Math.ceil(filteredPosts.length / PER_PAGE));
  if (currentPage > totalPages) currentPage = totalPages;

  const start = (currentPage - 1) * PER_PAGE;
  const pagePosts = filteredPosts.slice(start, start + PER_PAGE);

  const pageUrl = `${SEO_BASE.siteUrl}/${locale}/blog`;

  /* AUTO-BREADCRUMBS */
  const crumbs = buildBreadcrumbs(locale, `/${locale}/blog`, dict);

  /* JSON-LD */
  const jsonLd = buildAllJsonLd({
    breadcrumbs: crumbs.map((c) => ({
      name: c.label,
      url: c.href ?? pageUrl,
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
        {/* BG */}
        <div
          className="
            pointer-events-none absolute inset-0
            bg-gradient-to-b 
            from-[#00C2C2]/10 via-transparent to-transparent
            blur-3xl opacity-60
          "
        />

        {/* MAIN HEADER */}
        <header className="relative mb-14 flex flex-col gap-4">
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
              max-w-3xl leading-relaxed
            "
          >
            {ui.section.subtitle}
          </p>
        </header>

        {/* CATEGORY FILTER */}
        {categories.length > 0 && (
          <div className="relative mb-12">
            <BlogCategoryFilter
              categories={categories}
              activeCategory={category}
              locale={locale}
            />
          </div>
        )}

        {/* ------------------------------------------------ */}
        {/* TITLE ROW: "Все статьи" + Button "Все категории" */}
        {/* ------------------------------------------------ */}

        <div
          className="
            relative mb-12
            flex items-center justify-between
            whitespace-nowrap gap-3
          "
        >
          <h2
            className="
              text-3xl sm:text-4xl md:text-5xl
              font-light tracking-tight text-white
              leading-none
            "
          >
            {locale === "ru"
              ? "Все статьи"
              : locale === "bg"
              ? "Всички статии"
              : "All articles"}
          </h2>

          <Link
            href={`/${locale}/blog/categories`}
            className="
              group inline-flex items-center gap-2
              px-4 py-2 sm:px-6 sm:py-3
              rounded-full text-sm font-medium
              border border-[#00C2C2]/40 text-[#00C2C2]
              bg-[#00C2C2]/10 backdrop-blur-md
              shrink-0 whitespace-nowrap
              hover:text-[#00E2E2]
              hover:border-[#00E2E2]/60
              hover:bg-[#00E2E2]/10
              hover:shadow-[0_0_26px_rgba(0,226,226,0.25)]
              transition-all duration-500
            "
          >
            {locale === "ru"
              ? "Все категории"
              : locale === "bg"
              ? "Всички категории"
              : "All categories"}{" "}
            →
          </Link>
        </div>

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
