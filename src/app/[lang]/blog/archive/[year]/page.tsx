import { notFound } from "next/navigation";

import { locales, type Locale, defaultLocale } from "@/lib/i18n";
import { getDictionary } from "@/lib/dictionary";

import BlogCard from "@/components/blog/BlogCard";
import { ArchiveYearClient } from "@/components/blog/archive/ArchiveYearClient";

import type { BlogPostPreview } from "@/types/blog";
import type { BlogPostArchiveBase } from "@/lib/blog/types";

import { SeoHead, StructuredData } from "@/seo/SeoHead";
import { generateSeo } from "@/seo/generateSeo";
import { buildAllJsonLd } from "@/seo/jsonld/all";

import Breadcrumbs from "@/components/Breadcrumbs";
import { buildBreadcrumbs } from "@/lib/breadcrumbs";
import { SEO_BASE } from "@/seo/config";

import { mapStrapiPostToPreview } from "@/lib/strapi/adapters";

/* --------------------------------------------------------
 * Locale resolver
 * ------------------------------------------------------ */
function resolveLocale(l: string): Locale {
  const short = l.split("-")[0] as Locale;
  return locales.includes(short) ? short : defaultLocale;
}

/* --------------------------------------------------------
 * Strapi fetch (RAW, без трансформаций)
 * ------------------------------------------------------ */
const RAW_STRAPI_URL = process.env.STRAPI_URL;
if (!RAW_STRAPI_URL) throw new Error("STRAPI_URL missing");

const STRAPI_API_URL = RAW_STRAPI_URL.endsWith("/api")
  ? RAW_STRAPI_URL
  : `${RAW_STRAPI_URL.replace(/\/$/, "")}/api`;

async function fetchPostsForYear(
  year: string,
  locale: Locale
): Promise<BlogPostPreview[]> {
  const res = await fetch(
    `${STRAPI_API_URL}/posts?locale=${locale}&pagination[pageSize]=1000`,
    { next: { revalidate: 300 } }
  );

  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Strapi error ${res.status}: ${text}`);
  }

  const json: { data: unknown[] } = await res.json();

const previews = json.data.map((post) =>
  mapStrapiPostToPreview(post, locale)
);

return previews.filter((p) => p.date.startsWith(year));
}

/* --------------------------------------------------------
 * SEO metadata
 * ------------------------------------------------------ */
export async function generateMetadata(props: {
  params: Promise<{ lang: string; year: string }>;
}) {
  const { lang, year } = await props.params;
  const locale = resolveLocale(lang);

  return generateSeo({
    lang: locale,
    path: `/${locale}/blog/archive/${year}`,
    title:
      locale === "ru"
        ? `Архив ${year}`
        : locale === "bg"
        ? `Архив ${year}`
        : `Archive ${year}`,
    description:
      locale === "ru"
        ? `Все статьи Corebit Systems, опубликованные в ${year} году.`
        : locale === "bg"
        ? `Всички статии на Corebit Systems, публикувани през ${year}.`
        : `All Corebit Systems articles published in ${year}.`,
    ogTag: "archive-year",
    ogAccent: "archiveYear",
  });
}

/* --------------------------------------------------------
 * PAGE
 * ------------------------------------------------------ */
export default async function ArchiveYearPage(props: {
  params: Promise<{ lang: string; year: string }>;
}) {
  const { lang, year } = await props.params;
  const locale = resolveLocale(lang);
  const dict = await getDictionary(locale);

  const postsForYear = await fetchPostsForYear(year, locale);
  if (postsForYear.length === 0) return notFound();

  /* group by month */
  const groupedPosts = new Map<number, BlogPostPreview[]>();
  for (let i = 1; i <= 12; i++) groupedPosts.set(i, []);

  for (const post of postsForYear) {
    const m = new Date(post.date).getMonth() + 1;
    groupedPosts.get(m)!.push(post);
  }

  const groupedForNav = groupedPosts as unknown as Map<
    number,
    BlogPostArchiveBase[]
  >;

  const monthNamesFull = {
    ru: [
      "Январь","Февраль","Март","Апрель","Май","Июнь",
      "Июль","Август","Сентябрь","Октябрь","Ноябрь","Декабрь",
    ],
    bg: [
      "Януари","Февруари","Март","Април","Май","Юни",
      "Юли","Август","Септември","Октомври","Ноември","Декември",
    ],
    en: [
      "January","February","March","April","May","June",
      "July","August","September","October","November","December",
    ],
  }[locale];

  const monthNamesShort = {
    ru: ["Янв","Фев","Мар","Апр","Май","Июн","Июл","Авг","Сен","Окт","Ноя","Дек"],
    bg: ["Ян","Фев","Мар","Апр","Май","Юни","Юли","Авг","Сеп","Окт","Ное","Дек"],
    en: ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],
  }[locale];

  const pagePath = `/${locale}/blog/archive/${year}`;
  const crumbs = await buildBreadcrumbs(locale, pagePath, dict);

  const jsonLd = buildAllJsonLd({
    breadcrumbs: crumbs.map((c) => ({
      name: c.label,
      url: c.href
        ? `${SEO_BASE.siteUrl}${c.href}`
        : `${SEO_BASE.siteUrl}${pagePath}`,
    })),
    specific: {
      kind: "WebPage",
      data: {
        "@type": "CollectionPage",
        name: `${year} Archive`,
        description:
          locale === "ru"
            ? `Статьи Corebit Systems за ${year} год.`
            : locale === "bg"
            ? `Статиите на Corebit Systems от ${year}.`
            : `Corebit Systems blog archive for ${year}.`,
        url: `${SEO_BASE.siteUrl}${pagePath}`,
        inLanguage: locale,
        dateModified: new Date().toISOString(),
      },
    },
  });

  return (
    <>
      <SeoHead />
      <StructuredData jsonLd={jsonLd} />

      <div className="max-w-7xl mx-auto px-6 lg:px-10 pt-24">
        <Breadcrumbs crumbs={crumbs} />
      </div>

      <main className="max-w-5xl lg:max-w-6xl mx-auto px-6 lg:px-8 py-16 relative">
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#00C2C2]/10 via-transparent to-transparent blur-3xl opacity-60" />

        <h1 className="relative text-4xl md:text-5xl font-light tracking-tight text-white mb-10">
          {dict.blog.archive} — {year}
        </h1>

        <ArchiveYearClient
          locale={locale}
          year={year}
          grouped={groupedForNav}
          monthNamesFull={monthNamesFull}
          monthNamesShort={monthNamesShort}
        />

        <div className="space-y-20">
          {Array.from(groupedPosts.entries())
            .filter(([, posts]) => posts.length > 0)
            .map(([m, posts]) => (
              <section key={m} data-month={m}>
                <h2 className="text-2xl md:text-3xl font-light text-white mb-6">
                  {monthNamesFull[m - 1]} {year}
                </h2>

                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10">
                  {posts.map((post, i) => (
                    <BlogCard
                      key={post.slug}
                      post={post}
                      locale={locale}
                      index={i}
                    />
                  ))}
                </div>
              </section>
            ))}
        </div>
      </main>
    </>
  );
}
