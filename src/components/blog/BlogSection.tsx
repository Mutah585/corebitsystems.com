// src/components/blog/BlogSection.tsx
"use client";

import { useEffect, useState } from "react";
import type { Locale } from "@/lib/i18n";
import type { BlogPostPreview } from "@/types/blog";

import BlogCard from "@/components/blog/BlogCard";

interface BlogSectionProps {
  posts: BlogPostPreview[];
  locale: Locale;
  query?: string;
}

export default function BlogSection({
  posts,
  locale,
  query,
}: BlogSectionProps) {
  // 👇 SSR-safe: совпадает на сервере и первом client render
  const [isMobile, setIsMobile] = useState<boolean | null>(null);

  /* -----------------------------------------------------
   * Detect mobile (client-only enhancement)
   * --------------------------------------------------- */
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  /* -----------------------------------------------------
   * Empty state (SSR-safe)
   * --------------------------------------------------- */
  if (!posts.length) {
    return (
      <section className="mt-14 px-4 sm:px-0">
        <div className="text-center text-neutral-400 py-24">
          {locale === "ru"
            ? "Статей не найдено"
            : locale === "bg"
            ? "Няма намерени статии"
            : "No articles found"}
        </div>
      </section>
    );
  }

  return (
    <section
      className="mt-14 px-4 sm:px-0"
      itemScope
      itemType="https://schema.org/ItemList"
    >
      <div
        className="
          grid
          grid-cols-1 sm:grid-cols-2 lg:grid-cols-3
          gap-6 sm:gap-8 lg:gap-10
        "
      >
        {posts.map((post, i) => (
          <div
            key={post.slug}
            itemProp="itemListElement"
            itemScope
            itemType="https://schema.org/ListItem"
          >
            <meta itemProp="position" content={String(i + 1)} />
            <meta
              itemProp="url"
              content={`/${locale}/blog/${post.slug}`}
            />

            <BlogCard
              post={post}
              locale={locale}
              index={i}
              isMobile={isMobile ?? false} // 👈 ключевой момент
              highlightQuery={query}
            />
          </div>
        ))}
      </div>
    </section>
  );
}
