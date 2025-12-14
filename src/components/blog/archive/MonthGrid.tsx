// src/components/blog/archive/MonthGrid.tsx
"use client";

import Link from "next/link";
import type { Locale } from "@/lib/i18n";
import type { BlogPostArchiveBase } from "@/lib/blog/types";

interface MonthGridProps {
  locale: Locale;
  year: string;
  grouped: Map<number, BlogPostArchiveBase[]>;
  fullNames: string[];
  activeMonth: number | null;
}

export function MonthGrid({
  locale,
  year,
  grouped,
  fullNames,
  activeMonth,
}: MonthGridProps) {
  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
      {fullNames.map((name, i) => {
        const month = i + 1;
        const posts = grouped.get(month) ?? [];
        const count = posts.length;
        const isActive = month === activeMonth;
        const isEmpty = count === 0;

        const href = `/${locale}/blog/archive/${year}/${String(month).padStart(
          2,
          "0"
        )}`;

        const CardContent = (
          <>
            {/* ─────────────────────────────────────────────
               STATIC BLUR LAYER (never animated)
            ───────────────────────────────────────────── */}
            <div className="absolute inset-0 pointer-events-none bg-white/[0.02] backdrop-blur-xl" />

            {/* ─────────────────────────────────────────────
               INTERACTIVE CARD (NO BLUR)
            ───────────────────────────────────────────── */}
            <div
              className={`
                relative p-7 h-full w-full rounded-[28px]
                border transition-all duration-500
                ${
                  isActive
                    ? "border-[#00C2C2]/80 bg-white/[0.05] shadow-[0_0_24px_#00C2C2]"
                    : isEmpty
                    ? "border-white/5 bg-white/[0.01]"
                    : "border-white/10 bg-white/[0.02] group-hover:border-[#00C2C2]/40 group-hover:bg-white/[0.03] group-hover:-translate-y-[4px]"
                }
              `}
            >
              {/* Inner glass highlight */}
              <div
                className={`
                  absolute inset-[1px] rounded-[27px] pointer-events-none
                  bg-gradient-to-br from-[#00C2C2]/20 via-transparent to-transparent
                  transition-opacity duration-500
                  ${
                    isActive
                      ? "opacity-30"
                      : isEmpty
                      ? "opacity-0"
                      : "opacity-0 group-hover:opacity-15"
                  }
                `}
              />

              {/* Soft shine */}
              <div
                className={`
                  absolute inset-0 rounded-[28px] pointer-events-none
                  bg-gradient-to-br from-white/10 via-transparent to-transparent
                  transition-opacity duration-500
                  ${
                    isActive
                      ? "opacity-35"
                      : isEmpty
                      ? "opacity-0"
                      : "opacity-0 group-hover:opacity-20"
                  }
                `}
              />

              {/* Active dot */}
              {isActive && (
                <span className="absolute top-4 right-4 w-2 h-2 rounded-full bg-[#00C2C2] shadow-[0_0_10px_#00C2C2]" />
              )}

              {/* CONTENT */}
              <div className="relative space-y-3">
                <div className="flex justify-between items-center">
                  <span
                    className={`text-[20px] font-light ${
                      isActive
                        ? "text-[#00C2C2]"
                        : isEmpty
                        ? "text-white/50"
                        : "text-white"
                    }`}
                  >
                    {name}
                  </span>

                  <span
                    className={`text-sm ${
                      isActive
                        ? "text-[#00C2C2]"
                        : isEmpty
                        ? "text-white/40"
                        : "text-neutral-400"
                    }`}
                  >
                    {count} {locale === "ru" ? "статей" : "articles"}
                  </span>
                </div>

                <div className="w-full h-px bg-gradient-to-r from-white/10 to-transparent" />

                {!isEmpty && (
                  <span
                    className={`
                      text-sm transition
                      ${
                        isActive
                          ? "text-[#00C2C2]"
                          : "text-[#00C2C2]/70 group-hover:text-[#00C2C2]"
                      }
                    `}
                  >
                    → {locale === "ru" ? "Открыть" : "Open"}
                  </span>
                )}
              </div>
            </div>
          </>
        );

        if (isEmpty) {
          return (
            <div
              key={month}
              className="relative rounded-[28px] overflow-hidden opacity-60 cursor-default"
            >
              {CardContent}
            </div>
          );
        }

        return (
          <Link
            key={month}
            href={href}
            className="relative rounded-[28px] overflow-hidden group transform-gpu transition-all duration-500"
          >
            {CardContent}
          </Link>
        );
      })}
    </div>
  );
}
