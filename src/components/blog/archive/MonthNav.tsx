// src/components/blog/archive/MonthNav.tsx
"use client";

import Link from "next/link";
import type { Locale } from "@/lib/i18n";
import type { BlogPostArchiveBase } from "@/lib/blog/types";

interface MonthNavProps {
  locale: Locale;
  year: string;
  grouped: Map<number, BlogPostArchiveBase[]>;
  shortNames: string[];
  activeMonth: number | null;
}

export function MonthNav({
  locale,
  year,
  grouped,
  shortNames,
  activeMonth,
}: MonthNavProps) {
  return (
    <div className="flex flex-wrap gap-4 mb-12">
      {shortNames.map((label, i) => {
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
            className={`
              relative transition text-sm tracking-wide font-light
              ${
                isActive
                  ? "text-white border-b border-[#00C2C2]/80 pb-0.5"
                  : "text-neutral-400 hover:text-[#00C2C2]"
              }
            `}
          >
            {/* Active glow dot */}
            {isActive && (
              <span
                className="
                  absolute -left-2 top-1.5 w-1.5 h-1.5 rounded-full
                  bg-[#00C2C2] shadow-[0_0_8px_#00C2C2]
                "
              />
            )}

            {label}

            {count > 0 && (
              <span
                className={`ml-1 text-xs ${
                  isActive ? "text-[#00C2C2]" : "text-[#00C2C2]/60"
                }`}
              >
                ({count})
              </span>
            )}
          </Link>
        );
      })}
    </div>
  );
}
