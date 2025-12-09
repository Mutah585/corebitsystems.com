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
  const [isMobile, setIsMobile] = useState(false);

  /* --------------------------------------------
     Detect mobile (disable 3D / heavy hover)
  -------------------------------------------- */
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768); // md breakpoint
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  /* Skeleton delay */
  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), 300);
    return () => clearTimeout(t);
  }, []);

  if (!posts.length) {
    const emptyText = {
      ru: {
        title: "Пока нет статей",
        desc: "Мы уже работаем над контентом — скоро здесь появятся новые публикации.",
        btn: "Вернуться назад",
      },
      en: {
        title: "No posts yet",
        desc: "We're working on new content — fresh articles will appear here soon.",
        btn: "Go back",
      },
      bg: {
        title: "Все още няма статии",
        desc: "Работим по ново съдържание — скоро тук ще има интересни публикации.",
        btn: "Назад",
      },
    };

    const t = emptyText[locale];

    return (
      <section className="mt-20 flex flex-col items-center px-4">
        <div
          className="
          w-full max-w-md rounded-3xl
          bg-white/[0.03] backdrop-blur-2xl
          border border-white/10
          shadow-[0_18px_40px_rgba(0,0,0,0.55)]
          px-8 py-12 text-center
          animate-slide-up
        "
        >
          {/* ICON */}
          <div
            className="
            mx-auto mb-6 w-16 h-16 rounded-full
            bg-[#00C2C2]/10 border border-[#00C2C2]/30
            flex items-center justify-center
            shadow-[0_0_18px_rgba(0,226,226,0.2)]
          "
          >
            <div className="w-6 h-6 border-2 border-[#00E2E2] rounded-xl rotate-45"></div>
          </div>

          {/* TITLE */}
          <h3 className="text-2xl text-white font-light mb-4">{t.title}</h3>

          {/* DESCRIPTION */}
          <p className="text-neutral-400 text-sm leading-relaxed mb-8">
            {t.desc}
          </p>

          {/* BUTTON */}
          <a
            href="#"
            onClick={() => history.back()}
            className="
            inline-flex items-center gap-2 px-5 py-2.5
            rounded-full border border-[#00C2C2]/40
            bg-[#00C2C2]/10 text-[#00E2E2]
            hover:bg-[#00C2C2]/20 hover:border-[#00E2E2]/50
            transition-all duration-300
            text-sm tracking-wide
            shadow-[0_0_12px_rgba(0,194,194,0.25)]
          "
          >
            ← {t.btn}
          </a>
        </div>
      </section>
    );
  }

  return (
    <section className="mt-14 px-4 sm:px-0">
      
      {/* POSTS GRID — адаптив */}
      <div
        className="
          grid
          grid-cols-1
          sm:grid-cols-2
          lg:grid-cols-3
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
              />
            ))}
      </div>
    </section>
  );
}
