"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import type { BlogSectionDictionary } from "@/types/i18n";
import type { BlogCategory } from "@/types/blog-taxonomy";
import type { Locale } from "@/lib/i18n";

interface BlogCategoryFilterProps {
  categories: BlogCategory[];
  activeCategory: string | null; // slug
  locale: Locale;
  dict: BlogSectionDictionary;
}

export default function BlogCategoryFilter({
  categories,
  activeCategory,
  locale,
  dict,
}: BlogCategoryFilterProps) {
  const router = useRouter();
  const params = useSearchParams();

  const handleClick = (categorySlug: string | null) => {
    const query = new URLSearchParams(params.toString());

    if (categorySlug) query.set("category", categorySlug);
    else query.delete("category");

    const qs = query.toString();
    router.push(`/${locale}/blog${qs ? `?${qs}` : ""}`);
  };

  return (
    <div
      className="
        flex flex-wrap items-center justify-between mb-16
        gap-4
      "
    >
      {/* ---------- LEFT: CATEGORY BUTTONS ---------- */}
      <div className="flex flex-wrap gap-3">
        {/* ALL */}
        <button
          onClick={() => handleClick(null)}
          className={`
            px-5 py-[9px] rounded-full text-sm font-medium tracking-wide
            transition-all duration-300 relative backdrop-blur-md

            ${
              !activeCategory
                ? "border border-[#00C2C2]/50 bg-[#00C2C2]/10 text-[#00E2E2] shadow-[0_0_16px_rgba(0,194,194,0.35)]"
                : "border border-neutral-700 text-neutral-400 hover:border-[#00C2C2]/50 hover:text-[#00C2C2]"
            }

            hover:-translate-y-[2px]
          `}
        >
          {dict.all}
        </button>

        {/* CATEGORY BUTTONS */}
        {categories.map((cat) => {
          const isActive = activeCategory === cat.slug;

          return (
            <button
              key={cat.slug}
              onClick={() => handleClick(cat.slug)}
              className={`
                px-5 py-[9px] rounded-full text-sm font-medium tracking-wide
                transition-all duration-300 relative backdrop-blur-md

                ${
                  isActive
                    ? "border border-[#00C2C2]/50 bg-[#00C2C2]/10 text-[#00E2E2] shadow-[0_0_16px_rgba(0,194,194,0.35)]"
                    : "border border-neutral-700 text-neutral-400 hover:border-[#00C2C2]/50 hover:text-[#00C2C2]"
                }

                hover:-translate-y-[2px]
              `}
            >
              {cat.title}
            </button>
          );
        })}
      </div>

      {/* ---------- RIGHT: VIEW ALL TAGS BUTTON ---------- */}
      <Link
        href={`/${locale}/blog/tags`}
        className="
          group relative px-6 py-[10px] rounded-full text-sm font-medium
          text-neutral-300 hover:text-[#00E2E2]
          border border-neutral-700 hover:border-[#00C2C2]/50
          bg-white/[0.02] backdrop-blur-xl
          transition-all duration-700 overflow-hidden

          hover:-translate-y-[2px]
          [transform-style:preserve-3d]
          hover:[transform:perspective(1100px)_rotateX(4deg)_rotateY(4deg)]
        "
      >
        {/* Shine sweep */}
        <span
          className="
            absolute inset-0 pointer-events-none
            bg-gradient-to-br from-white/5 via-transparent to-transparent
            opacity-0 group-hover:opacity-30
            transition duration-700
          "
        />

        {/* Glow frame */}
        <span
          className="
            absolute -inset-px rounded-full border border-[#00C2C2]/30
            opacity-0 group-hover:opacity-100 transition duration-[900ms]
          "
        />

        {/* Text */}
        <span className="relative z-10 flex items-center gap-1">
          {dict.allTags} →
        </span>
      </Link>
    </div>
  );
}
