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
import BlogSearchBar from "@/components/blog/BlogSearchBar";

import { getAllPostsPreview, getAllCategories } from "@/lib/blog/mockPosts";

import { blogUI } from "@/components/blog/blogUI";
import { SEO_BASE } from "@/seo/config";

interface PageProps {
  params: Promise<{ lang: string }>;
  searchParams?: Promise<{
    category?: string | string[];
    page?: string | string[];
    q?: string | string[];
  }>;
}

/* --------------------------------------------------------
 * Constants
 * ------------------------------------------------------ */
const PER_PAGE = 9; // 👈 вынесли наверх, чтобы использовать и в SEO, и в странице

/* --------------------------------------------------------
 * Locale resolver
 * ------------------------------------------------------ */
function resolveLocale(lang: string): Locale {
  return locales.includes(lang as Locale) ? (lang as Locale) : defaultLocale;
}

/* --------------------------------------------------------
 * Helpers (search normalization)
 * ------------------------------------------------------ */
function normalize(str: string) {
  return str
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

function matchesQuery(
  post: ReturnType<typeof getAllPostsPreview>[number],
  q: string
) {
  const query = normalize(q);

  const ru = post.localeData["ru"];
  const en = post.localeData["en"];
  const bg = post.localeData["bg"];

  const strings = [
    ru?.title,
    ru?.description,
    en?.title,
    en?.description,
    bg?.title,
    bg?.description,
  ]
    .filter(Boolean)
    .map((s) => normalize(s as string));

  return strings.some((text) => text.includes(query));
}

/* --------------------------------------------------------
 * SEO metadata
 * ------------------------------------------------------ */
export async function generateMetadata(props: PageProps) {
  const { lang } = await props.params;
  const search = props.searchParams ? await props.searchParams : undefined;

  const locale = resolveLocale(lang);
  const dict = await getDictionary(locale);

  // CATEGORY
  const rawCategory = search?.category;
  const category =
    typeof rawCategory === "string" && rawCategory.trim().length > 0
      ? rawCategory
      : null;

  // SEARCH QUERY
  const rawQ = search?.q;
  const queryParam =
    typeof rawQ === "string" ? rawQ : Array.isArray(rawQ) ? rawQ[0] : "";
  const query = queryParam.trim();

  // PAGE
  const rawPage = search?.page;
  const pageParam =
    typeof rawPage === "string"
      ? rawPage
      : Array.isArray(rawPage)
      ? rawPage[0]
      : undefined;

  let currentPage = pageParam ? parseInt(pageParam, 10) : 1;
  if (!Number.isFinite(currentPage) || currentPage < 1) currentPage = 1;

  // ----- POSTS / FILTERED COUNT (для totalPages) -----
  const allPostsSorted = getAllPostsPreview()
    .slice()
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  let filteredPosts = category
    ? allPostsSorted.filter((p) => p.category === category)
    : allPostsSorted;

  if (query) {
    filteredPosts = filteredPosts.filter((post) => matchesQuery(post, query));
  }

  const totalFiltered = filteredPosts.length;
  const totalPages =
    totalFiltered > 0 ? Math.ceil(totalFiltered / PER_PAGE) : 0;

  if (currentPage > totalPages && totalPages > 0) {
    currentPage = totalPages;
  }

  const prevPage = currentPage > 1 ? currentPage - 1 : null;
  const nextPage =
    totalPages > 0 && currentPage < totalPages ? currentPage + 1 : null;

  // HREF builder (повторяет логику BlogPagination, но даёт полный URL)
  const buildPageHref = (page: number): string => {
    const params = new URLSearchParams();

    if (page > 1) params.set("page", String(page));
    if (category) params.set("category", category);
    if (query) params.set("q", query);

    const qs = params.toString();
    return qs
      ? `${SEO_BASE.siteUrl}/${locale}/blog?${qs}`
      : `${SEO_BASE.siteUrl}/${locale}/blog`;
  };

  const prevHref = prevPage ? buildPageHref(prevPage) : undefined;
  const nextHref = nextPage ? buildPageHref(nextPage) : undefined;

  // ----- OG TAG LOGIC -----
  let ogTag: string | undefined = undefined;

  if (category) {
    ogTag = category; // категория в OG-чипе
  } else if (query) {
    ogTag = `Search: ${query}`;
  } else {
    ogTag = "Blog";
  }

  const baseMeta = generateSeo({
    lang: locale,
    path: `/${locale}/blog`,

    title: dict.blog?.title || blogUI[locale].listing.title,
    description: dict.blog?.description || blogUI[locale].listing.subtitle,

    /** OG-V8: передаём чип категории/поиска */
    ogTag,

    /** Search pages → noindex (по желанию, я включил) */
    robotsOverride: query
      ? {
          index: false,
          follow: true,
        }
      : undefined,
  });

  // добавляем rel="prev/next" поверх базового alternates
  const mergedAlternates = {
    ...(baseMeta.alternates ?? {}),
    ...(prevHref ? { prev: prevHref } : {}),
    ...(nextHref ? { next: nextHref } : {}),
  };

  return {
    ...baseMeta,
    alternates: mergedAlternates,
  };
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

  /* QUERY (SEARCH) */
  const rawQ = search?.q;
  const queryParam =
    typeof rawQ === "string" ? rawQ : Array.isArray(rawQ) ? rawQ[0] : "";
  const query = queryParam.trim();

  /* POSTS */
  const allPostsSorted = getAllPostsPreview()
    .slice()
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  const categories = getAllCategories();

  // 1) фильтр по категории
  let filteredPosts = category
    ? allPostsSorted.filter((p) => p.category === category)
    : allPostsSorted;

  // 2) фильтр по поисковому запросу
  if (query) {
    filteredPosts = filteredPosts.filter((post) => matchesQuery(post, query));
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

  const pageUrl = `${SEO_BASE.siteUrl}/${locale}/blog`;

  const isSearch = Boolean(query);

  /* AUTO-BREADCRUMBS */
  const crumbs = await buildBreadcrumbs(
  locale,
  `/${locale}/blog`,
  dict
);

  /* JSON-LD */
  const jsonLd = buildAllJsonLd({
    breadcrumbs: crumbs.map((c) => ({
      name: c.label,
      url: c.href ?? pageUrl,
    })),
    specific: {
      kind: "WebPage",
      data: {
        "@type": isSearch ? "SearchResultsPage" : "CollectionPage",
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

  /* TEXTS FOR EMPTY STATE */
  const emptyText =
    locale === "ru"
      ? {
          title: query ? "Ничего не найдено" : "Пока нет статей",
          desc: query
            ? "Попробуйте изменить ключевые слова или категорию."
            : "Мы уже работаем над контентом — скоро здесь появятся новые публикации.",
          btn: "Сбросить фильтры",
        }
      : locale === "bg"
      ? {
          title: query ? "Няма резултати" : "Все още няма статии",
          desc: query
            ? "Пробвайте с други думи или категория."
            : "Работим по ново съдържание — скоро тук ще има интересни публикации.",
          btn: "Изчисти филтрите",
        }
      : {
          title: query ? "No results found" : "No posts yet",
          desc: query
            ? "Try different keywords or category."
            : "We're working on premium content — fresh articles will appear here soon.",
          btn: "Clear filters",
        };

  return (
    <>
      {/* rel="prev/next" + остальной SEO */}
      <SeoHead />
      {/* StructuredData как было */}
      <StructuredData jsonLd={jsonLd} />

      {/* BREADCRUMBS */}
      <div className="max-w-7xl mx-auto px-6 lg:px-10 pt-10 relative z-10">
        <Breadcrumbs crumbs={crumbs} />
      </div>

      {/* MAIN CONTAINER */}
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

        {/* TITLE + SEARCH + CATEGORIES BUTTON */}
        <div
          className="
            relative mb-12
            flex items-center justify-between
            gap-6 flex-wrap
          "
        >
          {/* H2 */}
          <h2
            className="
              text-3xl sm:text-4xl md:text-5xl
              font-light tracking-tight text-white leading-none
            "
          >
            {locale === "ru"
              ? "Все статьи"
              : locale === "bg"
              ? "Всички статии"
              : "All articles"}
          </h2>

          {/* SEARCH */}
          <div className="flex-1 min-w-[260px] max-w-xl relative">
            <BlogSearchBar locale={locale} initialQuery={query} />
          </div>

          {/* BUTTON — All categories */}
          <Link
            href={`/${locale}/blog/categories`}
            className="
              px-6 py-2.5 rounded-full border border-[#00C2C2]/40 
              text-[#00E2E2] bg-[#00C2C2]/10 
              hover:bg-[#00C2C2]/20 hover:border-[#00E2E2]/50
              transition-all duration-300
              shadow-[0_0_12px_rgba(0,194,194,0.25)]
              whitespace-nowrap
            "
          >
            {locale === "ru"
              ? "Все категории →"
              : locale === "bg"
              ? "Всички категории →"
              : "All categories →"}
          </Link>
        </div>

        {/* CONTENT */}
        <div className="relative">
          {totalFiltered === 0 ? (
            <div
              className="
                mt-20 rounded-3xl 
                border border-white/10 
                bg-white/[0.02] 
                px-6 py-14 text-center
                max-w-xl mx-auto
              "
            >
              <h3 className="text-2xl text-white mb-4">{emptyText.title}</h3>
              <p className="text-neutral-400 mb-8">{emptyText.desc}</p>

              {(query || category) && (
                <Link
                  href={`/${locale}/blog`}
                  className="
                    inline-flex items-center gap-2
                    px-6 py-2.5 rounded-full
                    border border-[#00C2C2]/40 bg-[#00C2C2]/10 text-[#00E2E2]
                    hover:bg-[#00C2C2]/20 hover:border-[#00E2E2]/50
                    transition-all duration-300
                  "
                >
                  ← {emptyText.btn}
                </Link>
              )}
            </div>
          ) : (
            <>
              <BlogSection posts={pagePosts} locale={locale} query={query} />

              {/* Пагинация — теперь с query */}
              {totalPages > 1 && (
                <BlogPagination
                  locale={locale}
                  currentPage={currentPage}
                  totalPages={totalPages}
                  category={category}
                  query={query} // 👈 добавили
                />
              )}
            </>
          )}
        </div>
      </div>
    </>
  );
}
