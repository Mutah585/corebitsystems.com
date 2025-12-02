// src/components/blog/BlogSection.tsx
"use client";

import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import SectionWrapper from "@/components/layout/SectionWrapper";
import type { BlogPostPreview } from "@/lib/blog/mockPosts";
import type { Locale } from "@/lib/i18n";

/* --------------------------------------------------------
 * Types
 * ------------------------------------------------------ */
interface BlogSectionProps {
  posts: BlogPostPreview[];
  locale: Locale;
}

/* --------------------------------------------------------
 * Component
 * ------------------------------------------------------ */
export default function BlogSection({ posts, locale }: BlogSectionProps) {
  const sectionRef = useRef<HTMLDivElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [40, -8]);
  const opacity = useTransform(scrollYProgress, [0, 0.25, 1], [0, 1, 1]);

  if (!posts.length) return null;

  const title =
    locale === "ru"
      ? "Блог и инсайты"
      : locale === "bg"
      ? "Блог и идеи"
      : "Blog & Insights";

  const subtitle =
    locale === "ru"
      ? "Практика, кейсы и технологии, с которыми мы создаём цифровые продукты."
      : locale === "bg"
      ? "Практики, казуси и технологии, с които изграждаме дигитални решения."
      : "Case studies, principles and technology behind the products we build.";

  const viewAll =
    locale === "ru"
      ? "Перейти в блог"
      : locale === "bg"
      ? "Виж всички статии"
      : "View all";

  const blogHref = `/${locale}/blog`;

  return (
    <SectionWrapper parallax overlayOpacity={0.22} className="py-28">
      <motion.div
        ref={sectionRef}
        style={{ y, opacity }}
        className="max-w-7xl mx-auto px-6 lg:px-8"
      >
        {/* HEADER */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: "easeOut" }}
          className="mb-20 flex flex-col md:flex-row justify-between items-start gap-8"
        >
          <div>
            <h2 className="text-5xl md:text-6xl font-light tracking-tight text-[#00C2C2] drop-shadow-[0_0_12px_#00C2C230]">
              {title}
            </h2>

            <p className="text-neutral-300 text-lg max-w-xl leading-relaxed mt-4 opacity-90">
              {subtitle}
            </p>
          </div>

          <Link
            href={blogHref}
            className="
              group inline-flex items-center gap-2 px-6 py-3 rounded-full
              border border-[#00C2C2]/30
              bg-[rgba(10,10,10,0.9)]
              backdrop-blur-xl
              text-[#00C2C2] text-sm font-medium
              transition-all duration-300
              hover:border-[#00C2C2]/60
              hover:bg-[rgba(12,12,12,0.95)]
            "
          >
            {viewAll}
            <span className="transition-transform group-hover:translate-x-1">↗</span>
          </Link>
        </motion.div>

        {/* GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {posts.map((post, i) => (
            <motion.div
              key={post.slug}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.45,
                delay: i * 0.06,
                ease: "easeOut",
              }}
            >
              <ArticleCard post={post} locale={locale} />
            </motion.div>
          ))}
        </div>
      </motion.div>
    </SectionWrapper>
  );
}

/* --------------------------------------------------------
 * Article Card
 * ------------------------------------------------------ */
function ArticleCard({
  post,
  locale,
}: {
  post: BlogPostPreview;
  locale: Locale;
}) {
  const href = `/${locale}/blog/${post.slug}`;
  const localized = post.localeData[locale];

  const formattedDate = new Date(post.date).toLocaleDateString(
    locale === "ru" ? "ru-RU" : locale === "bg" ? "bg-BG" : "en-US",
    { year: "numeric", month: "short", day: "numeric" }
  );

  return (
    <Link
      href={href}
      className="
        group relative block rounded-2xl h-full p-[1px] overflow-hidden
        bg-[rgba(255,255,255,0.05)]
        border border-white/[0.06]
        backdrop-blur-xl
        shadow-[0_20px_55px_rgba(0,0,0,0.65)]
        hover:border-[#00C2C2]/45
        hover:shadow-[0_28px_80px_rgba(0,0,0,0.85)]
        transition-all duration-400
      "
    >
      <div className="rounded-2xl bg-[rgba(5,5,5,0.9)] p-6 backdrop-blur-2xl flex flex-col h-full">

        {/* DATE */}
        <span className="text-xs text-neutral-500 mb-3">
          {formattedDate} · {post.readingTimeMinutes} min
        </span>

        {/* TITLE */}
        <h3 className="text-xl font-semibold text-white leading-snug mb-4">
          {localized.title}
        </h3>

        {/* DESCRIPTION */}
        <p className="text-neutral-400 text-sm leading-relaxed mb-6">
          {localized.description}
        </p>

        {/* TAGS */}
        {post.tags.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-6">
            {post.tags.slice(0, 3).map((tag) => (
              <span
                key={tag}
                className="
                  flex items-center
                  rounded-full border border-neutral-700/60
                  bg-neutral-900/70 h-[28px]
                  px-3 text-[11px] uppercase tracking-wide text-neutral-400
                "
              >
                {tag}
              </span>
            ))}
          </div>
        )}

        {/* CTA */}
        <div className="mt-auto flex items-center justify-between pt-2">
          <span className="inline-flex items-center gap-1 text-[#00C2C2] text-sm">
            {locale === "ru" ? "Читать" : locale === "bg" ? "Прочети" : "Read"} →
          </span>

          <span className="rounded-full border border-[#00C2C2]/40 bg-[#00C2C2]/10 px-3 py-1 text-[10px] uppercase tracking-wide text-[#00E2E2]">
            Corebit Systems
          </span>
        </div>
      </div>
    </Link>
  );
}
