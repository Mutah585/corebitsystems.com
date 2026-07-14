"use client";

import React, { useLayoutEffect, useMemo, useRef, useState } from "react";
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
        </span>,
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

  const categorySlug = category?.slug ?? "uncategorized";
  const categoryName = category?.name ?? "Uncategorized";

  const postHref = `/${locale}/blog/${slug}`;
  const categoryHref = `/${locale}/blog/category/${categorySlug}`;

  const formattedDate = new Date(published).toLocaleDateString(
    locale === "ru" ? "ru-RU" : locale === "bg" ? "bg-BG" : "en-US",
    { year: "numeric", month: "short", day: "numeric" },
  );

  const coverSource = getCoverV3({
    manualCover: cover,
    coverImage: null,
    coverOg: null,
    category: categorySlug,
  });

  /* -------------------------------------------------------------
     TAG FIT (single row) + "+N"
  ------------------------------------------------------------- */
  const GAP_PX = 8; // gap-2
  const [visibleTagsCount, setVisibleTagsCount] = useState(() => Math.min(tags.length, 3));
  const tagsWrapRef = useRef<HTMLDivElement | null>(null);
  const measureRef = useRef<HTMLDivElement | null>(null);

  const maxToConsider = useMemo(() => Math.min(tags.length, 6), [tags.length]); // можно 3, но лучше 6: если вдруг влезет больше
  const consideredTags = useMemo(() => tags.slice(0, maxToConsider), [tags, maxToConsider]);

  useLayoutEffect(() => {
    const wrap = tagsWrapRef.current;
    const measure = measureRef.current;
    if (!wrap || !measure) return;

    const compute = () => {
      const available = wrap.clientWidth;
      if (!available) return;

      const items = Array.from(measure.querySelectorAll<HTMLElement>("[data-tag-pill]"));
      if (!items.length) {
        setVisibleTagsCount(0);
        return;
      }

      // Быстрый хелпер: сколько влезет, если нужно оставить место под "+N"
      const fitCount = (reservePlus: boolean) => {
        let used = 0;
        let count = 0;

        // Сначала считаем width для "+N" (если резервируем)
        let plusWidth = 0;
        if (reservePlus) {
          const plusEl = measure.querySelector<HTMLElement>("[data-plus-pill]");
          plusWidth = plusEl ? plusEl.offsetWidth : 0;
        }

        for (let i = 0; i < items.length; i++) {
          const w = items[i].offsetWidth;

          // gap добавляем перед элементом, кроме первого
          const nextUsed = used + (count > 0 ? GAP_PX : 0) + w;

          // если после добавления этого тега нам ещё надо разместить "+N"
          const needPlus = reservePlus && i < items.length - 1; // если ещё останутся скрытые
          const total = nextUsed + (needPlus ? GAP_PX + plusWidth : 0);

          if (total <= available) {
            used = nextUsed;
            count++;
          } else {
            break;
          }
        }

        return count;
      };

      // 1) пробуем уместить без "+N" (то есть все consideredTags)
      const allFit = fitCount(false);
      if (allFit >= items.length) {
        setVisibleTagsCount(items.length);
        return;
      }

      // 2) иначе — уместить с "+N"
      const withPlus = fitCount(true);
      setVisibleTagsCount(Math.max(1, withPlus)); // всегда хотя бы 1, если теги есть
    };

    compute();

    const ro = new ResizeObserver(() => compute());
    ro.observe(wrap);

    // На всякий случай: если шрифты догружаются/меняются метрики
    const t = window.setTimeout(compute, 50);

    return () => {
      ro.disconnect();
      window.clearTimeout(t);
    };
  }, [consideredTags, tags.length]);

  const visibleTags = consideredTags.slice(0, visibleTagsCount);
  const hiddenCount = Math.max(0, tags.length - visibleTagsCount);

  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.55, ease: "easeOut", delay: index * 0.08 }}
      className="group relative"
    >
      {!isMobile && (
        <div
          className="
            pointer-events-none
            absolute -inset-4 rounded-3xl
            opacity-0 group-hover:opacity-100
            transition-opacity duration-300
            blur-2xl
            bg-[radial-gradient(ellipse_at_center,rgba(0,194,194,0.35),transparent_65%)]
          "
        />
      )}

      <div
        className="
          relative z-[1]
          rounded-3xl overflow-hidden
          bg-white/[0.03] border border-white/10
          backdrop-blur-2xl
          flex flex-col
          h-[584px] sm:h-[600px] md:h-[616px]
          transition-transform transition-colors duration-300 ease-out
          hover:border-[#00C2C2]/40
          hover:scale-[1.03]
        "
      >
        {/* COVER */}
        <div className="relative w-full h-[200px] sm:h-[216px] md:h-[232px] overflow-hidden rounded-t-3xl">
          {!isMobile && (
            <div
              className="
                absolute inset-0 pointer-events-none
                bg-gradient-to-br from-[#00C2C2]/30 via-transparent to-[#008b8b]/25
                opacity-60 group-hover:opacity-90
                transition-opacity duration-300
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
            <div className="absolute inset-0" style={{ background: coverSource.value }} />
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

        {/* CONTENT */}
        <div
          className="
            relative z-[2]
            flex flex-col flex-1 p-6
            bg-[rgba(8,8,8,0.96)] backdrop-blur-xl
            border-t border-white/5
          "
        >
          {/* DATE + READING TIME (fixed slot) */}
          <span className="text-xs text-neutral-500 mb-3 h-[16px] leading-4">
            {formattedDate} · {readingTime} {ui.article.minutes}
          </span>

          {/* CATEGORY (fixed slot) */}
          <div className="mb-3 h-[22px]">
            {category ? (
              <Link
                href={categoryHref}
                className="
                  inline-flex h-[22px] items-center
                  text-[11px] uppercase tracking-wider
                  text-[#00C2C2]/90 border border-[#00C2C2]/40 rounded-full
                  px-2 bg-[#00C2C2]/5
                "
              >
                {categoryName}
              </Link>
            ) : (
              <span className="inline-block h-[22px]" />
            )}
          </div>

          {/* TITLE */}
          <Link
            href={postHref}
            className="
              block text-xl font-semibold text-white
              leading-[1.25] mb-4
              line-clamp-3
              h-[72px]
            "
          >
            {highlightText(title, highlightQuery)}
          </Link>

          {/* EXCERPT */}
          <p className="text-neutral-400 text-sm leading-[1.5] mb-5 line-clamp-3 h-[63px]">
            {highlightText(description, highlightQuery)}
          </p>

          {/* TAGS (fixed height, single row, fit + "+N") */}
          <div className="mb-6 h-[26px] overflow-hidden">
            <div ref={tagsWrapRef} className="flex flex-nowrap gap-2 overflow-hidden">
              {visibleTags.map((tag, i) => (
                <Link
                  key={`${tag.slug}-${i}`}
                  href={`/${locale}/blog/tag/${tag.slug}`}
                  className="
                    h-[26px] shrink-0 px-3 rounded-full flex items-center
                    text-[11px] uppercase tracking-wide
                    border border-neutral-700/60 bg-neutral-900/70 text-neutral-400
                  "
                >
                  #{tag.name}
                </Link>
              ))}

              {hiddenCount > 0 && (
                <span
                  className="
                    h-[26px] shrink-0 px-3 rounded-full flex items-center
                    text-[11px] uppercase tracking-wide
                    border border-neutral-700/60 bg-neutral-900/70 text-neutral-400
                  "
                  title={`${hiddenCount} more`}
                >
                  +{hiddenCount}
                </span>
              )}
            </div>

            {/* Hidden measurement row (no layout impact) */}
            <div
              ref={measureRef}
              className="absolute -left-[9999px] -top-[9999px] opacity-0 pointer-events-none"
            >
              <div className="flex flex-nowrap gap-2">
                {consideredTags.map((tag, i) => (
                  <span
                    key={`m-${tag.slug}-${i}`}
                    data-tag-pill
                    className="
                      h-[26px] shrink-0 px-3 rounded-full flex items-center
                      text-[11px] uppercase tracking-wide
                      border border-neutral-700/60 bg-neutral-900/70 text-neutral-400
                    "
                  >
                    #{tag.name}
                  </span>
                ))}
                <span
                  data-plus-pill
                  className="
                    h-[26px] shrink-0 px-3 rounded-full flex items-center
                    text-[11px] uppercase tracking-wide
                    border border-neutral-700/60 bg-neutral-900/70 text-neutral-400
                  "
                >
                  +99
                </span>
              </div>
            </div>
          </div>

          {/* FOOTER */}
          <div className="mt-auto flex items-center justify-between h-[32px]">
            <Link
              href={postHref}
              aria-label={
                locale === "ru"
                  ? `Читать подробнее о "${title}"`
                  : locale === "bg"
                  ? `Прочети повече за "${title}"`
                  : `Read more about "${title}"`
              }
              className="
                text-[#00C2C2] text-sm
                opacity-80 group-hover:opacity-100
                transition-opacity duration-300
              "
            >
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