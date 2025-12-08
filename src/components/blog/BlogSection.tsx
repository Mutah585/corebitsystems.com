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
}

export default function BlogSection({ posts, locale }: BlogSectionProps) {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), 300);
    return () => clearTimeout(t);
  }, []);

  if (!posts.length) return null;

  return (
    <section className="mt-10">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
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
              />
            ))}
      </div>
    </section>
  );
}
