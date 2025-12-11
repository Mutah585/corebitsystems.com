"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";

import type { Locale } from "@/lib/i18n";
import type { BlogPostPreview } from "@/lib/blog/mockPosts";
import { blogUI } from "@/components/blog/blogUI";
import { getCoverV3, type CoverResult } from "@/lib/blog/getCoverV3";

/* -------------------------------------------------------------
   STRAPI SUPPORT TYPES
------------------------------------------------------------- */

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

    cover?: { data?: { attributes?: { url: string } } };
    ogImage?: { data?: { attributes?: { url: string } } };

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

function getSlug(post: CombinedPost, locale: Locale) {
  if (isStrapi(post)) {
    const loc = post.attributes.localizations?.data?.find(
      (l) => l.attributes.locale === locale
    );
    return loc?.attributes.slug ?? post.attributes.slug;
  }
  return post.slug;
}

function getTitle(post: CombinedPost, locale: Locale) {
  if (isStrapi(post)) {
    const loc = post.attributes.localizations?.data?.find(
      (l) => l.attributes.locale === locale
    );
    return loc?.attributes.title ?? post.attributes.title;
  }
  return post.localeData[locale]?.title ?? post.slug;
}

function getDescription(post: CombinedPost, locale: Locale) {
  if (isStrapi(post)) {
    const loc = post.attributes.localizations?.data?.find(
      (l) => l.attributes.locale === locale
    );
    return loc?.attributes.description ?? post.attributes.description;
  }
  return post.localeData[locale]?.description ?? "";
}

function getCategory(post: CombinedPost) {
  return isStrapi(post) ? post.attributes.category : post.category;
}

function getTags(post: CombinedPost) {
  return isStrapi(post) ? post.attributes.tags : post.tags;
}

function getReadingTime(post: CombinedPost) {
  return isStrapi(post)
    ? post.attributes.readingTimeMinutes
    : post.readingTimeMinutes;
}

function getDate(post: CombinedPost) {
  return isStrapi(post) ? post.attributes.date : post.date;
}

/* -------------------------------------------------------------
   HIGHLIGHTING
------------------------------------------------------------- */

function escapeRegExp(s: string) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function highlightText(text: string, query?: string): React.ReactNode {
  if (!query?.trim()) return text;

  const regex = new RegExp(escapeRegExp(query), "gi");
  const parts = text.split(regex);
  const matches = text.match(regex);
  if (!matches) return text;

  const out: React.ReactNode[] = [];

  parts.forEach((p, i) => {
    out.push(p);
    if (i < parts.length - 1) {
      out.push(
        <span
          key={i}
          className="px-1 py-[1px] rounded-md bg-[#00C2C2]/25 text-[#00E2E2] shadow-[0_0_10px_rgba(0,226,226,0.35)]"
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
  const category = getCategory(post);
  const tags = getTags(post);
  const published = getDate(post);
  const readingTime = getReadingTime(post);

  /** NEW — proper image or gradient */
  const cover: CoverResult = getCoverV3(post);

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
      transition={{ duration: 0.55, ease: "easeOut", delay: index * 0.08 }}
      whileHover={
        isMobile ? undefined : { scale: 1.02, y: -4, transition: { duration: 0.35 } }
      }
      className="relative transform-gpu transition duration-500"
    >
      {/* CARD BODY */}
      <div
        className="
          group block rounded-3xl overflow-hidden relative
          bg-white/[0.03] border border-white/10
          backdrop-blur-2xl
          flex flex-col h-full cursor-pointer
        "
      >
        {/* DARK OVERLAY */}
        <div className="absolute inset-0 rounded-3xl bg-black/60 pointer-events-none z-[0]" />

        {/* NEON RUNNING BORDER */}
        {!isMobile && (
          <div className="pointer-events-none absolute inset-0 rounded-3xl overflow-hidden z-[4]">
            <div className="absolute inset-0 rounded-3xl border border-[#00E2E2]/18" />

            <motion.div
              initial={{ x: "-130%", opacity: 0 }}
              animate={{
                x: ["-130%", "130%"],
                opacity: [0, 1, 0],
              }}
              transition={{
                duration: 3.4,
                repeat: Infinity,
                ease: "linear",
              }}
              className="absolute -inset-[2px] rounded-[1.9rem]"
            >
              <div
                className="
                  w-full h-full rounded-[1.9rem]
                  border-[2px] border-transparent
                  border-t-[#00F0F0] border-l-[#00F0F0]
                  shadow-[0_0_22px_rgba(0,240,240,0.45)]
                  opacity-70
                "
              />
            </motion.div>
          </div>
        )}

        {/* IMAGE or GRADIENT */}
        <div className="relative w-full h-40 sm:h-48 md:h-52 overflow-hidden rounded-t-3xl z-[1]">
          {!isMobile && (
            <div
              className="
                absolute inset-0 rounded-t-3xl pointer-events-none
                bg-gradient-to-br from-[#00C2C2]/26 via-transparent to-[#008b8b]/22
                opacity-60 group-hover:opacity-80 transition-opacity duration-500
                mix-blend-screen z-[2]
              "
            />
          )}

          <motion.div
            className="w-full h-full"
            whileHover={
              isMobile ? undefined : { scale: 1.06, transition: { duration: 0.6 } }
            }
          >
            {cover.type === "image" ? (
              <Image
                src={cover.value}
                alt={title}
                fill
                className="object-cover object-center saturate-[1.15] contrast-[1.08]"
              />
            ) : (
              <div
                className="w-full h-full"
                style={{ background: cover.value }}
              />
            )}
          </motion.div>

          <div
            className="
              absolute inset-0 bg-gradient-to-t
              from-black/60 via-black/10 to-transparent
              pointer-events-none z-[3]
            "
          />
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
              mb-3 inline-block text-[11px] uppercase tracking-wider
              text-[#00C2C2]/90 border border-[#00C2C2]/40 rounded-full
              px-2 py-[2px] bg-[#00C2C2]/5
            "
          >
            {category}
          </Link>

          {/* TITLE */}
          <Link
            href={postHref}
            className="block text-xl font-semibold text-white leading-snug mb-4 min-h-[56px]"
          >
            {highlightText(title, highlightQuery)}
          </Link>

          {/* DESCRIPTION */}
          <p className="text-neutral-400 text-sm leading-relaxed mb-5 min-h-[60px] line-clamp-3">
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
                  border border-neutral-700/60 bg-neutral-900/70 text-neutral-400
                "
              >
                #{tag}
              </Link>
            ))}
          </div>

          {/* FOOTER */}
          <div className="mt-auto flex items-center justify-between">
            <Link href={postHref} className="text-[#00C2C2] text-sm">
              {ui.article.read} →
            </Link>

            <span
              className="
                rounded-full border border-[#00C2C2]/40 bg-[#00C2C2]/10
                px-3 py-1 text-[10px] uppercase tracking-wider text-[#00E2E2]
              "
            >
              Corebit Systems
            </span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
