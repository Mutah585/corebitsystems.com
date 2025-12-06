"use client";

import Link from "next/link";
import Image from "next/image";
import { motion, useMotionValue, useTransform } from "framer-motion";

import type { Locale } from "@/lib/i18n";
import type { BlogPostPreview } from "@/lib/blog/mockPosts";
import { blogUI } from "@/components/blog/blogUI";

/** Унифицированная логика cover (как в ArticlePage) */
function getCover(post: BlogPostPreview): string {
  return (
    post.manualCover ||
    post.coverImage ||
    post.coverOg ||
    "/blog/default-cover.jpg"
  );
}

interface BlogCardProps {
  post: BlogPostPreview;
  locale: Locale;
  index?: number;
}

export default function BlogCard({ post, locale, index = 0 }: BlogCardProps) {
  const localized = post.localeData[locale];
  const ui = blogUI[locale];
  const cover = getCover(post);

  const postHref = `/${locale}/blog/${post.slug}`;
  const categoryHref = `/${locale}/blog/category/${post.category}`;

  const formattedDate = new Date(post.date).toLocaleDateString(
    locale === "ru" ? "ru-RU" : locale === "bg" ? "bg-BG" : "en-US",
    { year: "numeric", month: "short", day: "numeric" }
  );

  /* ----------------------------------------------
      3D Tilt Motion
  ---------------------------------------------- */
  const mvX = useMotionValue(0);
  const mvY = useMotionValue(0);

  const rotateX = useTransform(mvY, [-60, 60], [10, -10]);
  const rotateY = useTransform(mvX, [-60, 60], [-10, 10]);
  const cardScale = useTransform(mvX, [-40, 40], [1.01, 1.01]);
  const imageScale = useTransform(mvX, [-40, 40], [1.06, 1.06]);

  const onMove = (e: React.MouseEvent) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mvX.set(e.clientX - (rect.left + rect.width / 2));
    mvY.set(e.clientY - (rect.top + rect.height / 2));
  };

  const onLeave = () => {
    mvX.set(0);
    mvY.set(0);
  };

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
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={{ rotateX, rotateY, scale: cardScale }}
      className="relative transform-gpu transition-all duration-500"
    >
      <div
        className="
          group block rounded-3xl overflow-hidden relative
          bg-white/[0.03] border border-white/10
          backdrop-blur-2xl
          shadow-[0_18px_40px_rgba(0,0,0,0.55)]
          transition-all duration-700 ease-out
          hover:shadow-[0_28px_80px_rgba(0,0,0,0.85)]
          flex flex-col h-full
          cursor-pointer
        "
      >
        {/* IMAGE WRAPPER */}
        <div className="relative w-full h-52 overflow-hidden rounded-t-3xl">

          {/* Neon gradient overlay */}
          <div
            className="
              absolute inset-0 rounded-t-3xl pointer-events-none
              bg-gradient-to-br from-[#00C2C2]/30 via-transparent to-[#008b8b]/20
              opacity-40 group-hover:opacity-60 transition-opacity duration-500
              mix-blend-screen
            "
          />

          {/* Cover image */}
          <motion.div className="w-full h-full" style={{ scale: imageScale }}>
            <Image
              src={cover}
              alt={localized.title}
              fill
              className="
                object-cover object-center
                transition-all duration-700
                group-hover:scale-[1.12]
                saturate-[1.15] contrast-[1.1]
              "
            />
          </motion.div>

          <div
            className="
              absolute inset-0 bg-gradient-to-t
              from-black/60 via-black/10 to-transparent
              pointer-events-none
            "
          />
        </div>

        {/* CONTENT */}
        <div
          className="
            flex flex-col flex-1 p-6
            bg-[rgba(8,8,8,0.9)] backdrop-blur-xl
            border-t border-white/5
            transition-all duration-500
            group-hover:bg-[rgba(12,12,12,0.95)]
          "
        >
          {/* DATE */}
          <span className="text-xs text-neutral-500 mb-3">
            {formattedDate} · {post.readingTimeMinutes} {ui.article.minutes}
          </span>

          {/* CATEGORY — clickable */}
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
              hover:border-[#00E2E2]/40
              transition-all
            "
          >
            {post.category}
          </Link>

          {/* TITLE — main CTA */}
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
            {localized.title}
          </Link>

          {/* DESCRIPTION */}
          <p
            className="
              text-neutral-400 text-sm leading-relaxed
              min-h-[64px] mb-5
            "
          >
            {localized.description}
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
            <Link
              href={postHref}
              className="
                inline-flex items-center gap-1 text-[#00C2C2] text-sm
                opacity-80 hover:opacity-100
                transition-all duration-300
                hover:translate-x-[3px]
              "
            >
              {ui.article.read} →
            </Link>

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
