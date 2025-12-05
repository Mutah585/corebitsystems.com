// src/app/[lang]/blog/[slug]/page.tsx
import { notFound } from "next/navigation";

import { getDictionary } from "@/lib/dictionary";
import { locales, type Locale, defaultLocale } from "@/lib/i18n";

import { SeoHead, StructuredData } from "@/seo/SeoHead";
import { generateSeo } from "@/seo/generateSeo";
import { buildAllJsonLd } from "@/seo/jsonld/all";

import {
  getBlogPostBySlug,
  getAllPostsPreview,
} from "@/lib/blog/mockPosts";

import TocSidebar from "@/components/blog/TocSidebar";
import ReadingProgress from "@/components/blog/ReadingProgress";
import ShareWidget from "@/components/blog/ShareWidget";
import CodeHighlightClient from "@/components/blog/CodeHighlightClient";
import { generateToc } from "@/lib/blog/toc";

import { blogUI } from "@/components/blog/blogUI";
import { SEO_BASE } from "@/seo/config";
import Link from "next/link";

function resolveLocale(l: string): Locale {
  return locales.includes(l as Locale) ? (l as Locale) : defaultLocale;
}

/* SEO */
export async function generateMetadata({ params }: { params: { lang: string; slug: string } }) {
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

export default async function ArticlePage({ params }: { params: { lang: string; slug: string } }) {
  const lang = resolveLocale(params.lang);
  const dict = await getDictionary(lang);
  const ui = blogUI[lang];

  const post = getBlogPostBySlug(params.slug);
  if (!post) return notFound();

  const localized = post.localeData[lang];
  const articleUrl = `${SEO_BASE.siteUrl}/${lang}/blog/${post.slug}`;

  const allPosts = getAllPostsPreview();
  const index = allPosts.findIndex((p) => p.slug === post.slug);
  const nextPost = allPosts[index + 1] || null;
  const prevPost = allPosts[index - 1] || null;

  const htmlWithIds = localized.contentHtml.replace(
    /<(h2|h3)>(.*?)<\/\1>/g,
    (_, tag, text) => {
      const id = text.toLowerCase().replace(/\s+/g, "-").replace(/[^\w-]/g, "");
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
        image: [post.coverOg ?? post.coverImage ?? ""],
        datePublished: post.date,
        dateModified: post.date,
        author: { name: "Corebit Systems" },
        url: articleUrl,
      },
    },
  });

  return (
    <>
      <SeoHead />
      <StructuredData jsonLd={jsonLd} />
      <ReadingProgress />
      <CodeHighlightClient />
      <TocSidebar toc={toc} />

      <article className="max-w-4xl mx-auto px-6 py-24">
        {/* COVER */}
        {(post.coverOg || post.coverImage) && (
          <div className="relative w-full h-[280px] rounded-2xl overflow-hidden mb-10 shadow-[0_0_40px_rgba(0,194,194,0.15)]">
            <img
              src={post.coverOg ?? post.coverImage!}
              alt={localized.title}
              className="w-full h-full object-cover"
            />
          </div>
        )}

        <h1 className="text-5xl font-light tracking-tight text-white drop-shadow-xl mb-4">
          {localized.title}
        </h1>

        <div className="text-neutral-400 text-sm mb-6">
          {new Date(post.date).toLocaleDateString(lang)} ·{" "}
          {post.readingTimeMinutes} {ui.article.minutes}
        </div>

        <ShareWidget url={articleUrl} title={localized.title} />

        {/* SUMMARY */}
        {localized.seoSummary && (
          <div className="mb-12 p-6 rounded-2xl bg-[#0c0c0c]/70 border border-[#00C2C2]/20">
            <h3 className="text-[#00C2C2] text-xl mb-3">Summary</h3>
            <p className="text-neutral-300">{localized.seoSummary}</p>
          </div>
        )}

        {/* CONTENT */}
        <div
          className="prose prose-invert prose-lg max-w-none mb-16"
          dangerouslySetInnerHTML={{ __html: htmlWithIds }}
        />

        {/* TAGS */}
        <div className="flex gap-3 flex-wrap mb-16">
          {post.tags.map((tag) => (
            <Link
              key={tag}
              href={`/${lang}/blog/tag/${tag}`}
              className="px-3 py-1 rounded-full border border-neutral-700 text-neutral-400 text-xs uppercase hover:text-[#00C2C2] hover:border-[#00C2C2]"
            >
              #{tag}
            </Link>
          ))}
        </div>

        {/* PREV / NEXT */}
        <div className="mt-20 grid md:grid-cols-2 gap-10">
          {prevPost && (
            <Link
              href={`/${lang}/blog/${prevPost.slug}`}
              className="group p-6 rounded-2xl bg-white/[0.05] border hover:border-[#00C2C2]"
            >
              <span className="text-neutral-500 text-xs">Previous</span>
              <h3 className="text-lg mt-2 group-hover:text-[#00C2C2]">
                {prevPost.localeData[lang].title}
              </h3>
            </Link>
          )}

          {nextPost && (
            <Link
              href={`/${lang}/blog/${nextPost.slug}`}
              className="group p-6 rounded-2xl bg-white/[0.05] border hover:border-[#00C2C2]"
            >
              <span className="text-neutral-500 text-xs">Next</span>
              <h3 className="text-lg mt-2 group-hover:text-[#00C2C2]">
                {nextPost.localeData[lang].title}
              </h3>
            </Link>
          )}
        </div>
      </article>
    </>
  );
}
