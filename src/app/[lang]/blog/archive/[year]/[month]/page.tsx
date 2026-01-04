import Link from "next/link";
import { notFound } from "next/navigation";

import { locales, type Locale, defaultLocale } from "@/lib/i18n";
import { getDictionary } from "@/lib/dictionary";

import BlogCard from "@/components/blog/BlogCard";

import type { BlogPostPreview } from "@/types/blog";

import { SeoHead, StructuredData } from "@/seo/SeoHead";
import { generateSeo } from "@/seo/generateSeo";
import { buildAllJsonLd } from "@/seo/jsonld/all";

import Breadcrumbs from "@/components/Breadcrumbs";
import { buildBreadcrumbs } from "@/lib/breadcrumbs";
import { SEO_BASE } from "@/seo/config";

import { mapStrapiPostToPreview } from "@/lib/strapi/adapters";

/* -------------------------------------------------------------
 * Locale resolver
 * ------------------------------------------------------------- */
function resolveLocale(l: string): Locale {
  const short = l.split("-")[0] as Locale;
  return locales.includes(short) ? short : defaultLocale;
}

/* -------------------------------------------------------------
 * Month labels
 * ------------------------------------------------------------- */
const monthNamesFull: Record<Locale, string[]> = {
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
};

const monthNamesShort: Record<Locale, string[]> = {
  ru: ["Янв","Фев","Мар","Апр","Май","Июн","Июл","Авг","Сен","Окт","Ноя","Дек"],
  bg: ["Ян","Фев","Мар","Апр","Май","Юни","Юли","Авг","Сеп","Окт","Ное","Дек"],
  en: ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],
};

/* -------------------------------------------------------------
 * Strapi fetch
 * ------------------------------------------------------------- */
const RAW_STRAPI_URL = process.env.STRAPI_URL;
if (!RAW_STRAPI_URL) throw new Error("STRAPI_URL missing");

const STRAPI_API_URL = RAW_STRAPI_URL.endsWith("/api")
  ? RAW_STRAPI_URL
  : `${RAW_STRAPI_URL.replace(/\/$/, "")}/api`;

async function fetchPostsForMonth(
  year: string,
  month: number,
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

  return previews.filter((p) => {
    const d = new Date(p.date);
    return (
      d.getFullYear() === Number(year) &&
      d.getMonth() + 1 === month
    );
  });
}

/* -------------------------------------------------------------
 * SEO
 * ------------------------------------------------------------- */
export async function generateMetadata(props: {
  params: Promise<{ lang: string; year: string; month: string }>;
}) {
  const { lang, year, month } = await props.params;
  const locale = resolveLocale(lang);

  const monthNum = Number(month);
  if (monthNum < 1 || monthNum > 12) return {};

  const monthLabel = monthNamesFull[locale][monthNum - 1];

  return generateSeo({
    lang: locale,
    path: `/${locale}/blog/archive/${year}/${month}`,
    title:
      locale === "ru"
        ? `Архив: ${monthLabel} ${year}`
        : locale === "bg"
        ? `Архив: ${monthLabel} ${year}`
        : `Archive: ${monthLabel} ${year}`,
    description:
      locale === "ru"
        ? `Статьи блога Corebit Systems за ${monthLabel.toLowerCase()} ${year}.`
        : locale === "bg"
        ? `Статиите на Corebit Systems от ${monthLabel.toLowerCase()} ${year}.`
        : `Articles from ${monthLabel} ${year} on the Corebit Systems blog.`,
    ogTag: "archive-month",
    ogAccent: "archiveMonth",
  });
}

/* -------------------------------------------------------------
 * PAGE
 * ------------------------------------------------------------- */
export default async function ArchiveMonthPage(props: {
  params: Promise<{ lang: string; year: string; month: string }>;
}) {
  const { lang, year, month } = await props.params;
  const locale = resolveLocale(lang);
  const dict = await getDictionary(locale);

  const monthNum = Number(month);
  if (monthNum < 1 || monthNum > 12) return notFound();

  const posts = await fetchPostsForMonth(year, monthNum, locale);
  if (posts.length === 0) {
    const monthLabel = monthNamesFull[locale][monthNum - 1];

    return (
      <>
        <SeoHead />
        <div className="max-w-4xl mx-auto px-6 pt-24 pb-32 text-center">
          <h1 className="text-4xl font-light text-white mb-6">
            {locale === "ru"
              ? "Нет статей за этот месяц"
              : locale === "bg"
              ? "Няма статии за този месец"
              : "No articles for this month"}
          </h1>

          <p className="text-neutral-400 mb-10 text-lg">
            {monthLabel} {year}
          </p>

          <Link
            href={`/${locale}/blog/archive/${year}`}
            className="text-[#00C2C2] hover:text-[#00E2E2] transition text-lg"
          >
            ← {dict.blog.archiveByYear}
          </Link>
        </div>
      </>
    );
  }

  const monthLabel = monthNamesFull[locale][monthNum - 1];
  const shortNames = monthNamesShort[locale];

  const pagePath = `/${locale}/blog/archive/${year}/${month}`;
  const crumbs = await buildBreadcrumbs(locale, pagePath, dict);

  const pageUrl = `${SEO_BASE.siteUrl}${pagePath}`;
  const jsonLd = buildAllJsonLd({
    breadcrumbs: crumbs.map((c) => ({
      name: c.label,
      url: c.href ? `${SEO_BASE.siteUrl}${c.href}` : pageUrl,
    })),
    specific: {
      kind: "WebPage",
      data: {
        "@type": "CollectionPage",
        name: `${monthLabel} ${year}`,
        description:
          locale === "ru"
            ? `Статьи блога Corebit Systems, опубликованные в ${monthLabel} ${year}.`
            : locale === "bg"
            ? `Статиите на Corebit Systems, публикувани през ${monthLabel} ${year}.`
            : `Corebit Systems blog articles published in ${monthLabel} ${year}.`,
        url: pageUrl,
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

      <main className="max-w-5xl lg:max-w-6xl mx-auto px-6 lg:px-8 py-20 relative">
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#00C2C2]/10 via-transparent to-transparent blur-3xl opacity-60" />

        <div className="relative text-center mb-14">
          <h1 className="text-4xl md:text-5xl font-light text-white mb-3">
            {monthLabel} {year}
          </h1>
          <p className="text-neutral-400 text-lg">
            {posts.length} {dict.blog.articlesLower}
          </p>
        </div>

        <div className="flex flex-wrap gap-4 justify-center mb-16">
          {shortNames.map((label, i) => {
            const m = i + 1;
            const isActive = m === monthNum;

            return (
              <Link
                key={m}
                href={`/${locale}/blog/archive/${year}/${String(m).padStart(2, "0")}`}
                className={`
                  px-4 py-2 rounded-full text-sm font-light tracking-wide
                  transition-all
                  ${
                    isActive
                      ? "text-[#00C2C2] border border-[#00C2C2]/40 bg-white/[0.03]"
                      : "text-neutral-400 hover:text-white border border-white/10 hover:border-[#00C2C2]/40 hover:bg-white/[0.03]"
                  }
                  backdrop-blur-md
                `}
              >
                {label}
              </Link>
            );
          })}
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10 relative z-[2]">
          {posts.map((post, i) => (
            <BlogCard key={post.slug} post={post} locale={locale} index={i} />
          ))}
        </div>

        <div className="text-center mt-16">
          <Link
            href={`/${locale}/blog/archive/${year}`}
            className="text-[#00C2C2] hover:text-[#00E2E2] transition text-lg"
          >
            ← {year}
          </Link>
        </div>
      </main>
    </>
  );
}
