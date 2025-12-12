// src/components/blog/archive/ArchiveYearClient.tsx
"use client";

import { useEffect, useState } from "react";
import type { Locale } from "@/lib/i18n";

import { MonthNav } from "./MonthNav";
import { MonthGrid } from "./MonthGrid";

interface ArchiveYearClientProps {
  locale: Locale;
  year: string;
  grouped: Map<number, unknown[]>;
  monthNamesFull: string[];
  monthNamesShort: string[];
}

export function ArchiveYearClient({
  locale,
  year,
  grouped,
  monthNamesFull,
  monthNamesShort,
}: ArchiveYearClientProps) {
  const [activeMonth, setActiveMonth] = useState<number | null>(null);

  /* -------------------------------------------------------------
   * ScrollSpy — отслеживаем реальные секции статей
   * ------------------------------------------------------------- */
  useEffect(() => {
    const sections = Array.from(
      document.querySelectorAll<HTMLElement>("section[data-month]")
    );

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;

          const el = entry.target as HTMLElement; // ✅ СУЖЕНИЕ ТИПА

          const monthAttr = el.dataset.month;
          if (!monthAttr) continue;

          const month = Number(monthAttr);
          if (!Number.isNaN(month)) {
            setActiveMonth(month);
          }
        }
      },
      {
        rootMargin: "-35% 0px -55% 0px",
        threshold: 0.01,
      }
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  /* -------------------------------------------------------------
   * RENDER
   * ------------------------------------------------------------- */
  return (
    <>
      {/* Верхняя навигация по месяцам */}
      <MonthNav
        locale={locale}
        year={year}
        grouped={grouped}
        shortNames={monthNamesShort}
        activeMonth={activeMonth}
      />

      {/* Сетка месяцев */}
      <MonthGrid
        locale={locale}
        year={year}
        grouped={grouped}
        fullNames={monthNamesFull}
        activeMonth={activeMonth}
      />
    </>
  );
}
