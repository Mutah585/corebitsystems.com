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
import BlogSearchBar from "@/components/blog/BlogSearchBar";
import BlogPagination from "@/components/blog/BlogPagination";

import { blogUI } from "@/components/blog/blogUI";
import { SEO_BASE } from "@/seo/config";

import { fetchPosts } from "@/lib/strapi/posts";
import { mapStrapiPostToPreview } from "@/lib/strapi/adapters";

import type { BlogPostPreview } from "@/types/blog";
import type { BlogCategory } from "@/types/blog-taxonomy";

/* --------------------------------------------------------
 * TYPES (Strapi v5 DTO – minimal, UI-oriented)
 * ------------------------------------------------------ */

type StrapiCategory = {
  slug?: string;
  name?: string;
};

type StrapiTag = {
  slug?: string;
  name?: string;
};

type StrapiPost = {
  id: number;
  slug?: string;
  title?: string;
  excerpt?: string;
  publishedAt?: string;
  date?: string;
  readingTimeMinutes?: number;
  cover?: {
    url?: string;
  };
  category?: StrapiCategory | null;
  tags?: StrapiTag[];
};

/* --------------------------------------------------------
 * PAGE PROPS
 * ------------------------------------------------------ */

interface PageProps {
  params: Promise<{ lang: string }>;
  searchParams?: Promise<{
    category?: string | string[];
    page?: string | string[];
    q?: string | string[];
  }>;
}

const PER_PAGE = 9;

/* --------------------------------------------------------
 * Locale resolver
 * ------------------------------------------------------ */

function resolveLocale(lang: string): Locale {
  return locales.includes(lang as Locale) ? (lang as Locale) : defaultLocale;
}

/* --------------------------------------------------------
 * Search normalization
 * ------------------------------------------------------ */

function normalize(str: string) {
  return str
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

function matchesQuery(post: BlogPostPreview, q: string) {
  const query = normalize(q);

  const strings = [post.title, post.description]
    .filter(Boolean)
    .map((s) => normalize(s));

  return strings.some((text) => text.includes(query));
}

/* --------------------------------------------------------
 * SEO metadata
 * ------------------------------------------------------ */

export async function generateMetadata(props: PageProps) {
  const { lang } = await props.params;
  const search = props.searchParams ? await props.searchParams : undefined;

  const locale = resolveLocale(lang);

  const rawQ = search?.q;
  const query = typeof rawQ === "string" ? rawQ.trim() : "";

  return generateSeo({
    lang: locale,
    path: `/${locale}/blog`,
    title: blogUI[locale].listing.title,
    description: blogUI[locale].listing.subtitle,
    ogTag: locale === "ru" ? "Блог" : locale === "bg" ? "Блог" : "Blog",
    robotsOverride: query ? { index: false, follow: true } : undefined,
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

  const rawCategory = search?.category;
  const category =
    typeof rawCategory === "string" && rawCategory.trim().length > 0
      ? rawCategory
      : null;

  const rawPage = search?.page;
  let currentPage = typeof rawPage === "string" ? parseInt(rawPage, 10) : 1;
  if (!Number.isFinite(currentPage) || currentPage < 1) currentPage = 1;

  const rawQ = search?.q;
  const query = typeof rawQ === "string" ? rawQ.trim() : "";

  /* ---------------------------------------------
   * Fetch + normalize Strapi data
   * ------------------------------------------- */

  const { posts } = await fetchPosts({
    locale,
    page: 1,
    pageSize: 50,
  });

  const allPostsSorted: BlogPostPreview[] = (posts as StrapiPost[]).map(
    (post) =>
      mapStrapiPostToPreview(
        {
          ...post,
          category: post.category
            ? {
                slug: post.category.slug,
                name: post.category.name,
              }
            : undefined,
          tags:
            post.tags?.map((t) => ({
              slug: t.slug,
              name: t.name,
            })) ?? [],
        },
        locale
      )
  );

  /* ---------------------------------------------
   * Categories
   * ------------------------------------------- */

  const categories: BlogCategory[] = Array.from(
    new Map(allPostsSorted.map((p) => [p.category.slug, p.category])).values()
  ).sort((a, b) => a.title.localeCompare(b.title));

  /* ---------------------------------------------
   * Filtering & pagination
   * ------------------------------------------- */

  let filteredPosts = category
    ? allPostsSorted.filter((p) => p.category.slug === category)
    : allPostsSorted;

  if (query) {
    filteredPosts = filteredPosts.filter((p) => matchesQuery(p, query));
  }

  const totalFiltered = filteredPosts.length;
  const totalPages =
    totalFiltered > 0 ? Math.ceil(totalFiltered / PER_PAGE) : 0;

  if (currentPage > totalPages && totalPages > 0) {
    currentPage = totalPages;
  }

  const start = (currentPage - 1) * PER_PAGE;
  const pagePosts =
    totalFiltered > 0 ? filteredPosts.slice(start, start + PER_PAGE) : [];

  /* ---------------------------------------------
   * SEO / JSON-LD
   * ------------------------------------------- */

  const pageUrl = `${SEO_BASE.siteUrl}/${locale}/blog`;

  const crumbs = await buildBreadcrumbs(locale, `/${locale}/blog`, dict);

  const jsonLd = buildAllJsonLd({
    breadcrumbs: crumbs.map((c) => ({
      name: c.label,
      url: c.href ?? pageUrl,
    })),
  });

  /* ---------------------------------------------
   * Render
   * ------------------------------------------- */

  return (
    <>
      <SeoHead />
      <StructuredData jsonLd={jsonLd} />

      <div className="max-w-7xl mx-auto px-6 lg:px-10 pt-24">
        <Breadcrumbs crumbs={crumbs} />
      </div>

      <main className="relative max-w-7xl mx-auto px-6 lg:px-10 pt-20 pb-44">
        <header className="mb-14 space-y-4">
          <h1 className="text-5xl md:text-6xl font-light text-[#00C2C2]">
            {ui.section.title}
          </h1>
          <p className="text-neutral-300 text-lg md:text-xl max-w-3xl">
            {ui.section.subtitle}
          </p>
        </header>

        {categories.length > 0 && (
          <div className="mb-12">
            <BlogCategoryFilter
              categories={categories}
              activeCategory={category}
              locale={locale}
              dict={dict.blog}
            />
          </div>
        )}

        <div className="mb-12 flex flex-wrap items-center justify-between gap-6">
          <h2 className="text-3xl md:text-4xl font-light text-white">
            {locale === "ru"
              ? "Все статьи"
              : locale === "bg"
              ? "Всички статии"
              : "All articles"}
          </h2>

          <div className="flex-1 min-w-[260px] max-w-xl">
            <BlogSearchBar locale={locale} initialQuery={query} />
          </div>
          {/* ACTION BUTTONS */}
          <div className="relative flex items-center">
            <div className="flex gap-3 flex-wrap">
              <Link
                href={`/${locale}/blog/categories`}
                className="
        px-6 py-2.5 rounded-full border border-[#00C2C2]/40
        text-[#00E2E2] bg-[#00C2C2]/10
        hover:bg-[#00C2C2]/20 hover:border-[#00E2E2]/50
        transition-all duration-300
        shadow-[0_0_12px_rgba(0,194,194,0.25)]
      "
              >
                {locale === "ru"
                  ? "Все категории →"
                  : locale === "bg"
                  ? "Всички категории →"
                  : "All categories →"}
              </Link>

              <Link
                href={`/${locale}/blog/archive`}
                className="
        px-6 py-2.5 rounded-full border border-white/20
        text-white/80 bg-white/[0.03]
        hover:text-[#00C2C2] hover:border-[#00C2C2]/40 hover:bg-white/[0.06]
        transition-all duration-300
      "
              >
                {dict.blog.archive} →
              </Link>
            </div>

            <div className="absolute top-full right-0 mt-1">
              <div className="text-white/55 text-[11px] leading-relaxed">
                {dict.blog.archiveHint}
              </div>
            </div>
          </div>
        </div>

        <BlogSection posts={pagePosts} locale={locale} query={query} />

        {totalPages > 1 && (
          <BlogPagination
            locale={locale}
            currentPage={currentPage}
            totalPages={totalPages}
            category={category}
            query={query}
          />
        )}
      </main>
    </>
  );
}
