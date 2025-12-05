// src/components/blog/BlogArticleCard.tsx
"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import type { Locale } from "@/lib/i18n";
import type { BlogPostPreview } from "@/lib/blog/mockPosts";

export default function BlogArticleCard({
  post,
  locale,
  index = 0,
}: {
  post: BlogPostPreview;
  locale: Locale;
  index?: number;
}) {
  const href = `/${locale}/blog/${post.slug}`;
  const localized = post.localeData[locale];

  const formattedDate = new Date(post.date).toLocaleDateString(
    locale === "ru" ? "ru-RU" : locale === "bg" ? "bg-BG" : "en-US",
    { year: "numeric", month: "short", day: "numeric" }
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{
        duration: 0.55,
        ease: "easeOut",
        delay: index * 0.08,
      }}
    >
      <Link
        href={href}
        className="
          group relative block rounded-2xl overflow-hidden h-full
          bg-white/[0.05] border border-white/10 backdrop-blur-2xl
          shadow-[0_18px_40px_rgba(0,0,0,0.55)]
          transition-all duration-500 ease-out
          hover:shadow-[0_30px_80px_rgba(0,0,0,0.75)]
          hover:border-[#00C2C2]/50
          hover:-translate-y-[4px]
        "
      >
        {/* COVER */}
        <div className="relative w-full h-44 overflow-hidden rounded-t-2xl">
          {/* OG если есть */}
          {post.coverOg ? (
            <Image
              src={post.coverOg}
              alt={localized.title}
              fill
              className="
                object-cover
                transition-transform duration-700
                group-hover:scale-[1.06]
              "
            />
          ) : post.coverImage ? (
            <Image
              src={post.coverImage}
              alt={localized.title}
              fill
              className="
                object-cover
                transition-transform duration-700
                group-hover:scale-[1.06]
              "
            />
          ) : (
            <div className="w-full h-full bg-gradient-to-br from-[#0d0d0d] to-[#1a1a1a]" />
          )}
        </div>

        {/* CONTENT */}
        <div
          className="
            flex flex-col h-full p-6 
            bg-[rgba(8,8,8,0.88)] backdrop-blur-2xl
            transition-all duration-500 ease-out
            group-hover:-translate-y-[2px]
          "
        >
          {/* META */}
          <span className="text-xs text-neutral-500 mb-3 flex items-center gap-2">
            {formattedDate} · {post.readingTimeMinutes} min
          </span>

          {/* CATEGORY */}
          {post.category && (
            <span
              className="
                text-[11px] uppercase tracking-wide text-[#00C2C2]/80
                border border-[#00C2C2]/30 rounded-full px-2 py-0.5 mb-2
                inline-block
              "
            >
              {post.category}
            </span>
          )}

          {/* TITLE */}
          <h3
            className="
              text-xl font-semibold text-white leading-snug mb-4
              min-h-[56px] overflow-hidden
            "
          >
            {localized.title}
          </h3>

          {/* DESCRIPTION */}
          <p
            className="
              text-neutral-400 text-sm leading-relaxed
              min-h-[64px] overflow-hidden mb-5
            "
          >
            {localized.description}
          </p>

          {/* TAGS */}
          <div className="flex flex-wrap gap-2 mb-6 items-center min-h-[32px]">
            {post.tags.slice(0, 3).map((tag) => (
              <Link
                key={tag}
                href={`/${locale}/blog/tag/${tag}`}
                className="
                  flex items-center justify-center
                  h-[26px] px-3 rounded-full
                  border border-neutral-700/60 bg-neutral-900/70
                  text-[11px] uppercase tracking-wide text-neutral-400
                  hover:border-[#00C2C2]/40 hover:text-[#00C2C2]
                  transition-all duration-300
                "
              >
                #{tag}
              </Link>
            ))}
          </div>

          {/* CTA */}
          <div className="mt-auto flex items-center justify-between pt-2">
            <span
              className="
                inline-flex items-center gap-1 text-[#00C2C2] text-sm
                opacity-70 group-hover:opacity-100
                transition-all duration-300
                group-hover:translate-x-[3px]
              "
            >
              {locale === "ru"
                ? "Читать"
                : locale === "bg"
                ? "Прочети"
                : "Read"}{" "}
              →
            </span>

            <span
              className="
                rounded-full border border-[#00C2C2]/40 bg-[#00C2C2]/10 
                px-3 py-1 text-[10px] uppercase tracking-wide text-[#00E2E2]
                shadow-[0_0_12px_rgba(0,194,194,0.25)]
              "
            >
              Corebit Systems
            </span>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
