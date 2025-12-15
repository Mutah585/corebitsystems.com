// src/components/blog/HomeBlogSection.tsx
"use client";

import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

import BlogSection from "@/components/blog/BlogSection";
import type { BlogPostPreview } from "@/lib/blog/mockPosts";
import type { Locale } from "@/lib/i18n";
import { blogUI } from "@/components/blog/blogUI";

interface HomeBlogSectionProps {
  posts: BlogPostPreview[];
  locale: Locale;
}

export default function HomeBlogSection({ posts, locale }: HomeBlogSectionProps) {
  const ui = blogUI[locale].section;
  const sectionRef = useRef<HTMLDivElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [40, -8]);
  const opacity = useTransform(scrollYProgress, [0, 0.25, 1], [0, 1, 1]);

  const blogHref = `/${locale}/blog`;

  return (
    <section className="relative py-28">
      {/* PARALLAX LAYER */}
      <motion.div
        ref={sectionRef}
        style={{ y, opacity }}
        className="max-w-7xl mx-auto px-6 lg:px-8"
      >
        {/* HEADER */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55, ease: "easeOut" }}
          className="mb-16 flex flex-col md:flex-row justify-between items-start gap-8"
        >
          <div>
            <h2
              className="
                text-5xl md:text-6xl font-light tracking-tight 
                text-[#00C2C2] drop-shadow-[0_0_12px_#00C2C230]
              "
            >
              {ui.title}
            </h2>

            <p className="text-neutral-300 text-lg max-w-xl leading-relaxed mt-4 opacity-90">
              {ui.subtitle}
            </p>
          </div>

          {/* VIEW ALL ARTICLES */}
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
            {ui.viewAllLabel}
            <span className="transition-transform group-hover:translate-x-1">↗</span>
          </Link>
        </motion.div>

        {/* BLOG GRID */}
        <BlogSection posts={posts} locale={locale} />

        {/* MICRO CONTEXT — blog philosophy (NOT a CTA) */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="mt-14 flex justify-center"
        >
          <p className="text-sm text-neutral-400 max-w-xl text-center leading-relaxed">
            {ui.contextNote}
          </p>
        </motion.div>
      </motion.div>
    </section>
  );
}
