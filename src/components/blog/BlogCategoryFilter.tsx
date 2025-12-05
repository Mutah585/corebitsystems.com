// src/components/blog/BlogCategoryFilter.tsx
"use client";

import { useRouter, useSearchParams } from "next/navigation";

export default function BlogCategoryFilter({
  categories,
  activeCategory,
  locale,
}: {
  categories: string[];
  activeCategory: string | null;
  locale: string;
}) {
  const router = useRouter();
  const params = useSearchParams();

  const handleClick = (category: string | null) => {
    const query = new URLSearchParams(params.toString());
    if (category) query.set("category", category);
    else query.delete("category");

    router.push(`/${locale}/blog?${query.toString()}`);
  };

  return (
    <div className="flex gap-3 mb-12 flex-wrap">
      {/* ALL */}
      <button
        onClick={() => handleClick(null)}
        className={`
          px-4 py-2 rounded-full text-sm border transition-all duration-300
          ${
            activeCategory
              ? "border-neutral-700 text-neutral-400 hover:border-[#00C2C2]/40 hover:text-[#00C2C2]"
              : "border-[#00C2C2] bg-[#00C2C2]/10 text-[#00C2C2] shadow-[0_0_12px_rgba(0,194,194,0.25)]"
          }
        `}
      >
        All
      </button>

      {categories.map((cat) => {
        const isActive = activeCategory === cat;
        return (
          <button
            key={cat}
            onClick={() => handleClick(cat)}
            className={`
              px-4 py-2 rounded-full text-sm border transition-all duration-300
              ${
                isActive
                  ? "border-[#00C2C2] bg-[#00C2C2]/10 text-[#00C2C2] shadow-[0_0_12px_rgba(0,194,194,0.25)]"
                  : "border-neutral-700 text-neutral-400 hover:border-[#00C2C2]/40 hover:text-[#00C2C2]"
              }
            `}
          >
            {cat}
          </button>
        );
      })}
    </div>
  );
}
