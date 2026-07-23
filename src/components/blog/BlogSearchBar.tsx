// src/components/blog/BlogSearchBar.tsx
"use client";

import { useState, useEffect, useRef } from "react";
import { useRouter, useSearchParams, usePathname } from "next/navigation";
import type { Locale } from "@/lib/i18n";

interface BlogSearchBarProps {
  locale: Locale;
  initialQuery: string;
}

export default function BlogSearchBar({ locale, initialQuery }: BlogSearchBarProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const pathname = usePathname();

  const [value, setValue] = useState(initialQuery);
  const [focused, setFocused] = useState(false);

  // для debounce
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    setValue(initialQuery);
  }, [initialQuery]);

  const placeholderText: Record<Locale, string> = {
    ru: "Поиск статей…",
    en: "Search articles…",
    bg: "Търси статии…",
  };

  const pushQueryToUrl = (next: string) => {
    const params = new URLSearchParams(searchParams.toString());

    if (next.trim()) params.set("q", next.trim());
    else params.delete("q");

    // сбрасываем страницу при новом запросе
    params.delete("page");

    const qs = params.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  };

  const onChange = (next: string) => {
    setValue(next);

    if (debounceRef.current) {
      clearTimeout(debounceRef.current);
    }

    debounceRef.current = setTimeout(() => {
      pushQueryToUrl(next);
    }, 260); // мягкий debounce, чтобы чувствовалось "живым", но без спама
  };

  return (
    <div
      className={`
        relative w-full transition-all duration-500 
        rounded-full backdrop-blur-xl border 
        ${
          focused
            ? "border-[#00E2E2] shadow-[0_0_34px_rgba(0,226,226,0.55)] bg-[#00C2C2]/20"
            : "border-[#00C2C2]/40 shadow-[0_0_26px_rgba(0,226,226,0.18)] bg-[#00C2C2]/10"
        }
      `}
    >
      {/* Внутренний неоновый ореол при фокусе */}
      <div
        className={`
          absolute inset-0 rounded-full pointer-events-none 
          transition-opacity duration-500 blur-xl 
          ${focused ? "opacity-40" : "opacity-0"}
        `}
        style={{
          background:
            "radial-gradient(circle at 50% 50%, rgba(0,226,226,0.45), transparent 60%)",
        }}
      />

      {/* ICON */}
      <div
        className={`
          absolute left-5 top-1/2 -translate-y-1/2 text-lg transition-all 
          ${focused ? "text-[#00E2E2]" : "text-[#00E2E2]/70"}
        `}
      >
        🔍
      </div>

      {/* INPUT */}
      <input
        id="blog-search-input"
        name="q"
        type="search"
        autoComplete="off"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        placeholder={placeholderText[locale]}
        className="
          w-full bg-transparent border-none outline-none
          text-white placeholder-neutral-400
          pl-12 pr-5 py-3.5
          text-sm tracking-wide
        "
      />
    </div>
  );
}
