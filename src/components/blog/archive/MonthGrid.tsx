"use client";

import Link from "next/link";
import type { Locale } from "@/lib/i18n";

interface MonthGridProps {
  locale: Locale;
  year: string;
  grouped: Map<number, unknown[]>;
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
        const count = grouped.get(month)?.length ?? 0;
        const isActive = month === activeMonth;

        return (
          <Link
            key={month}
            href={`/${locale}/blog/archive/${year}/${String(month).padStart(
              2,
              "0"
            )}`}
            className="
              relative rounded-[28px] overflow-hidden group
              transform-gpu transition-all duration-500
            "
          >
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
                    ? "border-[#00C2C2]/70 bg-white/[0.04] shadow-[0_0_20px_#00C2C2]"
                    : "border-white/10 bg-white/[0.02] group-hover:border-[#00C2C2]/40 group-hover:bg-white/[0.03] group-hover:-translate-y-[4px]"
                }
              `}
            >
              {/* ─────────────────────────────────────────────
                 Upgrade #1 — Inner glass highlight
              ───────────────────────────────────────────── */}
              <div
                className={`
                  absolute inset-[1px] rounded-[27px] pointer-events-none
                  bg-gradient-to-br from-[#00C2C2]/20 via-transparent to-transparent
                  transition-opacity duration-500
                  ${isActive ? "opacity-30" : "opacity-0 group-hover:opacity-15"}
                `}
              />

              {/* ─────────────────────────────────────────────
                 Soft shine (safe, no blur)
              ───────────────────────────────────────────── */}
              <div
                className={`
                  absolute inset-0 rounded-[28px] pointer-events-none
                  bg-gradient-to-br from-white/10 via-transparent to-transparent
                  transition-opacity duration-500
                  ${isActive ? "opacity-35" : "opacity-0 group-hover:opacity-20"}
                `}
              />

              {/* ─────────────────────────────────────────────
                 Upgrade #2 — Active month indicator dot
              ───────────────────────────────────────────── */}
              {isActive && (
                <span className="absolute top-4 right-4 w-2 h-2 rounded-full bg-[#00C2C2] shadow-[0_0_10px_#00C2C2]" />
              )}

              {/* ─────────────────────────────────────────────
                 CONTENT
              ───────────────────────────────────────────── */}
              <div className="relative space-y-3">
                <div className="flex justify-between items-center">
                  <span
                    className={`text-[20px] font-light ${
                      isActive ? "text-[#00C2C2]" : "text-white"
                    }`}
                  >
                    {name}
                  </span>

                  <span
                    className={`text-sm ${
                      isActive ? "text-[#00C2C2]" : "text-neutral-400"
                    }`}
                  >
                    {count} {locale === "ru" ? "статей" : "articles"}
                  </span>
                </div>

                <div className="w-full h-px bg-gradient-to-r from-white/10 to-transparent" />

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
                  → Открыть
                </span>
              </div>
            </div>
          </Link>
        );
      })}
    </div>
  );
}
