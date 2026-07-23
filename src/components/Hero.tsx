"use client";

import { useEffect, useRef, useState } from "react";
import { useScroll, useTransform, motion } from "framer-motion";
import SectionWrapper from "@/components/layout/SectionWrapper";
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
  const fullTitle = t.title;
  const fullSubtitle = t.subtitle;

  /* ---------------------------------------------
   * Device detection (hydration-safe)
   * ------------------------------------------- */
  const [isMobile, setIsMobile] = useState<boolean | null>(null);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 768px)");
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  /* ---------------------------------------------
   * Visible text state
   * Desktop starts EMPTY → no flicker
   * ------------------------------------------- */
  const [displayedTitle, setDisplayedTitle] = useState<string>("");
  const [displayedSubtitle, setDisplayedSubtitle] = useState<string>("");

  const timeoutsRef = useRef<number[]>([]);

  const clearAll = () => {
    timeoutsRef.current.forEach(clearTimeout);
    timeoutsRef.current = [];
  };

  /* ---------------------------------------------
   * Scroll motion (desktop only)
   * ------------------------------------------- */
  const { scrollY } = useScroll();
  const yTransform = useTransform(scrollY, [0, 500], [0, 50]);
  const opacityTransform = useTransform(scrollY, [0, 300], [1, 0]);

  const y = isMobile === false ? yTransform : 0;
  const opacity = isMobile === false ? opacityTransform : 1;

  /* ---------------------------------------------
   * MOBILE: show full text immediately
   * ------------------------------------------- */
  useEffect(() => {
    if (isMobile !== true) return;
    clearAll();
    setDisplayedTitle(fullTitle);
    setDisplayedSubtitle(fullSubtitle);
  }, [isMobile, fullTitle, fullSubtitle]);

  /* ---------------------------------------------
   * DESKTOP: typing animation
   * ------------------------------------------- */
  useEffect(() => {
    if (isMobile !== false) return;

    clearAll();

    let titleIndex = 0;
    let subtitleIndex = 0;

    const typeTitle = () => {
      setDisplayedTitle(fullTitle.slice(0, titleIndex));
      titleIndex++;

      if (titleIndex <= fullTitle.length) {
        timeoutsRef.current.push(window.setTimeout(typeTitle, 70));
      } else {
        timeoutsRef.current.push(window.setTimeout(typeSubtitle, 300));
      }
    };

    const typeSubtitle = () => {
      setDisplayedSubtitle(fullSubtitle.slice(0, subtitleIndex));
      subtitleIndex++;

      if (subtitleIndex <= fullSubtitle.length) {
        timeoutsRef.current.push(window.setTimeout(typeSubtitle, 30));
      }
    };

    // Небольшая пауза — выглядит осознанно и стабильно
    timeoutsRef.current.push(window.setTimeout(typeTitle, 120));

    return clearAll;
  }, [lang, fullTitle, fullSubtitle, isMobile]);

  return (
    <div className="relative h-screen overflow-x-clip bg-transparent">
      <SectionWrapper
        parallax={isMobile === false}
        overlayOpacity={0.5}
        className="h-full flex items-center justify-center bg-transparent"
      >
        <motion.div
          style={{ opacity, y }}
          className="relative z-20 max-w-5xl mx-auto px-6 text-center"
        >
          {/* TITLE */}
          <h1
            className="
              min-h-[1.2em]
              text-[28px]
              sm:text-[32px]
              md:text-[40px]
              lg:text-[48px]
              font-black
              mb-6
              uppercase
              tracking-wider
              leading-tight
            "
          >
            {/* SEO: читается поисковиками, не виден пользователю */}
            <span className="sr-only">{fullTitle}</span>

            {/* Видимый текст */}
            <span className="bg-gradient-to-r from-[#ededed] to-[#ededed]/40 bg-clip-text text-transparent">
              {displayedTitle}
            </span>
          </h1>

          {/* SUBTITLE */}
          <p
            className="
              min-h-[1.4em]
              text-base
              sm:text-lg
              md:text-2xl
              lg:text-3xl
              mb-10
              max-w-3xl
              mx-auto
              leading-snug
            "
          >
            {/* SEO fallback */}
            <span className="sr-only">{fullSubtitle}</span>

            <span className="bg-gradient-to-r from-[#cccccc] to-[#cccccc]/40 bg-clip-text text-transparent">
              {displayedSubtitle}
            </span>
          </p>
        </motion.div>
      </SectionWrapper>
    </div>
  );
}
