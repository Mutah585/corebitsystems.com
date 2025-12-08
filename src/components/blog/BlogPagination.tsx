// src/components/blog/BlogPagination.tsx
"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import type { Locale } from "@/lib/i18n";

interface BlogPaginationProps {
  locale: Locale;
  currentPage: number;
  totalPages: number;
  category?: string | null;
}

export default function BlogPagination({
  locale,
  currentPage,
  totalPages,
  category,
}: BlogPaginationProps) {
  if (totalPages <= 1) return null;

  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

  const buildHref = (page: number) => {
    const base = `/${locale}/blog`;
    const params = new URLSearchParams();

    if (page > 1) params.set("page", String(page));
    if (category) params.set("category", category);

    const qs = params.toString();
    return qs ? `${base}?${qs}` : base;
  };

  return (
    <motion.nav
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="mt-16 flex justify-center"
      aria-label="Blog pagination"
    >
      <div className="inline-flex items-center gap-2 rounded-full bg-black/40 backdrop-blur-xl px-2 py-2 border border-white/10">
        {pages.map((page) => {
          const isActive = page === currentPage;

          return (
            <Link
              key={page}
              href={buildHref(page)}
              className={`
                min-w-[40px] px-3 py-1.5 rounded-full text-sm text-center
                transition-all duration-300
                ${
                  isActive
                    ? "bg-[#00C2C2]/20 border border-[#00C2C2]/70 text-[#00E2E2] shadow-[0_0_18px_rgba(0,194,194,0.55)]"
                    : "text-neutral-300 border border-transparent hover:border-[#00C2C2]/60 hover:text-[#00E2E2] hover:bg-white/[0.03]"
                }
              `}
            >
              {page}
            </Link>
          );
        })}
      </div>
    </motion.nav>
  );
}
