// src/app/[lang]/blog/[slug]/page.tsx
import Link from "next/link";
import { notFound } from "next/navigation";

import { getDictionary } from "@/lib/dictionary";
import { locales, type Locale, defaultLocale } from "@/lib/i18n";

import { SeoHead, StructuredData } from "@/seo/SeoHead";
import { generateSeo } from "@/seo/generateSeo";
import { buildAllJsonLd } from "@/seo/jsonld/all";

import {
  getBlogPostBySlug,
  getAllPostsPreview,
  getCover,
} from "@/lib/blog/mockPosts";

import TocSidebar from "@/components/blog/TocSidebar";
import ReadingProgress from "@/components/blog/ReadingProgress";
import ShareWidget from "@/components/blog/ShareWidget";
import CodeHighlightClient from "@/components/blog/CodeHighlightClient";
import { generateToc } from "@/lib/blog/toc";

import { blogUI } from "@/components/blog/blogUI";
import { SEO_BASE } from "@/seo/config";

import Breadcrumbs from "@/components/Breadcrumbs";
import { buildBreadcrumbs } from "@/seo/breadcrumbs";

/* --------------------------------------------------------
 * Locale
 * ------------------------------------------------------ */
function resolveLocale(l: string): Locale {
  return locales.includes(l as Locale) ? (l as Locale) : defaultLocale;
}

/* --------------------------------------------------------
 * SEO
 * ------------------------------------------------------ */
export async function generateMetadata({
  params,
}: {
  params: { lang: string; slug: string };
}) {
  const lang = resolveLocale(params.lang);
  const post = getBlogPostBySlug(params.slug);

  if (!post) return {};

  const localized = post.localeData[lang];

  return generateSeo({
    lang,
    path: `/${lang}/blog/${post.slug}`,
    title: localized.title,
    description: localized.description,
    ogAccent: "#00C2C2",
  });
}

/* --------------------------------------------------------
 * PAGE
 * ------------------------------------------------------ */
export default async function ArticlePage({
  params,
}: {
  params: { lang: string; slug: string };
}) {
  const lang = resolveLocale(params.lang);
  const dict = await getDictionary(lang);
  const ui = blogUI[lang];

  const post = getBlogPostBySlug(params.slug);
  if (!post) return notFound();

  const localized = post.localeData[lang];
  const articleUrl = `${SEO_BASE.siteUrl}/${lang}/blog/${post.slug}`;

  // COVER (единая логика manual / image / og / fallback)
  const cover = getCover(post);

  // Prev / Next
  const allPosts = getAllPostsPreview();
  const index = allPosts.findIndex((p) => p.slug === post.slug);
  const nextPost = allPosts[index + 1] || null;
  const prevPost = allPosts[index - 1] || null;

  // H2/H3 with ids
  const htmlWithIds = localized.contentHtml.replace(
    /<(h2|h3)>(.*?)<\/\1>/g,
    (_, tag, text) => {
      const id = text
        .toLowerCase()
        .replace(/\s+/g, "-")
        .replace(/[^\w-]/g, "");
      return `<${tag} id="${id}">${text}</${tag}>`;
    }
  );

  const toc = generateToc(localized.contentHtml);

  const jsonLd = buildAllJsonLd({
    breadcrumbs: [
      { name: dict.nav.home, url: `/${lang}` },
      { name: dict.blog.title, url: `/${lang}/blog` },
      { name: localized.title, url: `/${lang}/blog/${post.slug}` },
    ],
    specific: {
      kind: "article",
      data: {
        headline: localized.title,
        description: localized.description,
        image: [cover],
        datePublished: post.date,
        dateModified: post.date,
        author: { name: "Corebit Systems" },
        url: articleUrl,
      },
    },
  });

  // авто-крошки по пути /{lang}/blog/{slug}
  const autoCrumbs = buildBreadcrumbs(lang, `/${lang}/blog/${post.slug}`, dict);
  const crumbs = [
    { label: dict.nav.home, href: `/${lang}` },
    ...autoCrumbs,
  ];

  return (
    <>
      <SeoHead />
      <StructuredData jsonLd={jsonLd} />
      <ReadingProgress />
      <CodeHighlightClient />
      <TocSidebar toc={toc} />

      {/* BREADCRUMBS */}
      <div className="max-w-5xl lg:max-w-6xl mx-auto px-6 lg:px-8 pt-10">
        <Breadcrumbs crumbs={crumbs} />
      </div>

      {/* MAIN ARTICLE WRAPPER — шире + лёгкий фон */}
      <article className="relative max-w-5xl lg:max-w-6xl mx-auto px-6 lg:px-8 py-24">
        {/* мягкое свечение позади блока */}
        <div
          className="pointer-events-none absolute inset-x-0 -top-10 bottom-10 
                     bg-gradient-to-b from-[#00C2C2]/8 via-transparent to-transparent 
                     blur-3xl opacity-70"
          aria-hidden="true"
        />

        <div className="relative space-y-10">
          {/* COVER */}
          <div className="relative w-full">
            <div
              className="
                relative h-[280px] md:h-[340px] lg:h-[380px]
                rounded-[32px] overflow-hidden
                border border-white/10 bg-black/40
                shadow-[0_30px_120px_rgba(0,0,0,0.9)]
              "
            >
              <img
                src={cover}
                alt={localized.title}
                className="
                  w-full h-full object-cover object-center
                  saturate-[1.15] contrast-[1.08]
                "
              />

              {/* верхний легкий градиент + нижнее затемнение */}
              <div
                className="
                  pointer-events-none absolute inset-0
                  bg-gradient-to-b from-white/5 via-transparent to-black/60
                "
              />

              {/* тонкий неоновый фрейм */}
              <div
                className="
                  pointer-events-none absolute -inset-px rounded-[34px]
                  border border-[#00C2C2]/35
                  opacity-70 mix-blend-screen
                "
              />
            </div>
          </div>

          {/* CARD С КОНТЕНТОМ */}
          <div
            className="
              relative rounded-[32px]
              border border-white/8 bg-black/70
              backdrop-blur-2xl
              px-6 md:px-10 py-10 md:py-12
              shadow-[0_24px_80px_rgba(0,0,0,0.95)]
            "
          >
            {/* TITLE + META */}
            <header className="mb-10">
              {/* CATEGORY */}
              <Link
                href={`/${lang}/blog/category/${post.category}`}
                className="
                  inline-block mb-6
                  text-[12px] uppercase tracking-wide
                  text-[#00C2C2]/90
                  border border-[#00C2C2]/40 rounded-full
                  px-3 py-1
                  bg-[#00C2C2]/10
                  hover:text-[#00E2E2]
                  hover:border-[#00E2E2]/40
                  transition-all duration-300
                "
              >
                {post.category}
              </Link>
              <h1 className="text-4xl md:text-5xl font-light tracking-tight text-white drop-shadow-xl mb-4">
                {localized.title}
              </h1>

              <div className="text-neutral-400 text-sm flex flex-wrap items-center gap-3 mb-4">
                <span>
                  {new Date(post.date).toLocaleDateString(
                    lang === "ru" ? "ru-RU" : lang === "bg" ? "bg-BG" : "en-US"
                  )}
                </span>
                <span className="opacity-50">•</span>
                <span>
                  {post.readingTimeMinutes} {ui.article.minutes}
                </span>
              </div>

              <ShareWidget url={articleUrl} title={localized.title} />
            </header>

            {/* SUMMARY */}
            {localized.seoSummary && (
              <section className="mb-12">
                <div
                  className="
                    rounded-2xl border border-[#00C2C2]/25 
                    bg-[#020707]/80 px-5 md:px-6 py-5 md:py-6
                    shadow-[0_0_40px_rgba(0,194,194,0.18)]
                  "
                >
                  <h3 className="text-[#00C2C2] text-lg md:text-xl mb-3">
                    Summary
                  </h3>
                  <p className="text-neutral-100 text-sm md:text-base">
                    {localized.seoSummary}
                  </p>
                </div>
              </section>
            )}

            {/* CONTENT — белый текст, комфортная ширина */}
            <section
              className="
                prose prose-lg max-w-none mb-16
                text-white
                prose-headings:text-white
                prose-p:text-white
                prose-li:text-white
                prose-strong:text-white
                prose-code:text-[#00E2E2]
                prose-a:text-[#00C2C2] prose-a:no-underline prose-a:hover:underline
              "
              dangerouslySetInnerHTML={{ __html: htmlWithIds }}
            />

            {/* TAGS */}
            <section className="flex gap-3 flex-wrap mb-4">
              {post.tags.map((tag) => (
                <Link
                  key={tag}
                  href={`/${lang}/blog/tag/${tag}`}
                  className="
                    px-3 py-1 rounded-full border border-neutral-700/80
                    text-neutral-300 text-xs uppercase tracking-wide
                    hover:text-[#00C2C2] hover:border-[#00C2C2]
                    transition-colors duration-200
                  "
                >
                  #{tag}
                </Link>
              ))}
            </section>
          </div>

          {/* PREV / NEXT */}
          <div className="mt-6 grid md:grid-cols-2 gap-10">
            {prevPost && (
              <Link
                href={`/${lang}/blog/${prevPost.slug}`}
                className="
                  group p-5 md:p-6 rounded-2xl 
                  bg-white/[0.03] border border-white/10
                  hover:border-[#00C2C2]/70 hover:bg-white/[0.05]
                  transition-colors duration-300
                "
              >
                <span className="text-neutral-500 text-xs uppercase tracking-wide">
                  Previous
                </span>
                <h3 className="text-base md:text-lg mt-2 text-neutral-100 group-hover:text-[#00C2C2]">
                  {prevPost.localeData[lang].title}
                </h3>
              </Link>
            )}

            {nextPost && (
              <Link
                href={`/${lang}/blog/${nextPost.slug}`}
                className="
                  group p-5 md:p-6 rounded-2xl 
                  bg-white/[0.03] border border-white/10
                  hover:border-[#00C2C2]/70 hover:bg-white/[0.05]
                  transition-colors duration-300
                "
              >
                <span className="text-neutral-500 text-xs uppercase tracking-wide">
                  Next
                </span>
                <h3 className="text-base md:text-lg mt-2 text-neutral-100 group-hover:text-[#00C2C2]">
                  {nextPost.localeData[lang].title}
                </h3>
              </Link>
            )}
          </div>
        </div>
      </article>
    </>
  );
}
