// src/components/blog/BlogCard.tsx
"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";

import type { Locale } from "@/lib/i18n";
import type { BlogPostPreview } from "@/lib/blog/mockPosts";
import { blogUI } from "@/components/blog/blogUI";

/** Унифицированная логика cover */
function getCover(post: BlogPostPreview): string {
  return (
    post.manualCover ||
    post.coverImage ||
    post.coverOg ||
    "/blog/default-cover.jpg"
  );
}

/* -------------------------------------------------------------
   HIGHLIGHT QUERY (подсветка совпадений)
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

interface BlogCardProps {
  post: BlogPostPreview;
  locale: Locale;
  index?: number;
  isMobile?: boolean;

  /** строка для подсветки совпадений */
  highlightQuery?: string;
}

export default function BlogCard({
  post,
  locale,
  index = 0,
  isMobile = false,
  highlightQuery,
}: BlogCardProps) {
  const localized = post.localeData[locale];
  const ui = blogUI[locale];
  const cover = getCover(post);

  const postHref = `/${locale}/blog/${post.slug}`;
  const categoryHref = `/${locale}/blog/category/${post.category}`;

  const formattedDate = new Date(post.date).toLocaleDateString(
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
      className="
        relative transform-gpu transition-transform duration-500
      "
    >
      {/* ----------------------------------------
          CARD BODY
      ---------------------------------------- */}
      <div
        className="
          group block rounded-3xl overflow-hidden relative
          bg-white/[0.03] border border-white/10
          backdrop-blur-2xl
          transition-all duration-700 ease-out
          flex flex-col h-full cursor-pointer
        "
      >
        {/* Плотная подложка, чтобы фон не пробивался */}
        <div className="absolute inset-0 rounded-3xl bg-black/60 pointer-events-none z-[0]" />

        {/* NEON OUTLINE + RUNNER — тот самый эффект, который пропал */}
        {!isMobile && (
          <div className="pointer-events-none absolute inset-0 rounded-3xl overflow-hidden z-[4]">
            {/* базовый мягкий контур */}
            <div className="absolute inset-0 rounded-3xl border border-[#00E2E2]/18" />

            {/* бегущий неоновый “лазер” */}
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

        {/* IMAGE */}
        <div
          className="
            relative w-full 
            h-40 sm:h-48 md:h-52 
            overflow-hidden rounded-t-3xl z-[1]
          "
        >
          {/* лёгкий градиент сверху */}
          {!isMobile && (
            <div
              className="
                absolute inset-0 rounded-t-3xl pointer-events-none
                bg-gradient-to-br from-[#00C2C2]/26 via-transparent to-[#008b8b]/22
                opacity-60 group-hover:opacity-80 transition-opacity duration-500
                mix-blend-screen
                z-[2]
              "
            />
          )}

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
              alt={localized.title}
              fill
              className="
                object-cover object-center
                transition-all duration-700
                saturate-[1.15] contrast-[1.08]
              "
            />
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
            group-hover:bg-[rgba(10,10,10,0.98)]
          "
        >
          {/* DATE */}
          <span className="text-xs text-neutral-500 mb-3">
            {formattedDate} · {post.readingTimeMinutes} {ui.article.minutes}
          </span>

          {/* CATEGORY */}
          <Link
            href={categoryHref}
            className="
              mb-3 inline-block
              text-[11px] uppercase tracking-wider
              text-[#00C2C2]/90
              border border-[#00C2C2]/40 rounded-full
              px-2 py-[2px]
              bg-[#00C2C2]/5
              hover:text-[#00E2E2]
              hover:border-[#00E2E2]/50
              transition-all
            "
          >
            {post.category}
          </Link>

          {/* TITLE (с подсветкой) */}
          <motion.div
            whileHover={
              isMobile
                ? undefined
                : {
                    x: 2,
                    transition: { duration: 0.35, ease: "easeOut" },
                  }
            }
          >
            <Link
              href={postHref}
              className="
                block
                text-xl font-semibold leading-snug text-white
                min-h-[58px] mb-4
                transition-colors duration-300
                group-hover:text-[#00E2E2]
              "
            >
              {highlightText(localized.title, highlightQuery)}
            </Link>
          </motion.div>

          {/* DESCRIPTION (с подсветкой) */}
          <p
            className="
              text-neutral-400 text-sm leading-relaxed
              min-h-[64px] mb-5
              line-clamp-3 md:line-clamp-none
            "
          >
            {highlightText(localized.description, highlightQuery)}
          </p>

          {/* TAGS */}
          <div className="flex flex-wrap gap-2 mb-6 min-h-[32px]">
            {post.tags.slice(0, 3).map((tag) => (
              <Link
                key={tag}
                href={`/${locale}/blog/tag/${tag}`}
                className="
                  h-[26px] px-3 rounded-full flex items-center
                  text-[11px] uppercase tracking-wide
                  border border-neutral-700/60 bg-neutral-900/70
                  text-neutral-400
                  hover:border-[#00C2C2]/40 hover:text-[#00C2C2]
                  transition-all duration-300
                "
              >
                #{tag}
              </Link>
            ))}
          </div>

          {/* FOOTER CTA */}
          <div className="mt-auto flex items-center justify-between">
            <motion.div
              whileHover={
                isMobile
                  ? undefined
                  : {
                      x: 3,
                      transition: { duration: 0.3, ease: "easeOut" },
                    }
              }
            >
              <Link
                href={postHref}
                className="
                  inline-flex items-center gap-1 text-[#00C2C2] text-sm
                  opacity-80 hover:opacity-100
                  transition-all duration-300
                "
              >
                {ui.article.read} →
              </Link>
            </motion.div>

            <span
              className="
                rounded-full border border-[#00C2C2]/40 bg-[#00C2C2]/10 
                px-3 py-1 text-[10px] uppercase tracking-wider text-[#00E2E2]
                shadow-[0_0_12px_rgba(0,194,194,0.25)]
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
