// src/app/[lang]/blog/page.tsx
import Link from "next/link";
import { notFound } from "next/navigation";

import { getDictionary } from "@/lib/dictionary";
import { locales, type Locale, defaultLocale } from "@/lib/i18n";

import { generateSeo } from "@/seo/generateSeo";
import { buildAllJsonLd } from "@/seo/jsonld/all";
import { SeoHead } from "@/seo/SeoHead";

import Breadcrumbs from "@/components/Breadcrumbs";
import { buildBreadcrumbs } from "@/lib/breadcrumbs";

import BlogSection from "@/components/blog/BlogSection";
import BlogCategoryFilter from "@/components/blog/BlogCategoryFilter";
import BlogSearchBar from "@/components/blog/BlogSearchBar";
import BlogPagination from "@/components/blog/BlogPagination";

import { blogUI } from "@/components/blog/blogUI";
import { SEO_BASE } from "@/seo/config";

import {
  fetchPosts,
  fetchPostsByCategory,
  fetchPostsBySearch,
} from "@/lib/strapi/posts";

import type { BlogPostPreview } from "@/types/blog";
import type { BlogCategory } from "@/types/blog-taxonomy";
import type { JSONLD } from "@/seo/jsonld/types";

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
 * SEO metadata
 * ------------------------------------------------------ */

export async function generateMetadata(props: PageProps) {
  const { lang } = await props.params;
  const search = props.searchParams ? await props.searchParams : undefined;

  const locale = resolveLocale(lang);

  const rawPage = search?.page;
  const page =
    typeof rawPage === "string" && Number(rawPage) > 1 ? Number(rawPage) : null;

  const rawQ = search?.q;
  const query = typeof rawQ === "string" ? rawQ.trim() : "";

  return generateSeo({
    lang: locale,
    path: page ? `/${locale}/blog?page=${page}` : `/${locale}/blog`,
    title: blogUI[locale].listing.title,
    description: blogUI[locale].listing.subtitle,
    ogTag: locale === "ru" ? "Блог" : locale === "bg" ? "Блог" : "Blog",
    robotsOverride: query ? { index: false, follow: true } : undefined,
  });
}

/* --------------------------------------------------------
 * PAGE — Blog Index (SSR Pagination)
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
   * Fetch posts
   * ------------------------------------------- */

  let posts: BlogPostPreview[] = [];
  let pagination = {
    page: currentPage,
    pageSize: PER_PAGE,
    pageCount: 1,
    total: 0,
  };

  if (query && category) {
    const res = await fetchPostsBySearch(query, locale, currentPage, PER_PAGE);
    posts = res.posts.filter(
      (p: BlogPostPreview) => p.category?.slug === category
    );
    pagination = res.pagination;
  } else if (query) {
    const res = await fetchPostsBySearch(query, locale, currentPage, PER_PAGE);
    posts = res.posts;
    pagination = res.pagination;
  } else if (category) {
    const res = await fetchPostsByCategory(
      category,
      locale,
      currentPage,
      PER_PAGE
    );
    posts = res.posts;
    pagination = res.pagination;
  } else {
    const res = await fetchPosts({
      locale,
      page: currentPage,
      pageSize: PER_PAGE,
    });
    posts = res.posts;
    pagination = res.pagination;
  }

  if (pagination.pageCount > 0 && currentPage > pagination.pageCount) {
    notFound();
  }

  /* ---------------------------------------------
   * Categories
   * ------------------------------------------- */

  const categories: BlogCategory[] = Array.from(
    new Map(
      posts
        .map((p) => p.category)
        .filter((c): c is BlogCategory => Boolean(c))
        .map((c) => [c.slug, c])
    ).values()
  ).sort((a, b) => a.name.localeCompare(b.name));

  /* ---------------------------------------------
   * JSON-LD
   * ------------------------------------------- */

  const pagePath =
    currentPage > 1 ? `/${locale}/blog?page=${currentPage}` : `/${locale}/blog`;

  const crumbs = await buildBreadcrumbs(locale, `/${locale}/blog`, dict);

  const breadcrumbSchemas = buildAllJsonLd({
    breadcrumbs: crumbs.map((c) => ({
      name: c.label,
      url: c.href
        ? `${SEO_BASE.siteUrl}${c.href}`
        : `${SEO_BASE.siteUrl}${pagePath}`,
    })),
  });

  const itemListSchema: JSONLD = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: posts.map((post, i) => ({
      "@type": "ListItem",
      position: i + 1,
      url: `${SEO_BASE.siteUrl}/${locale}/blog/${post.slug}`,
      name: post.title || post.slug,
    })),
  };

  const jsonLd: JSONLD[] = [...breadcrumbSchemas, itemListSchema];

  /* ---------------------------------------------
   * Render
   * ------------------------------------------- */

  return (
    <>
      <SeoHead jsonLd={jsonLd} />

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

          <div className="relative flex items-center">
            <div className="flex gap-3 flex-wrap">
              <Link
                href={`/${locale}/blog/categories`}
                className="px-6 py-2.5 rounded-full border border-[#00C2C2]/40
                text-[#00E2E2] bg-[#00C2C2]/10 hover:bg-[#00C2C2]/20 transition"
              >
                {locale === "ru"
                  ? "Все категории →"
                  : locale === "bg"
                  ? "Всички категории →"
                  : "All categories →"}
              </Link>

              <Link
                href={`/${locale}/blog/archive`}
                className="px-6 py-2.5 rounded-full border border-white/20
                text-white/80 bg-white/[0.03] hover:text-[#00C2C2] transition"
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

        <BlogSection posts={posts} locale={locale} query={query} />

        {pagination.pageCount > 1 && (
          <BlogPagination
            locale={locale}
            currentPage={currentPage}
            totalPages={pagination.pageCount}
            category={category}
            query={query}
          />
        )}
      </main>
    </>
  );
}
