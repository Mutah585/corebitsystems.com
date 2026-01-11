// src/components/blog/BlogCard.tsx
"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";

import type { Locale } from "@/lib/i18n";
import type { BlogPostPreview } from "@/types/blog";
import { blogUI } from "@/components/blog/blogUI";
import { getCoverV3 } from "@/lib/blog/getCoverV3";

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
          className="px-1 py-[1px] rounded-md bg-[#00C2C2]/25 text-[#00E2E2]
                     shadow-[0_0_10px_rgba(0,226,226,0.35)]"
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
  post: BlogPostPreview;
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

  const {
    slug,
    title,
    description,
    category,
    tags,
    date: published,
    readingTimeMinutes: readingTime,
    cover,
  } = post;

  /* -------------------------------------------------
     SAFE CATEGORY (UI LAYER)
  ------------------------------------------------- */

  const categorySlug = category?.slug ?? "uncategorized";
  const categoryName = category?.name ?? "Uncategorized";

  const postHref = `/${locale}/blog/${slug}`;
  const categoryHref = `/${locale}/blog/category/${categorySlug}`;

  const formattedDate = new Date(published).toLocaleDateString(
    locale === "ru" ? "ru-RU" : locale === "bg" ? "bg-BG" : "en-US",
    { year: "numeric", month: "short", day: "numeric" }
  );

  /* -------------------------------------------------
     COVER RESOLUTION (UI HELPER)
  ------------------------------------------------- */

  const coverSource = getCoverV3({
    manualCover: cover,
    coverImage: null,
    coverOg: null,
    category: categorySlug,
  });

  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.55, ease: "easeOut", delay: index * 0.08 }}
      whileHover={
        isMobile
          ? undefined
          : {
              scale: 1.02,
              y: -4,
              transition: { duration: 0.22, ease: "easeOut" },
            }
      }
      className="relative transform-gpu transition duration-500"
    >
      <div
        className="
          group block rounded-3xl overflow-hidden relative
          bg-white/[0.03] border border-white/10
          backdrop-blur-2xl
          flex flex-col h-full cursor-pointer
        "
      >
        <div className="absolute inset-0 rounded-3xl bg-black/60 pointer-events-none z-[0]" />

        {/* -------------------------------------------------
           COVER / FALLBACK
        ------------------------------------------------- */}
        <div className="relative w-full h-40 sm:h-48 md:h-52 overflow-hidden rounded-t-3xl z-[1]">
          {!isMobile && (
            <div
              className="
                absolute inset-0 pointer-events-none
                bg-gradient-to-br from-[#00C2C2]/30 via-transparent to-[#008b8b]/25
                opacity-60 group-hover:opacity-90 transition-opacity duration-500
                mix-blend-screen z-[2]
              "
            />
          )}

          {coverSource.type === "image" ? (
            <Image
              src={coverSource.value}
              alt={title}
              fill
              className="object-cover object-center saturate-[1.15] contrast-[1.08]"
            />
          ) : (
            <div
              className="absolute inset-0"
              style={{ background: coverSource.value }}
            />
          )}

          {coverSource.type === "gradient" && (
            <div className="absolute inset-0 flex items-center justify-center z-[3]">
              <span className="text-xs uppercase tracking-widest text-[#00C2C2]/80">
                {categoryName}
              </span>
            </div>
          )}

          <div
            className="
              absolute inset-0 bg-gradient-to-t
              from-black/70 via-black/20 to-transparent
              pointer-events-none z-[4]
            "
          />
        </div>

        {/* -------------------------------------------------
           CONTENT
        ------------------------------------------------- */}
        <div
          className="
            relative z-[2]
            flex flex-col flex-1 p-6
            bg-[rgba(8,8,8,0.96)] backdrop-blur-xl
            border-t border-white/5
            transition-all duration-500
          "
        >
          <span className="text-xs text-neutral-500 mb-3">
            {formattedDate} · {readingTime} {ui.article.minutes}
          </span>

          {category && (
            <Link
              href={categoryHref}
              className="
                mb-3 inline-block text-[11px] uppercase tracking-wider
                text-[#00C2C2]/90 border border-[#00C2C2]/40 rounded-full
                px-2 py-[2px] bg-[#00C2C2]/5
              "
            >
              {categoryName}
            </Link>
          )}

          <Link
            href={postHref}
            className="
              block text-xl font-semibold text-white leading-snug mb-4
              line-clamp-3 min-h-[4.5em]
            "
          >
            {highlightText(title, highlightQuery)}
          </Link>

          <p className="text-neutral-400 text-sm leading-relaxed mb-5 min-h-[60px] line-clamp-3">
            {highlightText(description, highlightQuery)}
          </p>

          <div className="flex flex-wrap gap-2 mb-6">
            {tags.slice(0, 3).map((tag, index) => (
              <Link
                key={`${tag.slug}-${index}`}
                href={`/${locale}/blog/tag/${tag.slug}`}
                className="
                  h-[26px] px-3 rounded-full flex items-center
                  text-[11px] uppercase tracking-wide
                  border border-neutral-700/60 bg-neutral-900/70 text-neutral-400
                "
              >
                #{tag.name}
              </Link>
            ))}
          </div>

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
