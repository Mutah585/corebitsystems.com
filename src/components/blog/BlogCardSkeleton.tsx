// src/components/blog/BlogCardSkeleton.tsx
"use client";

export default function BlogCardSkeleton() {
  return (
    <div
      className="
        rounded-2xl overflow-hidden
        bg-[rgba(255,255,255,0.04)]
        border border-white/[0.06]
        backdrop-blur-xl
        shadow-[0_20px_55px_rgba(0,0,0,0.55)]
        animate-pulse
        h-[420px] flex flex-col
      "
    >
      <div className="h-44 w-full bg-white/[0.06] shimmer" />

      <div className="p-6 flex flex-col gap-4 flex-grow">
        <div className="w-32 h-3 bg-white/[0.08] rounded shimmer" />
        <div className="w-full h-4 bg-white/[0.08] rounded shimmer" />
        <div className="w-3/4 h-4 bg-white/[0.08] rounded shimmer" />

        <div className="mt-auto flex justify-between">
          <div className="w-20 h-4 bg-white/[0.08] rounded shimmer" />
          <div className="w-16 h-4 bg-white/[0.08] rounded shimmer" />
        </div>
      </div>
    </div>
  );
}
