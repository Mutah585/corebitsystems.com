// src/components/blog/BlogSection.tsx
"use client";

import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";

import SectionWrapper from "@/components/layout/SectionWrapper";
import BlogArticleCard from "@/components/blog/BlogArticleCard";

import type { BlogPostPreview } from "@/lib/blog/mockPosts";
import type { Locale } from "@/lib/i18n";

/* --------------------------------------------------------
 * Skeleton shimmer card
 * ------------------------------------------------------ */
function SkeletonCard() {
  return (
    <div
      className="
        rounded-2xl overflow-hidden
        bg-white/[0.05] border border-white/10 backdrop-blur-2xl
        shadow-[0_18px_40px_rgba(0,0,0,0.45)]
        animate-pulse
      "
    >
      {/* shimmer cover */}
      <div className="h-44 bg-gradient-to-r from-[#0f0f0f] via-[#1a1a1a] to-[#0f0f0f] animate-shimmer" />

      <div className="p-6 space-y-4">
        <div className="h-3 w-24 bg-white/10 rounded-md" />
        <div className="h-4 w-full bg-white/10 rounded-md" />
        <div className="h-4 w-5/6 bg-white/10 rounded-md" />
        <div className="flex gap-2 mt-3">
          <div className="h-6 w-16 bg-white/10 rounded-full" />
          <div className="h-6 w-16 bg-white/10 rounded-full" />
        </div>
        <div className="h-4 w-20 bg-white/10 rounded-md mt-4" />
      </div>
    </div>
  );
}

/* --------------------------------------------------------
 * Props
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
  const [loaded, setLoaded] = useState(false);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [40, -8]);
  const opacity = useTransform(scrollYProgress, [0, 0.25, 1], [0, 1, 1]);

  /* Simulate loading for skeletons */
  useEffect(() => {
    const timer = setTimeout(() => setLoaded(true), 400);
    return () => clearTimeout(timer);
  }, []);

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
              border border-[#00C2C2]/30 bg-[rgba(10,10,10,0.9)]
              backdrop-blur-xl text-[#00C2C2] text-sm font-medium
              transition-all duration-300
              hover:border-[#00C2C2]/60 hover:bg-[rgba(12,12,12,0.95)]
            "
          >
            {viewAll}
            <span className="transition-transform group-hover:translate-x-1">↗</span>
          </Link>
        </motion.div>

        {/* GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {!loaded
            ? /* Skeleton placeholders */
              Array.from({ length: posts.length }).map((_, i) => (
                <SkeletonCard key={i} />
              ))
            : /* Real cards */
              posts.map((post, i) => (
                <BlogArticleCard key={post.slug} post={post} locale={locale} index={i} />
              ))}
        </div>
      </motion.div>
    </SectionWrapper>
  );
}
