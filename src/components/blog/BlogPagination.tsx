"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { useEffect, useRef } from "react";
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
  
  /* -------------------------------
     HOOKS — ALWAYS FIRST
  -------------------------------- */
  const containerRef = useRef<HTMLDivElement | null>(null);
  const pageRefs = useRef<(HTMLAnchorElement | null)[]>([]);

  /* -------------------------------
     AUTO SCROLL TO ACTIVE PAGE
  -------------------------------- */
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const activeEl = container.querySelector(
      "[data-active='true']"
    ) as HTMLAnchorElement | null;

    if (!activeEl) return;

    const targetLeft =
      activeEl.offsetLeft -
      container.offsetWidth / 2 +
      activeEl.offsetWidth / 2;

    container.scrollTo({
      left: Math.max(targetLeft, 0),
      behavior: "smooth",
    });
  }, [currentPage]);

  /* -------------------------------
     EARLY RETURN — after hooks
  -------------------------------- */
  if (totalPages <= 1) return null;

  /* -------------------------------
     BUILD LINK
  -------------------------------- */
  const buildHref = (page: number) => {
    const params = new URLSearchParams();
    if (page > 1) params.set("page", String(page));
    if (category) params.set("category", category);

    const q = params.toString();
    return q ? `/${locale}/blog?${q}` : `/${locale}/blog`;
  };

  /* -------------------------------
     PAGINATION STRUCTURE
  -------------------------------- */
  const pages: (number | "...")[] = [];

  if (totalPages <= 7) {
    for (let i = 1; i <= totalPages; i++) pages.push(i);
  } else {
    pages.push(1);

    if (currentPage > 4) pages.push("...");

    for (
      let p = Math.max(2, currentPage - 2);
      p <= Math.min(totalPages - 1, currentPage + 2);
      p++
    ) {
      pages.push(p);
    }

    if (currentPage < totalPages - 3) pages.push("...");
    pages.push(totalPages);
  }

  const prev = currentPage > 1 ? currentPage - 1 : null;
  const next = currentPage < totalPages ? currentPage + 1 : null;

  /* -------------------------------
     FINAL JSX
  -------------------------------- */
  return (
    <motion.nav
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: "easeOut" }}
      className="mt-12 flex justify-center"
    >
      <div
        className="
          flex items-center gap-3
          px-4 py-3 rounded-2xl
          bg-black/30 backdrop-blur-xl
          border border-white/10
          shadow-[0_8px_25px_rgba(0,0,0,0.4)]
          max-w-[92%]
        "
      >
        {/* PREV BUTTON */}
        {prev ? (
          <Link href={buildHref(prev)} legacyBehavior>
            <a
              className="
                w-7 h-7 flex items-center justify-center
                rounded-full text-neutral-300
                hover:text-[#00E2E2] hover:bg-white/5 transition
              "
            >
              ←
            </a>
          </Link>
        ) : (
          <div className="w-7 h-7 opacity-20" />
        )}

        {/* SCROLLER */}
        <div className="relative overflow-hidden w-full">
          <div
            ref={containerRef}
            className="
              flex gap-2
              overflow-x-auto no-scrollbar
              px-2 bg-[rgba(0,0,0,0.001)]
            "
          >
            {pages.map((p, idx) => {
              if (p === "...") {
                return (
                  <span
                    key={`dots-${idx}`}
                    className="px-1 text-neutral-500 select-none"
                  >
                    …
                  </span>
                );
              }

              const page = p as number;
              const isActive = page === currentPage;

              return (
                <Link href={buildHref(page)} legacyBehavior key={page}>
                  <a
                    data-active={isActive ? "true" : "false"}
                    ref={(el) => {
                      pageRefs.current[page] = el;
                    }}
                    className={`
                      h-8 min-w-[32px]
                      px-2 flex items-center justify-center
                      text-center rounded-full text-sm
                      whitespace-nowrap transition-all duration-300

                      ${
                        isActive
                          ? "bg-[#00C2C2]/20 text-[#00E2E2] border border-[#00C2C2]/50 ring-1 ring-[#00C2C2]/40"
                          : "text-neutral-300 hover:text-[#00E2E2] hover:bg-white/[0.05]"
                      }
                    `}
                  >
                    {page}
                  </a>
                </Link>
              );
            })}
          </div>
        </div>

        {/* NEXT BUTTON */}
        {next ? (
          <Link href={buildHref(next)} legacyBehavior>
            <a
              className="
                w-7 h-7 flex items-center justify-center
                rounded-full text-neutral-300
                hover:text-[#00E2E2] hover:bg-white/5 transition
              "
            >
              →
            </a>
          </Link>
        ) : (
          <div className="w-7 h-7 opacity-20" />
        )}
      </div>
    </motion.nav>
  );
}
