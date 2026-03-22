// src/app/[lang]/blog/[slug]/page.tsx
import Link from "next/link";
import Image from "next/image";
import { notFound, redirect } from "next/navigation";

import { getDictionary } from "@/lib/dictionary";
import { locales, type Locale, defaultLocale } from "@/lib/i18n";

import { SeoHead } from "@/seo/SeoHead";
import { generateSeo } from "@/seo/generateSeo";
import { buildAllJsonLd } from "@/seo/jsonld/all";

import { fetchPostBySlug, fetchPostByAnySlug } from "@/lib/strapi/posts";
import { mapStrapiPostToFull } from "@/lib/strapi/adapters";

import { getAllPostsPreview } from "@/lib/blog/posts";
import { getCoverV3 } from "@/lib/blog/getCoverV3";

import TocSidebar from "@/components/blog/TocSidebar";
import ReadingProgress from "@/components/blog/ReadingProgress";
import ShareWidget from "@/components/blog/ShareWidget";
import CodeHighlightClient from "@/components/blog/CodeHighlightClient";

import { addIdsToHeadings, generateToc } from "@/lib/blog/toc";
import { blogUI } from "@/components/blog/blogUI";
import { SEO_BASE } from "@/seo/config";

import Breadcrumbs from "@/components/Breadcrumbs";
import { buildBreadcrumbs } from "@/lib/breadcrumbs";

import { sanitizeHtml } from "@/lib/security/sanitizeHtml";
import BlogLanguageSwitcher from "@/components/blog/BlogLanguageSwitcher";

/* --------------------------------------------------------
 * Locale
 * ------------------------------------------------------ */
function resolveLocale(l: string): Locale {
  const short = l.split("-")[0] as Locale;
  return locales.includes(short) ? short : defaultLocale;
}

function toStrapiLocaleLike(locale: Locale): string {
  return locale === "bg" ? "bg-BG" : locale;
}

/* --------------------------------------------------------
 * SEO
 * ------------------------------------------------------ */
export async function generateMetadata(props: {
  params: Promise<{ lang: string; slug: string }>;
}) {
  const { lang, slug } = await props.params;
  const resolved = resolveLocale(lang);

  const raw = await fetchPostBySlug({ slug, locale: resolved });

  if (!raw) {
    const global = await fetchPostByAnySlug({ slug, locale: resolved });
    if (!global) return {};

    // ✅ FIX: сравниваем с strapi-locale, чтобы bg работал корректно
    const want = toStrapiLocaleLike(resolved);

    const localized =
      global.locale === want
        ? global
        : global.localizations?.find((l) => l.locale === want);

    if (!localized?.slug) return {};

    return generateSeo({
      lang: resolved,
      path: `/${resolved}/blog/${localized.slug}`,
      title: localized.title ?? "",
      description: localized.excerpt ?? "",
      ogTag: global.category?.slug,
    });
  }

  const post = mapStrapiPostToFull(raw, resolved);
  const localized = post.localeData[resolved] ?? post.localeData[defaultLocale];

  if (!localized?.slug) return {};

  return generateSeo({
    lang: resolved,
    path: `/${resolved}/blog/${localized.slug}`,
    title: localized.title,
    description: localized.description,
    ogTag: post.category ?? undefined,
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

  /* --------------------------------------------------------
   * FETCH (STEP 1: slug + locale)
   * ------------------------------------------------------ */
  const raw = await fetchPostBySlug({ slug, locale: resolvedLang });

  /* --------------------------------------------------------
   * FETCH (STEP 2: any-locale fallback + redirect)
   * ------------------------------------------------------ */
  if (!raw) {
    const global = await fetchPostByAnySlug({ slug, locale: resolvedLang });
    if (!global) return notFound();

    // ✅ FIX: сравниваем с strapi-locale, чтобы bg работал корректно
    const want = toStrapiLocaleLike(resolvedLang);

    const target =
      global.locale === want
        ? global
        : global.localizations?.find((l) => l.locale === want);

    if (!target?.slug) return notFound();

    redirect(`/${resolvedLang}/blog/${target.slug}`);
  }

  /* --------------------------------------------------------
   * NORMAL FLOW
   * ------------------------------------------------------ */
  const post = mapStrapiPostToFull(raw, resolvedLang);
  const localized =
    post.localeData[resolvedLang] ?? post.localeData[defaultLocale];

  if (!localized?.slug) return notFound();

  const currentSlug = localized.slug;
  const articleUrl = `${SEO_BASE.siteUrl}/${resolvedLang}/blog/${currentSlug}`;

  /* --------------------------------------------------------
   * COVER
   * ------------------------------------------------------ */
  const coverData = getCoverV3({
    manualCover: post.manualCover,
    coverImage: post.coverImage,
    coverOg: post.coverOg,
    category: post.category,
  });

  const hasImageCover = coverData.type === "image";

  /* --------------------------------------------------------
   * PREV / NEXT
   * ------------------------------------------------------ */
  const previews = await getAllPostsPreview(resolvedLang);
  const index = previews.findIndex((p) => p.slug === currentSlug);

  const prevPost = index > 0 ? previews[index - 1] : null;
  const nextPost =
    index >= 0 && index < previews.length - 1 ? previews[index + 1] : null;

  /* --------------------------------------------------------
   * TOC
   * ------------------------------------------------------ */
  const htmlWithIds = addIdsToHeadings(localized.contentHtml);
  const safeHtml = await sanitizeHtml(htmlWithIds);
  const toc = generateToc(safeHtml);

  /* --------------------------------------------------------
   * BREADCRUMBS
   * ------------------------------------------------------ */
  const crumbs = await buildBreadcrumbs(
    resolvedLang,
    `/${resolvedLang}/blog/${currentSlug}`,
    dict,
    {
      blogPostTitle: localized.title,
    },
  );

  /* --------------------------------------------------------
   * JSON-LD
   * ------------------------------------------------------ */
  const jsonLd = buildAllJsonLd({
    breadcrumbs: crumbs.map((c) => ({
      name: c.label,
      url: c.href ? `${SEO_BASE.siteUrl}${c.href}` : articleUrl,
    })),
    specific: {
      kind: "article",
      data: {
        headline: localized.title,
        description: localized.description,
        image: hasImageCover ? [coverData.value] : [],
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
      <SeoHead jsonLd={jsonLd} />

      <ReadingProgress />
      <CodeHighlightClient />
      <TocSidebar toc={toc} />

      <div className="max-w-7xl mx-auto px-6 lg:px-10 pt-24">
        <Breadcrumbs crumbs={crumbs} />
      </div>

      <BlogLanguageSwitcher currentLang={resolvedLang} post={post} />

      <article className="article-container relative max-w-5xl lg:max-w-6xl mx-auto px-6 lg:px-8 py-24">
        <div
          className="pointer-events-none absolute inset-x-0 -top-10 bottom-10 
                      bg-gradient-to-b from-[#00C2C2]/8 via-transparent to-transparent 
                      blur-3xl opacity-70"
        />

        <div className="relative space-y-10">
          {hasImageCover && (
            <div className="relative w-full">
              <div
                className="relative h-[280px] md:h-[340px] lg:h-[380px]
                            rounded-[32px] overflow-hidden
                            border border-white/10 bg-black/40
                            shadow-[0_30px_120px_rgba(0,0,0,0.9)]"
              >
                <Image
                  src={coverData.value}
                  alt={localized.title}
                  fill
                  priority
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 100vw, 1200px"
                  className="w-full h-full object-cover object-center saturate-[1.15] contrast-[1.08]"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-white/5 via-transparent to-black/60" />
                <div className="absolute -inset-px rounded-[34px] border border-[#00C2C2]/35 opacity-70 mix-blend-screen" />
              </div>
            </div>
          )}

          <div
            className="relative rounded-[32px] border border-white/8 
                        bg-black/70 backdrop-blur-2xl
                        px-6 md:px-10 py-10 md:py-12
                        shadow-[0_24px_80px_rgba(0,0,0,0.95)]"
          >
            <header className="mb-10">
              <Link
                href={`/${resolvedLang}/blog/category/${post.category ?? ""}`}
                className="inline-block mb-6 text-[12px] uppercase tracking-wide
                           text-[#00C2C2]/90 border border-[#00C2C2]/40 rounded-full
                           px-3 py-1 bg-[#00C2C2]/10"
              >
                {post.categoryLabel ?? post.category ?? ""}
              </Link>

              <h1 className="text-4xl md:text-5xl font-light tracking-tight text-white drop-shadow-xl mb-4">
                {localized.title}
              </h1>

              <div className="text-neutral-400 text-sm flex flex-wrap items-center gap-3 mb-4">
                <span>
                  {new Intl.DateTimeFormat(
                    resolvedLang === "ru"
                      ? "ru-RU"
                      : resolvedLang === "bg"
                        ? "bg-BG"
                        : "en-US",
                    {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                      timeZone: "UTC",
                    },
                  ).format(new Date(post.date))}
                </span>
                <span className="opacity-50">•</span>
                <span>
                  {post.readingTimeMinutes} {ui.article.minutes}
                </span>
              </div>

              <ShareWidget url={articleUrl} title={localized.title} />
            </header>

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

            <div className="max-w-3xl md:max-w-[820px] lg:max-w-[900px] mx-auto px-4">
              <section
                suppressHydrationWarning
                className="
                  prose prose-base md:prose-lg prose-invert max-w-none mb-16

                  text-white
                  leading-[1.6]

                  [&>p]:my-4
                  [&>p]:text-gray-300
                  [&>p]:text-left

                  /* ---------- H2 (journal style) ---------- */
                  [&>h2]:mt-10 md:[&>h2]:mt-16
                  [&>h2]:mb-8
                  [&>h2]:text-3xl
                  [&>h2]:font-light
                  [&>h2]:text-white
                  [&>h2]:text-center
                  [&>h2]:max-w-sm
                  [&>h2]:mx-auto
                  [&>h2]:relative

                  [&>h2::after]:content-['']
                  [&>h2::after]:block
                  [&>h2::after]:w-16
                  [&>h2::after]:h-px
                  [&>h2::after]:bg-[#00C2C2]/40
                  [&>h2::after]:mx-auto
                  [&>h2::after]:mt-4

                  /* ---------- H3 ---------- */
                  [&>h3]:mt-8 md:[&>h3]:mt-12
                  [&>h3]:mb-4
                  [&>h3]:text-xl
                  [&>h3]:text-white
                  [&>h3]:text-center

                  [&>ul]:my-6
                  [&>ul>li]:my-2
                  [&>ul]:text-left

                  prose-code:text-[#00E2E2]
                  prose-code:bg-[#00E2E2]/10
                  prose-code:px-1
                  prose-code:rounded

                  prose-a:text-[#00C2C2]
                  prose-a:no-underline
                  prose-a:border-b
                  prose-a:border-[#00C2C2]/30
                  hover:prose-a:border-[#00C2C2]
                  prose-a:transition-colors
                  prose-a:duration-200

                  prose-ul:list-disc
                  prose-ol:list-decimal
                  prose-ul:pl-6
                  prose-ol:pl-6
                  prose-li:my-2
                  prose-li:text-left

                  /* ---------- FORCE LIST MARKERS (fix reset) ---------- */
                  [&_ul]:list-disc
                  [&_ol]:list-decimal
                  [&_ul]:pl-6
                  [&_ol]:pl-6
                  [&_li]:list-item
                  [&_li::marker]:text-[#00C2C2]
                "
                dangerouslySetInnerHTML={{ __html: safeHtml }}
              />
            </div>

            <section className="flex gap-3 flex-wrap mb-4">
              {(post.tagsData ?? []).length > 0
                ? post.tagsData!.map((tag) => (
                    <Link
                      key={tag.slug}
                      href={`/${resolvedLang}/blog/tag/${tag.slug}`}
                      className="px-3 py-1 rounded-full border border-neutral-700/80
                             text-neutral-300 text-xs uppercase"
                    >
                      #{tag.name}
                    </Link>
                  ))
                : post.tags.map((tag) => (
                    <Link
                      key={tag}
                      href={`/${resolvedLang}/blog/tag/${tag}`}
                      className="px-3 py-1 rounded-full border border-neutral-700/80
                             text-neutral-300 text-xs uppercase"
                    >
                      #{tag}
                    </Link>
                  ))}
            </section>
          </div>

          <div className="mt-24 flex flex-col md:flex-row gap-10">
            {prevPost && (
              <Link
                href={`/${resolvedLang}/blog/${prevPost.slug}`}
                className="
                  group relative
                  w-full md:max-w-[520px]
                  min-h-[140px]
                  p-8
                  rounded-[32px]
                  border border-white/10
                  bg-white/[0.025] backdrop-blur-xl
                  overflow-hidden
                  flex flex-col justify-between
                  transition-all duration-700 ease-out
                  hover:-translate-y-[8px]
                  hover:-rotate-[1.2deg]
                "
              >
                <span className="text-neutral-400 text-[11px] uppercase tracking-wider">
                  ← Previous
                </span>

                <h3 className="text-[22px] text-neutral-100 font-light leading-snug">
                  {prevPost.title}
                </h3>

                <div
                  className="pointer-events-none absolute inset-y-0 left-0 w-28
                             bg-gradient-to-r from-[#00C2C2]/12 to-transparent
                             opacity-0 group-hover:opacity-100 transition"
                />
              </Link>
            )}

            {nextPost && (
              <Link
                href={`/${resolvedLang}/blog/${nextPost.slug}`}
                className="
                  group relative
                  w-full md:max-w-[520px]
                  min-h-[140px]
                  p-8
                  rounded-[32px]
                  border border-white/10
                  bg-white/[0.025] backdrop-blur-xl
                  overflow-hidden
                  flex flex-col justify-between
                  transition-all duration-700 ease-out
                  hover:-translate-y-[8px]
                  hover:rotate-[1.2deg]
                  md:ml-auto
                  text-left
                "
              >
                <span className="text-neutral-400 text-[11px] uppercase tracking-wider">
                  Next →
                </span>

                <h3 className="text-[22px] text-neutral-100 font-light leading-snug">
                  {nextPost.title}
                </h3>

                <div
                  className="pointer-events-none absolute inset-y-0 right-0 w-28
                             bg-gradient-to-l from-[#00C2C2]/12 to-transparent
                             opacity-0 group-hover:opacity-100 transition"
                />
              </Link>
            )}
          </div>
        </div>
      </article>
    </>
  );
}
