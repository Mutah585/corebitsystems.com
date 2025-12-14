// src/components/blog/archive/ArchiveYearClient.tsx
"use client";

import { useEffect, useState, useMemo } from "react";
import type { Locale } from "@/lib/i18n";

import { MonthNav } from "./MonthNav";
import { MonthGrid } from "./MonthGrid";
import { ArchiveMonthRail } from "./ArchiveMonthRail";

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
   * Список месяцев (для rail и nav)
   * ------------------------------------------------------------- */
  const months = useMemo(
    () => Array.from(grouped.keys()).sort((a, b) => a - b),
    [grouped]
  );

  /* -------------------------------------------------------------
   * Месяцы, в которых есть статьи (КЛЮЧЕВО)
   * ------------------------------------------------------------- */
  const monthsWithPosts = useMemo(() => {
    return Array.from(grouped.entries())
      .filter(([, posts]) => posts.length > 0)
      .map(([month]) => month);
  }, [grouped]);

  /* -------------------------------------------------------------
   * ScrollSpy — отслеживаем реальные секции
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
      {/* Верхняя навигация */}
      <MonthNav
        locale={locale}
        year={year}
        grouped={grouped}
        shortNames={monthNamesShort}
        activeMonth={activeMonth}
      />

      {/* Правая панель (аналог TOC) */}
      <ArchiveMonthRail
        months={months}
        monthsWithPosts={monthsWithPosts}
        activeMonth={activeMonth}
        monthNamesShort={monthNamesShort}
      />

      {/* Контент */}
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
