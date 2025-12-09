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

/* -------------------------------------------------------------
   PURE FUNCTION — always outside
------------------------------------------------------------- */
function buildHref(locale: string, page: number, category?: string | null) {
  const params = new URLSearchParams();
  if (page > 1) params.set("page", String(page));
  if (category) params.set("category", category);

  return params.toString()
    ? `/${locale}/blog?${params}`
    : `/${locale}/blog`;
}

export default function BlogPagination({
  locale,
  currentPage,
  totalPages,
  category,
}: BlogPaginationProps) {

  /* -------------------------------------------------------------
     HOOKS — ALWAYS FIRST, ALWAYS EXECUTED
  ------------------------------------------------------------- */
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const pageRefs = useRef<Record<number, HTMLAnchorElement | null>>({});

  useEffect(() => {
    const box = scrollRef.current;
    if (!box) return;

    const active = pageRefs.current[currentPage];
    if (!active) return;

    // Auto-center active page on mobile
    const boxW = box.offsetWidth;
    const target = active.offsetLeft - boxW / 2 + active.offsetWidth / 2;

    box.scrollTo({
      left: Math.max(target, 0),
      behavior: "smooth",
    });
  }, [currentPage]);

  /* -------------------------------------------------------------
     EARLY EXIT — ONLY AFTER HOOKS
  ------------------------------------------------------------- */
  if (totalPages <= 1) {
    return null;
  }

  /* -------------------------------------------------------------
     DESKTOP PAGE LIST
  ------------------------------------------------------------- */
  const desktopPages = Array.from({ length: totalPages }, (_, i) => i + 1);

  /* -------------------------------------------------------------
     MOBILE PAGE LIST
  ------------------------------------------------------------- */
  let mobilePages: (number | "...")[] = [];

  if (totalPages <= 7) {
    mobilePages = desktopPages;
  } else {
    mobilePages.push(1);

    if (currentPage > 4) mobilePages.push("...");

    for (
      let p = Math.max(2, currentPage - 2);
      p <= Math.min(totalPages - 1, currentPage + 2);
      p++
    ) {
      mobilePages.push(p);
    }

    if (currentPage < totalPages - 3) mobilePages.push("...");

    mobilePages.push(totalPages);
  }

  const prev = currentPage > 1 ? currentPage - 1 : null;
  const next = currentPage < totalPages ? currentPage + 1 : null;

  /* -------------------------------------------------------------
     RENDER
  ------------------------------------------------------------- */
  return (
    <motion.nav
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="mt-12 flex justify-center w-full"
    >
      <div className="flex flex-col items-center w-full max-w-[1100px] px-4">

        {/* ---------------- DESKTOP ---------------- */}
        <div
          className="
            hidden md:flex items-center justify-center gap-2
            px-6 py-3 rounded-full
            bg-black/30 backdrop-blur-xl border border-white/10
            shadow-[0_8px_25px_rgba(0,0,0,0.4)]
            w-full
          "
        >
          {/* PREV */}
          {prev ? (
            <Link
              href={buildHref(locale, prev, category)}
              className="w-8 h-8 flex items-center justify-center rounded-full text-neutral-300 hover:text-[#00E2E2] hover:bg-white/10 transition"
            >
              ←
            </Link>
          ) : (
            <div className="w-8 h-8 opacity-20" />
          )}

          {/* PAGE NUMBERS */}
          <div className="flex items-center gap-2">
            {desktopPages.map((p) => {
              const isActive = p === currentPage;

              return (
                <Link
                  key={p}
                  href={buildHref(locale, p, category)}
                  className={`
                    min-w-[36px] h-9 px-3 flex items-center justify-center rounded-full text-sm transition-all
                    ${
                      isActive
                        ? "bg-[#00C2C2]/30 border border-[#00C2C2] text-[#00E2E2]"
                        : "text-neutral-300 hover:text-[#00E2E2] hover:bg-white/10"
                    }
                  `}
                >
                  {p}
                </Link>
              );
            })}
          </div>

          {/* NEXT */}
          {next ? (
            <Link
              href={buildHref(locale, next, category)}
              className="w-8 h-8 flex items-center justify-center rounded-full text-neutral-300 hover:text-[#00E2E2] hover:bg-white/10 transition"
            >
              →
            </Link>
          ) : (
            <div className="w-8 h-8 opacity-20" />
          )}
        </div>

        {/* ---------------- MOBILE ---------------- */}
        <div className="md:hidden w-full flex justify-center mt-6">
          <div
            ref={scrollRef}
            className="
              inline-flex items-center gap-3
              px-4 py-3 rounded-full
              bg-black/30 backdrop-blur-xl border border-white/10
              shadow-[0_8px_25px_rgba(0,0,0,0.4)]
              max-w-[90%]
              overflow-x-auto no-scrollbar whitespace-nowrap
            "
          >
            {/* PREV */}
            {prev ? (
              <Link
                href={buildHref(locale, prev, category)}
                className="w-8 h-8 flex items-center justify-center rounded-full text-neutral-300 hover:text-[#00E2E2] hover:bg-white/10 transition"
              >
                ←
              </Link>
            ) : (
              <div className="w-8 h-8 opacity-20" />
            )}

            {/* MOBILE PAGES */}
            {mobilePages.map((p, i) =>
              p === "..." ? (
                <span key={`dots-${i}`} className="text-neutral-500 px-1">
                  …
                </span>
              ) : (
                <Link
                  key={p}
                  href={buildHref(locale, p as number, category)}
                  ref={(el) => {
                    pageRefs.current[p as number] = el;
                  }}
                  className={`
                    min-w-[34px] h-9 px-3 flex items-center justify-center rounded-full text-sm
                    ${
                      p === currentPage
                        ? "bg-[#00C2C2]/30 border border-[#00C2C2] text-[#00E2E2]"
                        : "text-neutral-300 hover:text-[#00E2E2] hover:bg-white/10"
                    }
                  `}
                >
                  {p}
                </Link>
              )
            )}

            {/* NEXT */}
            {next ? (
              <Link
                href={buildHref(locale, next, category)}
                className="w-8 h-8 flex items-center justify-center rounded-full text-neutral-300 hover:text-[#00E2E2] hover:bg-white/10 transition"
              >
                →
              </Link>
            ) : (
              <div className="w-8 h-8 opacity-20" />
            )}
          </div>
        </div>
      </div>
    </motion.nav>
  );
}
