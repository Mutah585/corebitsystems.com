// src/components/Hero.tsx
"use client";

import { useEffect, useState } from "react";
import { useScroll, useTransform, motion } from "framer-motion";
import SectionWrapper from "@/components/layout/SectionWrapper";
import VSCodeCursor from "@/components/ui/VSCodeCursor";
import type { Locale } from "@/lib/i18n";

interface HeroProps {
  t: {
    title: string;
    subtitle: string;
    cta?: string;
  };
  lang: Locale;
}

export default function Hero({ t, lang }: HeroProps) {
  const [displayedTitle, setDisplayedTitle] = useState("");
  const [displayedSubtitle, setDisplayedSubtitle] = useState("");
  const [titleComplete, setTitleComplete] = useState(false);

  const fullTitle = t.title;
  const fullSubtitle = t.subtitle;

  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 500], [0, 50]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);

  // Плавный typing effect при смене языка
  useEffect(() => {
    setDisplayedTitle("");
    setDisplayedSubtitle("");
    setTitleComplete(false);

    let i = 0;
    const titleInterval = setInterval(() => {
      if (i <= fullTitle.length) {
        setDisplayedTitle(fullTitle.slice(0, i));
        i++;
      } else {
        clearInterval(titleInterval);
        setTitleComplete(true);

        let j = 0;
        const subtitleInterval = setInterval(() => {
          if (j <= fullSubtitle.length) {
            setDisplayedSubtitle(fullSubtitle.slice(0, j));
            j++;
          } else {
            clearInterval(subtitleInterval);
          }
        }, 30);
      }
    }, 70);

    return () => clearInterval(titleInterval);
  }, [lang, fullTitle, fullSubtitle]);

  return (
    <div key={lang} className="relative h-screen overflow-x-clip">
      <SectionWrapper
        parallax
        overlayOpacity={0.5}
        className="h-full flex flex-col justify-center relative"
      >
        <motion.div
          style={{ opacity, y }}
          className="relative z-20 max-w-5xl mx-auto px-6 text-center"
        >
          {/* TITLE */}
          <h1 className="text-[28px] sm:text-[32px] md:text-[40px] lg:text-[48px] font-black mb-6 uppercase tracking-wider leading-tight">
            <span className="bg-gradient-to-r from-[#ededed] to-[#ededed]/40 bg-clip-text text-transparent">
              {displayedTitle}
              <VSCodeCursor active={!titleComplete} height={38} />
            </span>
          </h1>

          {/* SUBTITLE */}
          <p className="text-base sm:text-lg md:text-2xl lg:text-3xl mb-12 max-w-3xl mx-auto leading-snug">
            <span className="bg-gradient-to-r from-[#cccccc] to-[#cccccc]/40 bg-clip-text text-transparent">
              {displayedSubtitle}
              <VSCodeCursor
                active={displayedSubtitle !== fullSubtitle}
                height={26}
              />
            </span>
          </p>
        </motion.div>
      </SectionWrapper>

      {/* Scroll indicator — FIXED overflow */}
      <div className="absolute inset-x-0 bottom-8 z-30 overflow-x-clip">
        <motion.div
          style={{ opacity }}
          className={`mx-auto flex flex-col items-center transition-opacity duration-500 ${
            displayedSubtitle === fullSubtitle ? "opacity-100" : "opacity-0"
          }`}
        >
          <div className="flex flex-col items-center cursor-pointer group">
            <span className="text-[#00C2C2] text-xs tracking-widest mb-3 group-hover:text-[#00C2C2] transition-colors">
              SCROLL
            </span>
            <div className="w-6 h-10 border-2 border-[#00C2C2] rounded-full flex justify-center">
              <div className="w-1 h-3 bg-[#00C2C2] rounded-full mt-2 animate-scroll-dot" />
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
