"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import type { Locale } from "@/lib/i18n";

interface BlogSearchProps {
  value: string;
  onChange: (value: string) => void;
  locale: Locale;
}

export default function BlogSearch({ value, onChange, locale }: BlogSearchProps) {
  const placeholderText = {
    ru: "Поиск статей...",
    en: "Search articles...",
    bg: "Търси в статиите...",
  };

  return (
    <div className="relative w-full max-w-xl mx-auto mb-10">
      {/* AURA */}
      <motion.div
        className="absolute inset-0 -z-10 opacity-30 pointer-events-none"
        animate={{ opacity: value ? 0.45 : 0.25 }}
        transition={{ duration: 0.4 }}
        style={{
          background:
            "radial-gradient(circle at 50% 50%, rgba(0,194,194,0.28), transparent 70%)",
          filter: "blur(80px)",
        }}
      />

      {/* SEARCH FIELD */}
      <div
        className="
          flex items-center gap-3 px-5 py-3
          rounded-2xl
          bg-white/[0.04] backdrop-blur-xl
          border border-white/10
          focus-within:border-[#00C2C2]/40
          shadow-[0_0_25px_rgba(0,0,0,0.35)]
          transition-all duration-300
        "
      >
        <span className="text-[#00E2E2] opacity-70">🔍</span>

        <input
          type="search"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholderText[locale]}
          className="
            w-full bg-transparent outline-none
            text-white placeholder-neutral-500
            text-sm tracking-wide
          "
        />
      </div>
    </div>
  );
}
