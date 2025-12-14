// src/components/blog/archive/ArchiveYearEmpty.tsx
"use client";

interface ArchiveYearEmptyProps {
  year: string;
}

export function ArchiveYearEmpty({ year }: ArchiveYearEmptyProps) {
  return (
    <div className="mt-20 mb-32 flex flex-col items-center text-center">
      {/* Glow ring */}
      <div className="relative mb-6">
        <div className="absolute inset-0 rounded-full blur-2xl bg-[#00C2C2]/30" />
        <div className="relative w-14 h-14 rounded-full border border-[#00C2C2]/40 flex items-center justify-center">
          <span className="text-[#00C2C2] text-xl">✦</span>
        </div>
      </div>

      <h3 className="text-xl font-medium text-white/90 mb-2">
        {year}
      </h3>

      <p className="max-w-md text-sm text-white/55 leading-relaxed">
        В этом году статьи ещё не опубликованы.  
        Мы готовим материалы — скоро здесь появится контент.
      </p>
    </div>
  );
}
