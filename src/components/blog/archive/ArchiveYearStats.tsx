// src/components/blog/archive/ArchiveYearStats.tsx
"use client";

interface ArchiveYearStatsProps {
  year: string;
  monthsCount: number;
  postsCount: number;
}

export function ArchiveYearStats({
  year,
  monthsCount,
  postsCount,
}: ArchiveYearStatsProps) {
  return (
    <div className="mt-4 mb-10 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-white/55">
      <span className="font-medium text-white/70">{year}</span>

      <span className="opacity-40">·</span>

      <span>
        {monthsCount} {monthsCount === 1 ? "month" : "months"}
      </span>

      <span className="opacity-40">·</span>

      <span>
        {postsCount} {postsCount === 1 ? "article" : "articles"}
      </span>
    </div>
  );
}
