"use client";

import type { Locale } from "@/lib/i18n";

interface FloatingMonthRailProps {
  locale: Locale;
  year: string;
  months: {
    month: number;
    label: string;
    hasPosts: boolean;
  }[];
  activeMonth: number | null;
  onSelect: (month: number) => void;
}

export function FloatingMonthRail({
  months,
  activeMonth,
  onSelect,
}: FloatingMonthRailProps) {
  if (!months.length) return null;

  return (
    <div
      className="
        fixed right-6 top-1/2 -translate-y-1/2 z-30
        hidden xl:flex flex-col gap-3
        rounded-full px-3 py-4
        backdrop-blur-xl bg-black/40
        border border-white/10
        shadow-[0_0_40px_rgba(0,194,194,0.25)]
      "
    >
      {months.map(({ month, label }) => {
        const isActive = month === activeMonth;

        return (
          <button
            key={month}
            onClick={() => onSelect(month)}
            className={`
              group relative w-3 h-3 rounded-full transition-all duration-300
              ${isActive
                ? "bg-[#00C2C2] scale-125 shadow-[0_0_10px_#00C2C2]"
                : "bg-white/30 hover:bg-[#00C2C2]/70"
              }
            `}
            aria-label={label}
          >
            {/* tooltip */}
            <span
              className="
                pointer-events-none absolute right-6 top-1/2 -translate-y-1/2
                opacity-0 group-hover:opacity-100
                text-xs whitespace-nowrap
                px-2 py-1 rounded-md
                bg-black/70 text-white
                border border-white/10
                transition-opacity duration-200
              "
            >
              {label}
            </span>
          </button>
        );
      })}
    </div>
  );
}
