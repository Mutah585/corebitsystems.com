// src/components/StatItem.tsx
"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

interface StatItemProps {
  label: string;
  index: number;
}

export function StatItem({ label, index }: StatItemProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const isInView = useInView(ref, {
    margin: "-20% 0px -20% 0px",
    once: true,
  });

  const words = label.split(" ");
  const head = words[0];
  const tail = words.slice(1).join(" ");

  const d = index * 0.14;

  // Dividers:
  // - mobile: horizontal dividers (stack)
  // - tablet (sm): NO horizontal dividers, only vertical divider on left column (0,2)
  // - desktop (lg): vertical dividers for 0/1/2 (4 in a row)
  const dividerClasses = `
    ${index < 3 ? "border-b" : ""}

    sm:border-b-0

    ${(index === 0 || index === 2) ? "sm:border-r" : "sm:border-r-0"}

    ${index < 3 ? "lg:border-r" : "lg:border-r-0"}
  `;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 28, filter: "blur(8px)" }}
      animate={isInView ? { opacity: 1, y: 0, filter: "blur(0px)" } : undefined}
      transition={{
        delay: d,
        duration: 0.65,
        ease: [0.16, 1, 0.3, 1],
      }}
      className={`
        flex-1
        px-6
        py-16
        border-[#2a2a2a]
        text-center
        ${dividerClasses}
      `}
    >
      <div className="flex flex-col items-center">
        {/* HEAD — fixed height slot + reveal */}
        <div className="min-h-[2.5em] flex items-end justify-center">
          <motion.div
            initial={{
              opacity: 0,
              y: 10,
              filter: "blur(6px)",
              color: "rgb(0,194,194)",
              textShadow: "0 0 0 rgba(0,194,194,0), 0 0 0 rgba(0,194,194,0)",
            }}
            animate={
              isInView
                ? {
                    opacity: 1,
                    y: 0,
                    filter: "blur(0px)",
                    color: "rgb(0,194,194)",
                    textShadow:
                      "0 0 12px rgba(0,194,194,0.55), 0 0 28px rgba(0,194,194,0.35)",
                  }
                : undefined
            }
            transition={{
              delay: d + 0.08,
              duration: 0.6,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="
              uppercase
              text-sm sm:text-base
              font-semibold
              tracking-[0.32em]
              will-change-transform
            "
          >
            {head}
          </motion.div>
        </div>

        {/* TAIL — fixed height slot + reveal */}
        <div className="mt-3 min-h-[4.5em] max-w-[22ch] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 12, filter: "blur(8px)" }}
            animate={
              isInView ? { opacity: 1, y: 0, filter: "blur(0px)" } : undefined
            }
            transition={{
              delay: d + 0.18,
              duration: 0.6,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="
              text-[#c0c0c0]
              text-xs sm:text-sm
              uppercase
              tracking-[0.22em]
              leading-snug
              line-clamp-3
              will-change-transform
            "
          >
            {tail}
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
}
