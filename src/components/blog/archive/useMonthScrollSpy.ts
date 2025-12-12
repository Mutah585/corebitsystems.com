// src/components/blog/archive/useMonthScrollSpy.ts
"use client";

import { useEffect } from "react";

export function useMonthScrollSpy(
  setActiveMonth: (month: number | null) => void
) {
  useEffect(() => {
    const sections = Array.from(
      document.querySelectorAll<HTMLElement>("section[data-month]")
    );

    if (sections.length === 0) return;

    let lastActive: number | null = null;

    const onScroll = () => {
      const triggerLine = window.innerHeight * 0.35;
      let current: number | null = null;

      for (const section of sections) {
        const top = section.getBoundingClientRect().top;

        if (top <= triggerLine) {
          const attr = section.dataset.month;
          if (!attr) continue;

          const month = Number(attr);
          if (!Number.isNaN(month)) {
            current = month;
          }
        }
      }

      // 🔒 защита от лишних state-updates
      if (current !== lastActive) {
        lastActive = current;
        setActiveMonth(current);
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll(); // initial sync

    return () => {
      window.removeEventListener("scroll", onScroll);
    };
  }, [setActiveMonth]);
}
