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
    <div
      className="
        flex gap-3 flex-wrap mb-16
        relative
      "
    >
      {/* ALL */}
      <button
        onClick={() => handleClick(null)}
        className={`
          px-5 py-[9px] rounded-full text-sm font-medium tracking-wide
          transition-all duration-300 relative
          backdrop-blur-md

          ${
            !activeCategory
              ? "border border-[#00C2C2]/50 bg-[#00C2C2]/10 text-[#00E2E2] shadow-[0_0_16px_rgba(0,194,194,0.35)]"
              : "border border-neutral-700 text-neutral-400 hover:border-[#00C2C2]/50 hover:text-[#00C2C2]"
          }

          hover:-translate-y-[2px]
        `}
      >
        All
      </button>

      {/* CATEGORY BUTTONS */}
      {categories.map((cat) => {
        const isActive = activeCategory === cat;

        return (
          <button
            key={cat}
            onClick={() => handleClick(cat)}
            className={`
              px-5 py-[9px] rounded-full text-sm font-medium tracking-wide
              transition-all duration-300 relative
              backdrop-blur-md

              ${
                isActive
                  ? "border border-[#00C2C2]/50 bg-[#00C2C2]/10 text-[#00E2E2] shadow-[0_0_16px_rgba(0,194,194,0.35)]"
                  : "border border-neutral-700 text-neutral-400 hover:border-[#00C2C2]/50 hover:text-[#00C2C2]"
              }

              hover:-translate-y-[2px]
            `}
          >
            {cat}
          </button>
        );
      })}
    </div>
  );
}
