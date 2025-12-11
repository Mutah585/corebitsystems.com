// src/components/blog/BlogSection.tsx
"use client";

import { useEffect, useState } from "react";
import type { BlogPostPreview } from "@/lib/blog/mockPosts";
import type { Locale } from "@/lib/i18n";

import BlogCard from "@/components/blog/BlogCard";
import BlogCardSkeleton from "@/components/blog/BlogCardSkeleton";

interface BlogSectionProps {
  posts: BlogPostPreview[];
  locale: Locale;
  query?: string; // 👈 добавили сюда
}

export default function BlogSection({ posts, locale, query }: BlogSectionProps) {
  const [loaded, setLoaded] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  // Detect mobile (для выключения тяжелых hover-эффектов)
  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Skeleton delay
  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), 300);
    return () => clearTimeout(t);
  }, []);

  return (
    <section className="mt-14 px-4 sm:px-0">
      <div
        className="
          grid
          grid-cols-1 sm:grid-cols-2 lg:grid-cols-3
          gap-6 sm:gap-8 lg:gap-10
        "
      >
        {!loaded
          ? Array.from({ length: posts.length || 3 }).map((_, i) => (
              <BlogCardSkeleton key={i} />
            ))
          : posts.map((post, i) => (
              <BlogCard
                key={post.slug}
                post={post}
                locale={locale}
                index={i}
                isMobile={isMobile}
                highlightQuery={query} // 👈 вот здесь прокидываем
              />
            ))}
      </div>
    </section>
  );
}
