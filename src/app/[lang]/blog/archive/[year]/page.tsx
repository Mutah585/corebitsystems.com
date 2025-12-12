// src/app/[lang]/blog/archive/[year]/page.tsx

import Link from "next/link";
import { notFound } from "next/navigation";

import { locales, type Locale, defaultLocale } from "@/lib/i18n";
import { getDictionary } from "@/lib/dictionary";

import { getAllPostsPreview } from "@/lib/blog/mockPosts";
import BlogCard from "@/components/blog/BlogCard";

import { SeoHead, StructuredData } from "@/seo/SeoHead";
import { generateSeo } from "@/seo/generateSeo";
import { buildAllJsonLd } from "@/seo/jsonld/all";

import Breadcrumbs from "@/components/Breadcrumbs";
import { buildBreadcrumbs } from "@/lib/breadcrumbs";
import { SEO_BASE } from "@/seo/config";

/* -------------------------------------------------------------
 * Locale resolver
 * ------------------------------------------------------------- */
function resolveLocale(l: string): Locale {
  const short = l.split("-")[0] as Locale;
  return locales.includes(short) ? short : defaultLocale;
}

/* -------------------------------------------------------------
 * Month names
 * ------------------------------------------------------------- */
const monthNamesFull: Record<string, string[]> = {
  ru: [
    "Январь",
    "Февраль",
    "Март",
    "Апрель",
    "Май",
    "Июнь",
    "Июль",
    "Август",
    "Сентябрь",
    "Октябрь",
    "Ноябрь",
    "Декабрь",
  ],
  bg: [
    "Януари",
    "Февруари",
    "Март",
    "Април",
    "Май",
    "Юни",
    "Юли",
    "Август",
    "Септември",
    "Октомври",
    "Ноември",
    "Декември",
  ],
  en: [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ],
};

const monthNamesShort: Record<string, string[]> = {
  ru: [
    "Янв",
    "Фев",
    "Мар",
    "Апр",
    "Май",
    "Июн",
    "Июл",
    "Авг",
    "Сен",
    "Окт",
    "Ноя",
    "Дек",
  ],
  bg: [
    "Ян",
    "Фев",
    "Мар",
    "Апр",
    "Май",
    "Юни",
    "Юли",
    "Авг",
    "Сеп",
    "Окт",
    "Ное",
    "Дек",
  ],
  en: [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ],
};

/* -------------------------------------------------------------
 * SEO metadata
 * ------------------------------------------------------------- */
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

    // 🔥 Новый OG движок для года
    ogTag: "archive-year",

    // Не даём blog-accent, архив теперь отдельный визуальный стиль
    ogAccent: "archiveYear",
  });
}

/* -------------------------------------------------------------
 * PAGE
 * ------------------------------------------------------------- */
export default async function ArchiveYearPage(props: {
  params: Promise<{ lang: string; year: string }>;
}) {
  const { lang, year } = await props.params;
  const locale = resolveLocale(lang);
  const dict = await getDictionary(locale);

  const allPosts = getAllPostsPreview();
  const postsForYear = allPosts.filter((p) => p.date.startsWith(String(year)));

  if (postsForYear.length === 0) return notFound();

  // group by month
  const grouped = new Map<number, typeof postsForYear>();
  for (let i = 1; i <= 12; i++) grouped.set(i, []);

  for (const post of postsForYear) {
    const m = new Date(post.date).getMonth() + 1;
    grouped.get(m)!.push(post);
  }

  /* ---------------- Breadcrumbs ---------------- */
  const pagePath = `/${locale}/blog/archive/${year}`;
  const crumbs = await buildBreadcrumbs(locale, pagePath, dict);

  /* ---------------- JSON-LD ---------------- */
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
        name: `${year} Archive`,

        // 🔥 FIXED: required field
        description:
          locale === "ru"
            ? `Статьи блога Corebit Systems, опубликованные в ${year} году.`
            : locale === "bg"
            ? `Статиите на Corebit Systems, публикувани през ${year}.`
            : `Corebit Systems blog articles published in ${year}.`,

        url: pageUrl,
        inLanguage: locale,
        dateModified: new Date().toISOString(),

        hasPart: Array.from(grouped.entries())
          .filter(([, posts]) => posts.length > 0)
          .map(([m]) => ({
            "@type": "WebPage",
            name: `${monthNamesFull[locale][m - 1]} ${year}`,
            url: `${SEO_BASE.siteUrl}/${locale}/blog/archive/${year}/${String(
              m
            ).padStart(2, "0")}`,
          })),
      },
    },
  });

  const fullNames = monthNamesFull[locale];
  const shortNames = monthNamesShort[locale];

  return (
    <>
      <SeoHead />
      <StructuredData jsonLd={jsonLd} />

      {/* Breadcrumbs */}
      <div className="max-w-5xl lg:max-w-6xl mx-auto px-6 lg:px-8 pt-10">
        <Breadcrumbs crumbs={crumbs} />
      </div>

      <main className="max-w-5xl lg:max-w-6xl mx-auto px-6 lg:px-8 py-16 relative">
        {/* Background Glow */}
        <div
          className="
          pointer-events-none absolute inset-0
          bg-gradient-to-b from-[#00C2C2]/10 via-transparent to-transparent
          blur-3xl opacity-60
        "
        />

        {/* HEADER */}
        <h1 className="relative text-4xl md:text-5xl font-light tracking-tight text-white mb-10">
          {dict.blog.archive} — {year}
        </h1>

        {/* ---------------- MONTH NAV BAR ---------------- */}
        <div className="flex flex-wrap gap-4 mb-12">
          {shortNames.map((label, i) => {
            const month = i + 1;
            const count = grouped.get(month)?.length ?? 0;

            return (
              <Link
                key={month}
                href={`/${locale}/blog/archive/${year}/${String(month).padStart(
                  2,
                  "0"
                )}`}
                className="
                  text-neutral-400 hover:text-[#00C2C2] 
                  transition font-light tracking-wide
                  text-sm relative
                "
              >
                {label}
                {count > 0 && (
                  <span className="ml-1 text-[#00C2C2]/70 text-xs">
                    ({count})
                  </span>
                )}
              </Link>
            );
          })}
        </div>

        {/* ---------------- MONTH GRID ---------------- */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {fullNames.map((name, i) => {
            const month = i + 1;
            const count = grouped.get(month)?.length ?? 0;

            return (
              <Link
                key={month}
                href={`/${locale}/blog/archive/${year}/${String(month).padStart(
                  2,
                  "0"
                )}`}
                className="
                  group relative p-7 rounded-[28px]
                  border border-white/10 
                  bg-white/[0.02] backdrop-blur-xl
                  overflow-hidden transition-all duration-700
                  hover:-translate-y-[6px]
                  [transform-style:preserve-3d]
                  hover:[transform:perspective(1100px)_rotateX(4deg)_rotateY(4deg)]
                "
              >
                {/* Shine */}
                <div
                  className="
                  absolute inset-0 bg-gradient-to-br 
                  from-white/5 via-transparent to-transparent
                  opacity-0 group-hover:opacity-30 transition duration-700
                "
                />

                {/* Glow Border */}
                <div
                  className="
                  absolute -inset-px rounded-[28px]
                  border border-[#00C2C2]/40 opacity-0 
                  group-hover:opacity-100 transition duration-700
                "
                />

                {/* CONTENT */}
                <div className="relative space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-[20px] text-white font-light">
                      {name}
                    </span>
                    <span className="text-neutral-400 text-sm">
                      {count} {locale === "ru" ? "статей" : "articles"}
                    </span>
                  </div>

                  <div className="w-full h-px bg-gradient-to-r from-white/10 to-transparent" />

                  <span
                    className="
                    inline-block text-[#00C2C2] text-sm opacity-70
                    group-hover:opacity-100 transition
                  "
                  >
                    → Открыть
                  </span>
                </div>
              </Link>
            );
          })}
        </div>

        {/* ---------------- GROUPED ARTICLES ---------------- */}
        <div className="space-y-20">
          {Array.from(grouped.entries())
            .filter(([, posts]) => posts.length > 0)
            .map(([m, posts]) => (
              <section key={m}>
                <h2 className="text-2xl md:text-3xl font-light text-white mb-6">
                  {fullNames[m - 1]} {year}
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
