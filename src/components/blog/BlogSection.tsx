// src/components/blog/BlogSection.tsx
"use client";

import { useEffect, useState } from "react";
import type { BlogPostPreview } from "@/lib/blog/mockPosts";
import type { Locale } from "@/lib/i18n";

import BlogCard from "@/components/blog/BlogCard";
import BlogCardSkeleton from "@/components/blog/BlogCardSkeleton";

interface BlogSectionProps {
  posts: BlogPostPreview[]; // ← единый формат, нормализованный заранее
  locale: Locale;
  query?: string;
}

export default function BlogSection({ posts, locale, query }: BlogSectionProps) {
  const [loaded, setLoaded] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  /* -----------------------------------------------------
   * Detect mobile
   * --------------------------------------------------- */
  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  /* -----------------------------------------------------
   * Skeleton delay
   * --------------------------------------------------- */
  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), 300);
    return () => clearTimeout(t);
  }, []);

  /* -----------------------------------------------------
   * JSON-LD
   * --------------------------------------------------- */
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: posts.map((post, i) => ({
      "@type": "ListItem",
      position: i + 1,
      url: `/${locale}/blog/${post.slug}`,
      name: post.localeData[locale]?.title ?? post.slug,
    })),
  };

  return (
    <section
      className="mt-14 px-4 sm:px-0"
      itemScope
      itemType="https://schema.org/ItemList"
    >
      {/* JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div
        className="
          grid
          grid-cols-1 sm:grid-cols-2 lg:grid-cols-3
          gap-6 sm:gap-8 lg:gap-10
        "
      >
        {!loaded
          ? Array.from({ length: posts.length || 3 }).map((_, i) => (
              <div
                key={i}
                itemProp="itemListElement"
                itemScope
                itemType="https://schema.org/ListItem"
              >
                <BlogCardSkeleton />
                <meta itemProp="position" content={String(i + 1)} />
              </div>
            ))
          : posts.map((post, i) => (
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
                  isMobile={isMobile}
                  highlightQuery={query}
                />
              </div>
            ))}
      </div>
    </section>
  );
}
