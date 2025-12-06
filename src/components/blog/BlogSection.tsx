"use client";

import { useEffect, useState } from "react";
import type { BlogPostPreview } from "@/lib/blog/mockPosts";
import type { Locale } from "@/lib/i18n";
import BlogCard from "@/components/blog/BlogCard";

/* Skeleton для красивой загрузки */
function SkeletonCard() {
  return (
    <div
      className="
        rounded-2xl overflow-hidden
        bg-white/[0.05] border border-white/10 backdrop-blur-2xl
        shadow-[0_18px_40px_rgba(0,0,0,0.45)]
        animate-pulse
        h-[380px] flex flex-col
      "
    >
      <div className="h-44 w-full bg-white/[0.06] shimmer" />

      <div className="p-6 flex flex-col gap-4 flex-grow">
        <div className="w-24 h-3 bg-white/[0.08] rounded shimmer" />
        <div className="w-full h-4 bg-white/[0.08] rounded shimmer" />
        <div className="w-3/4 h-4 bg-white/[0.08] rounded shimmer" />

        <div className="mt-auto flex justify-between">
          <div className="w-20 h-4 bg-white/[0.08] rounded shimmer" />
          <div className="w-16 h-4 bg-white/[0.08] rounded shimmer" />
        </div>
      </div>
    </div>
  );
}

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
              <SkeletonCard key={i} />
            ))
          : posts.map((post, i) => (
              <BlogCard key={post.slug} post={post} locale={locale} index={i} />
            ))}
      </div>
    </section>
  );
}
