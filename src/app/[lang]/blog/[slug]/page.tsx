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

import { addIdsToHeadings, generateToc } from "@/lib/blog/toc";
import { blogUI } from "@/components/blog/blogUI";
import { SEO_BASE } from "@/seo/config";

import Breadcrumbs from "@/components/Breadcrumbs";
import { buildBreadcrumbs } from "@/lib/breadcrumbs";

/* --------------------------------------------------------
 * Locale
 * ------------------------------------------------------ */
function resolveLocale(l: string): Locale {
  const short = l.split("-")[0] as Locale; // "ru-RU" → "ru", "bg-BG" → "bg"

  return locales.includes(short) ? short : defaultLocale;
}

/* --------------------------------------------------------
 * SEO
 * ------------------------------------------------------ */
export async function generateMetadata(props: {
  params: Promise<{ lang: string; slug: string }>;
}) {
  const { lang, slug } = await props.params;
  const resolved = resolveLocale(lang);

  const post = getBlogPostBySlug(slug);
  if (!post) return {};

  const localized = post.localeData[resolved];

  return generateSeo({
    lang: resolved,
    path: `/${resolved}/blog/${post.slug}`,

    title: localized.title,
    description: localized.description,

    /** OG-V8: передаём категорию статьи */
    ogTag: post.category,

    /** Цвет можно убрать — accentKey article определяется автоматически */
    // ogAccent: "#00C2C2",
  });
}

/* --------------------------------------------------------
 * PAGE
 * ------------------------------------------------------ */
export default async function ArticlePage(props: {
  params: Promise<{ lang: string; slug: string }>;
}) {
  const { lang, slug } = await props.params;
  const resolvedLang = resolveLocale(lang);

  const dict = await getDictionary(resolvedLang);
  const ui = blogUI[resolvedLang];

  const post = getBlogPostBySlug(slug);
  if (!post) return notFound();

  const localized = post.localeData[resolvedLang];
  const articleUrl = `${SEO_BASE.siteUrl}/${resolvedLang}/blog/${post.slug}`;

  const cover = getCover(post);

  // Prev / Next
  const allPosts = getAllPostsPreview();
  const index = allPosts.findIndex((p) => p.slug === post.slug);
  const nextPost = allPosts[index + 1] || null;
  const prevPost = allPosts[index - 1] || null;

  /* --------------------------------------------------------
   * TOC
   * ------------------------------------------------------ */
  const htmlWithIds = addIdsToHeadings(localized.contentHtml);
  const toc = generateToc(htmlWithIds);

  /* --------------------------------------------------------
   * AUTO-BREADCRUMBS
   * ------------------------------------------------------ */
  const crumbs = await buildBreadcrumbs(
    resolvedLang,
    `/${resolvedLang}/blog/${post.slug}`,
    dict
  );

  /* --------------------------------------------------------
   * JSON-LD (uses auto breadcrumbs!)
   * ------------------------------------------------------ */
  const jsonLd = buildAllJsonLd({
    breadcrumbs: crumbs.map((c) => ({
      name: c.label,
      url: c.href ?? articleUrl,
    })),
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

  /* --------------------------------------------------------
   * RENDER
   * ------------------------------------------------------ */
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

      <article className="article-container relative max-w-5xl lg:max-w-6xl mx-auto px-6 lg:px-8 py-24">
        <div
          className="pointer-events-none absolute inset-x-0 -top-10 bottom-10 
                      bg-gradient-to-b from-[#00C2C2]/8 via-transparent to-transparent 
                      blur-3xl opacity-70"
        />

        <div className="relative space-y-10">
          {/* COVER */}
          <div className="relative w-full">
            <div
              className="relative h-[280px] md:h-[340px] lg:h-[380px]
                          rounded-[32px] overflow-hidden
                          border border-white/10 bg-black/40
                          shadow-[0_30px_120px_rgba(0,0,0,0.9)]"
            >
              <img
                src={cover}
                alt={localized.title}
                className="w-full h-full object-cover object-center 
                           saturate-[1.15] contrast-[1.08]"
              />
              <div
                className="absolute inset-0 bg-gradient-to-b 
                            from-white/5 via-transparent to-black/60"
              />
              <div
                className="absolute -inset-px rounded-[34px]
                            border border-[#00C2C2]/35 opacity-70 mix-blend-screen"
              />
            </div>
          </div>

          {/* CONTENT CARD */}
          <div
            className="relative rounded-[32px] border border-white/8 
                        bg-black/70 backdrop-blur-2xl
                        px-6 md:px-10 py-10 md:py-12
                        shadow-[0_24px_80px_rgba(0,0,0,0.95)]"
          >
            <header className="mb-10">
              <Link
                href={`/${resolvedLang}/blog/category/${post.category}`}
                className="inline-block mb-6 text-[12px] uppercase tracking-wide
                           text-[#00C2C2]/90 border border-[#00C2C2]/40 rounded-full
                           px-3 py-1 bg-[#00C2C2]/10
                           hover:text-[#00E2E2] hover:border-[#00E2E2]/40
                           transition-all duration-300"
              >
                {post.category}
              </Link>

              <h1
                className="text-4xl md:text-5xl font-light tracking-tight 
                           text-white drop-shadow-xl mb-4"
              >
                {localized.title}
              </h1>

              <div className="text-neutral-400 text-sm flex flex-wrap items-center gap-3 mb-4">
                <span>
                  {new Date(post.date).toLocaleDateString(
                    resolvedLang === "ru"
                      ? "ru-RU"
                      : resolvedLang === "bg"
                      ? "bg-BG"
                      : "en-US"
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
                  className="rounded-2xl border border-[#00C2C2]/25 
                                bg-[#020707]/80 px-5 md:px-6 py-5 md:py-6
                                shadow-[0_0_40px_rgba(0,194,194,0.18)]"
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

            {/* ARTICLE CONTENT */}
            <section
              className="prose prose-lg max-w-none mb-16 text-white
                         prose-headings:text-white prose-p:text-white
                         prose-li:text-white prose-strong:text-white
                         prose-code:text-[#00E2E2]
                         prose-a:text-[#00C2C2] prose-a:hover:underline"
              dangerouslySetInnerHTML={{ __html: htmlWithIds }}
            />

            {/* TAGS */}
            <section className="flex gap-3 flex-wrap mb-4">
              {post.tags.map((tag) => (
                <Link
                  key={tag}
                  href={`/${resolvedLang}/blog/tag/${tag}`}
                  className="px-3 py-1 rounded-full border border-neutral-700/80
                             text-neutral-300 text-xs uppercase
                             hover:text-[#00C2C2] hover:border-[#00C2C2] transition"
                >
                  #{tag}
                </Link>
              ))}
            </section>
          </div>

          {/* PREV / NEXT */}
          <div className="mt-24 grid md:grid-cols-2 gap-10">
            {/* PREVIOUS */}
            {prevPost && (
              <Link
                href={`/${resolvedLang}/blog/${prevPost.slug}`}
                className="
                  group relative p-8 rounded-[32px] border border-white/10 
                  bg-white/[0.025] backdrop-blur-xl overflow-hidden
                  transition-all duration-700 ease-out
                  hover:-translate-y-[8px]
                  [transform-style:preserve-3d]
                  hover:[transform:perspective(1100px)_rotateX(6deg)_rotateY(-8deg)]
                "
              >
                {/* Shine */}
                <div
                  className="
                    absolute inset-0 pointer-events-none 
                    bg-gradient-to-tr from-white/5 via-transparent to-transparent
                    opacity-0 group-hover:opacity-30
                    transition duration-700
                    translate-y-[40%] group-hover:-translate-y-[40%]
                  "
                />

                {/* Mini hologram */}
                <div className="absolute bottom-0 inset-x-0 h-[48px] opacity-[0.35] group-hover:opacity-[0.5] transition-opacity duration-700 overflow-hidden rounded-b-[32px]">
                  <img
                    src={getCover(prevPost)}
                    alt=""
                    className="w-full h-full object-cover blur-[4px] scale-125 brightness-[1.3]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
                </div>

                {/* Border glow */}
                <div
                  className="
                    absolute -inset-px rounded-[32px]
                    border border-[#00C2C2]/35 opacity-0 
                    group-hover:opacity-100
                    transition duration-[900ms]
                  "
                />

                {/* Corner glow */}
                <div
                  className="
                    absolute top-0 left-0 w-10 h-10 rounded-br-3xl blur-2xl 
                    bg-[#00C2C2]/0 group-hover:bg-[#00C2C2]/25
                    transition duration-700
                  "
                />
                <div
                  className="
                    absolute bottom-0 right-0 w-10 h-10 rounded-tl-3xl blur-2xl 
                    bg-[#00C2C2]/0 group-hover:bg-[#00C2C2]/20
                    transition duration-700
                  "
                />

                {/* Text */}
                <span className="flex items-center gap-2 text-neutral-400 text-[11px] uppercase tracking-wider mb-2">
                  <svg
                    width="18"
                    height="18"
                    className="text-[#00C2C2] opacity-70 group-hover:opacity-100 transition"
                  >
                    <path
                      d="M11 4 L7 8 L11 12"
                      stroke="currentColor"
                      strokeWidth="2"
                      fill="none"
                      strokeLinecap="round"
                    />
                  </svg>
                  Previous
                </span>

                <h3
                  className="
                    mt-1 text-[22px] text-neutral-100 font-light leading-snug
                    transition-colors duration-700
                    group-hover:text-[#00E2E2]
                  "
                >
                  {prevPost.localeData[resolvedLang].title}
                </h3>
              </Link>
            )}

            {/* NEXT */}
            {nextPost && (
              <Link
                href={`/${resolvedLang}/blog/${nextPost.slug}`}
                className={`
                  group relative p-8 rounded-[32px] border border-white/10 
                  bg-white/[0.025] backdrop-blur-xl overflow-hidden
                  transition-all duration-700 ease-out
                  hover:-translate-y-[8px]
                  [transform-style:preserve-3d]
                  hover:[transform:perspective(1100px)_rotateX(6deg)_rotateY(8deg)]
                  ${!prevPost ? "md:col-start-2" : ""}
                `}
              >
                {/* Shine */}
                <div
                  className="
                    absolute inset-0 pointer-events-none 
                    bg-gradient-to-tl from-white/5 via-transparent to-transparent
                    opacity-0 group-hover:opacity-30
                    transition duration-700
                    translate-y-[40%] group-hover:-translate-y-[40%]
                  "
                />

                {/* Hologram strip */}
                <div className="absolute bottom-0 inset-x-0 h-[48px] opacity-[0.35] group-hover:opacity-[0.5] transition-opacity duration-700 overflow-hidden rounded-b-[32px]">
                  <img
                    src={getCover(nextPost)}
                    alt=""
                    className="w-full h-full object-cover blur-[4px] scale-125 brightness-[1.3]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
                </div>

                {/* Border glow */}
                <div
                  className="
                    absolute -inset-px rounded-[32px]
                    border border-[#00C2C2]/35 opacity-0 
                    group-hover:opacity-100
                    transition duration-[900ms]
                  "
                />

                {/* Corner glows */}
                <div
                  className="
                    absolute top-0 right-0 w-10 h-10 rounded-bl-3xl blur-2xl 
                    bg-[#00C2C2]/0 group-hover:bg-[#00C2C2]/25
                    transition duration-700
                  "
                />
                <div
                  className="
                    absolute bottom-0 left-0 w-10 h-10 rounded-tr-3xl blur-2xl 
                    bg-[#00C2C2]/0 group-hover:bg-[#00C2C2]/20
                    transition duration-700
                  "
                />

                {/* Text */}
                <div
                  className="
                    flex items-center gap-2 justify-end text-neutral-400
                    text-[11px] uppercase tracking-wider mb-2
                  "
                >
                  Next
                  <svg
                    width="18"
                    height="18"
                    className="text-[#00C2C2] opacity-70 group-hover:opacity-100 transition"
                  >
                    <path
                      d="M7 4 L11 8 L7 12"
                      stroke="currentColor"
                      strokeWidth="2"
                      fill="none"
                      strokeLinecap="round"
                    />
                  </svg>
                </div>

                <h3
                  className="
                    mt-1 text-[22px] text-neutral-100 font-light leading-snug text-right
                    transition-colors duration-700
                    group-hover:text-[#00E2E2]
                  "
                >
                  {nextPost.localeData[resolvedLang].title}
                </h3>
              </Link>
            )}
          </div>
        </div>
      </article>
    </>
  );
}
