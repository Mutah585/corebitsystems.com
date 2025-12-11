"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";

import type { Locale } from "@/lib/i18n";
import type { BlogPostPreview } from "@/lib/blog/mockPosts";
import { blogUI } from "@/components/blog/blogUI";

/* -------------------------------------------------------------
   TYPES FOR STRAPI SUPPORT
------------------------------------------------------------- */

// Тип поста из Strapi (минимальный набор, который нам нужен)
export interface StrapiBlogPost {
  id: number;
  attributes: {
    slug: string;
    title: string;
    description: string;
    date: string;
    readingTimeMinutes: number;
    category: string;
    tags: string[];

    cover?: {
      data?: {
        attributes?: {
          url: string;
        };
      };
    };

    ogImage?: {
      data?: {
        attributes?: {
          url: string;
        };
      };
    };

    localizations?: {
      data: Array<{
        attributes: {
          locale: string;
          title?: string;
          description?: string;
          slug?: string;
        };
      }>;
    };
  };
}

// Универсальный тип
type CombinedPost = BlogPostPreview | StrapiBlogPost;

/* -------------------------------------------------------------
   TYPE GUARDS
------------------------------------------------------------- */

function isStrapi(post: CombinedPost): post is StrapiBlogPost {
  return (post as StrapiBlogPost).attributes !== undefined;
}

/* -------------------------------------------------------------
   NORMALIZED GETTERS
------------------------------------------------------------- */

function getSlug(post: CombinedPost, locale: Locale): string {
  if (isStrapi(post)) {
    const base = post.attributes.slug;

    // Если в Strapi локализации включены
    const loc = post.attributes.localizations?.data?.find(
      (l) => l.attributes.locale === locale
    );

    return loc?.attributes.slug ?? base;
  }
  return post.slug;
}

function getTitle(post: CombinedPost, locale: Locale): string {
  if (isStrapi(post)) {
    const base = post.attributes.title;

    const loc = post.attributes.localizations?.data?.find(
      (l) => l.attributes.locale === locale
    );

    return loc?.attributes.title ?? base;
  }
  return post.localeData[locale]?.title ?? post.slug;
}

function getDescription(post: CombinedPost, locale: Locale): string {
  if (isStrapi(post)) {
    const base = post.attributes.description;

    const loc = post.attributes.localizations?.data?.find(
      (l) => l.attributes.locale === locale
    );

    return loc?.attributes.description ?? base;
  }
  return post.localeData[locale]?.description ?? "";
}

function getCover(post: CombinedPost): string {
  if (isStrapi(post)) {
    const cover =
      post.attributes.cover?.data?.attributes?.url ??
      post.attributes.ogImage?.data?.attributes?.url;

    return cover ?? "/blog/default-cover.jpg";
  }

  return (
    post.manualCover ||
    post.coverImage ||
    post.coverOg ||
    "/blog/default-cover.jpg"
  );
}

function getDate(post: CombinedPost): string {
  return isStrapi(post) ? post.attributes.date : post.date;
}

function getReadingTime(post: CombinedPost): number {
  return isStrapi(post)
    ? post.attributes.readingTimeMinutes
    : post.readingTimeMinutes;
}

function getCategory(post: CombinedPost): string {
  return isStrapi(post) ? post.attributes.category : post.category;
}

function getTags(post: CombinedPost): string[] {
  return isStrapi(post) ? post.attributes.tags : post.tags;
}

/* -------------------------------------------------------------
   HIGHLIGHT QUERY
------------------------------------------------------------- */
function escapeRegExp(s: string) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function highlightText(text: string, query?: string): React.ReactNode {
  if (!query || !query.trim()) return text;

  const regex = new RegExp(escapeRegExp(query), "gi");
  const parts = text.split(regex);
  const matches = text.match(regex);

  if (!matches) return text;

  const out: React.ReactNode[] = [];

  parts.forEach((part, i) => {
    out.push(part);

    if (i < parts.length - 1) {
      out.push(
        <span
          key={`h-${i}`}
          className="
            px-1 py-[1px] rounded-md
            bg-[#00C2C2]/25 
            text-[#00E2E2]
            shadow-[0_0_10px_rgba(0,226,226,0.35)]
          "
        >
          {matches[i]}
        </span>
      );
    }
  });

  return out;
}

/* -------------------------------------------------------------
   PROPS
------------------------------------------------------------- */
interface BlogCardProps {
  post: CombinedPost;
  locale: Locale;
  index?: number;
  isMobile?: boolean;
  highlightQuery?: string;
}

/* -------------------------------------------------------------
   COMPONENT
------------------------------------------------------------- */

export default function BlogCard({
  post,
  locale,
  index = 0,
  isMobile = false,
  highlightQuery,
}: BlogCardProps) {
  const ui = blogUI[locale];

  const slug = getSlug(post, locale);
  const title = getTitle(post, locale);
  const description = getDescription(post, locale);
  const cover = getCover(post);
  const category = getCategory(post);
  const tags = getTags(post);
  const published = getDate(post);
  const readingTime = getReadingTime(post);

  const postHref = `/${locale}/blog/${slug}`;
  const categoryHref = `/${locale}/blog/category/${category}`;

  const formattedDate = new Date(published).toLocaleDateString(
    locale === "ru" ? "ru-RU" : locale === "bg" ? "bg-BG" : "en-US",
    { year: "numeric", month: "short", day: "numeric" }
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{
        duration: 0.55,
        ease: "easeOut",
        delay: index * 0.08,
      }}
      whileHover={
        isMobile
          ? undefined
          : {
              scale: 1.02,
              y: -4,
              transition: { duration: 0.35, ease: "easeOut" },
            }
      }
      className="relative transform-gpu transition-transform duration-500"
      itemScope
      itemType="https://schema.org/Article"
    >
      {/* SEO Microdata */}
      <meta itemProp="headline" content={title} />
      <meta itemProp="description" content={description} />
      <meta itemProp="image" content={cover} />
      <meta itemProp="url" content={postHref} />
      <meta itemProp="datePublished" content={published} />
      <meta itemProp="author" content="Corebit Systems" />

      {/* CARD */}
      <div
        className="
          group block rounded-3xl overflow-hidden relative
          bg-white/[0.03] border border-white/10
          backdrop-blur-2xl
          transition-all duration-700 ease-out
          flex flex-col h-full cursor-pointer
        "
      >
        {/* IMAGE */}
        <div className="relative w-full h-40 sm:h-48 md:h-52 overflow-hidden rounded-t-3xl z-[1]">
          <motion.div
            className="w-full h-full"
            whileHover={
              isMobile
                ? undefined
                : {
                    scale: 1.06,
                    transition: { duration: 0.6, ease: "easeOut" },
                  }
            }
          >
            <Image
              src={cover}
              alt={title}
              fill
              className="object-cover object-center transition-all duration-700"
            />
          </motion.div>
        </div>

        {/* CONTENT */}
        <div
          className="
            relative z-[2]
            flex flex-col flex-1 p-6
            bg-[rgba(8,8,8,0.96)] backdrop-blur-xl
            border-t border-white/5
            transition-all duration-500
          "
        >
          {/* DATE */}
          <span className="text-xs text-neutral-500 mb-3">
            {formattedDate} · {readingTime} {ui.article.minutes}
          </span>

          {/* CATEGORY */}
          <Link
            href={categoryHref}
            className="
              mb-3 inline-block
              text-[11px] uppercase tracking-wider
              text-[#00C2C2]/90
              border border-[#00C2C2]/40 rounded-full
              px-2 py-[2px] bg-[#00C2C2]/5
            "
          >
            {category}
          </Link>

          {/* TITLE */}
          <Link
            href={postHref}
            className="
              block text-xl font-semibold leading-snug text-white
              mb-4 transition-colors duration-300
            "
          >
            {highlightText(title, highlightQuery)}
          </Link>

          {/* DESCRIPTION */}
          <p className="text-neutral-400 text-sm leading-relaxed mb-5">
            {highlightText(description, highlightQuery)}
          </p>

          {/* TAGS */}
          <div className="flex flex-wrap gap-2 mb-6">
            {tags.slice(0, 3).map((tag) => (
              <Link
                key={tag}
                href={`/${locale}/blog/tag/${tag}`}
                className="
                  h-[26px] px-3 rounded-full flex items-center
                  text-[11px] uppercase tracking-wide
                  border border-neutral-700/60 bg-neutral-900/70
                  text-neutral-400
                "
              >
                #{tag}
              </Link>
            ))}
          </div>

          {/* FOOTER */}
          <div className="mt-auto flex items-center justify-between">
            <Link
              href={postHref}
              className="inline-flex items-center gap-1 text-[#00C2C2] text-sm"
            >
              {ui.article.read} →
            </Link>

            <span className="rounded-full border border-[#00C2C2]/40 bg-[#00C2C2]/10 px-3 py-1 text-[10px] uppercase tracking-wider text-[#00E2E2]">
              Corebit Systems
            </span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
