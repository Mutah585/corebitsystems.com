// src/components/Stats.tsx
"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

import SectionWrapper from "@/components/layout/SectionWrapper";
import { StatItem } from "./StatItem";

interface StatsProps {
  stats?: {
    engineering: string;
    architecture: string;
    process: string;
    support: string;
  };
}

export default function Stats({ stats }: StatsProps) {
  /* ------------------------------
   * Hooks — ВСЕГДА вызываются
   * ---------------------------- */
  const statsRef = useRef<HTMLDivElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: statsRef,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [80, -40]);
  const opacity = useTransform(
    scrollYProgress,
    [0, 0.25, 0.75, 1],
    [0, 1, 1, 0],
  );
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.96, 1, 0.96]);

  /* ------------------------------
   * Guard — ПОСЛЕ хуков
   * ---------------------------- */
  if (!stats) return null;

  const keys = ["engineering", "architecture", "process", "support"] as const;

  return (
    <SectionWrapper
      parallax
      overlayOpacity={0.8}
      className="text-[#ededed] px-4 py-10 sm:py-14"
    >
      <motion.div
        ref={statsRef}
        style={{ y, opacity, scale }}
        className="
          max-w-7xl mx-auto
          text-center
          items-center justify-center
          overflow-x-clip

          grid grid-cols-1 gap-10
          sm:grid-cols-2 sm:gap-x-12 sm:gap-y-12
          lg:flex lg:flex-row lg:gap-0
        "
      >
        {keys.map((key, index) => (
          <StatItem key={key} label={stats[key]} index={index} />
        ))}
      </motion.div>
    </SectionWrapper>
  );
}
