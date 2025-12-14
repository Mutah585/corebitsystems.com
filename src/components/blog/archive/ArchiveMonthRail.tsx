// src/components/blog/archive/ArchiveMonthRail.tsx
"use client";

import { motion } from "framer-motion";

interface ArchiveMonthRailProps {
  months: number[];
  monthsWithPosts: number[];
  activeMonth: number | null;
  monthNamesShort: string[];
}

export function ArchiveMonthRail({
  months,
  monthsWithPosts,
  activeMonth,
  monthNamesShort,
}: ArchiveMonthRailProps) {
  return (
    <aside className="hidden xl:flex fixed right-6 top-1/2 -translate-y-1/2 z-40">
      <div className="flex flex-col gap-3">
        {months.map((month) => {
          const hasPosts = monthsWithPosts.includes(month);
          const isActive = month === activeMonth && hasPosts;

          return (
            <motion.button
              key={month}
              disabled={!hasPosts}
              onClick={() => {
                if (!hasPosts) return;

                const section = document.querySelector(
                  `section[data-month="${month}"]`
                );
                section?.scrollIntoView({
                  behavior: "smooth",
                  block: "start",
                });
              }}
              className={`group flex items-center gap-3 ${
                hasPosts ? "cursor-pointer" : "cursor-default"
              }`}
              initial={false}
              animate={{
                opacity: !hasPosts ? 0.25 : isActive ? 1 : 0.55,
              }}
              transition={{ duration: 0.25 }}
            >
              {/* Линия */}
              <motion.span
                className="block h-[2px] rounded-full"
                animate={{
                  width: isActive ? 28 : 14,
                  backgroundColor: hasPosts
                    ? "rgba(34,211,238,1)"
                    : "rgba(255,255,255,0.25)",
                  opacity: isActive ? 1 : 0.5,
                }}
                transition={{ duration: 0.25 }}
              />

              {/* Название месяца */}
              <motion.span
                className="text-xs uppercase tracking-wide whitespace-nowrap"
                animate={{
                  color: !hasPosts
                    ? "rgba(255,255,255,0.35)"
                    : isActive
                    ? "rgba(34,211,238,1)"
                    : "rgba(255,255,255,0.6)",
                }}
                transition={{ duration: 0.25 }}
              >
                {monthNamesShort[month - 1]}
              </motion.span>
            </motion.button>
          );
        })}
      </div>
    </aside>
  );
}
