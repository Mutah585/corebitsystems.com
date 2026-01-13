// src/components/Hero.tsx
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
   * SSR-safe initial state
   * ------------------------------------------- */
  const [displayedTitle, setDisplayedTitle] = useState(fullTitle);
  const [displayedSubtitle, setDisplayedSubtitle] = useState(fullSubtitle);
  const [isMobile, setIsMobile] = useState(false);

  const isMountedRef = useRef(false);
  const timeoutsRef = useRef<number[]>([]);

  /* ---------------------------------------------
   * Mobile detection (safe)
   * ------------------------------------------- */
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 768px)");
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  /* ---------------------------------------------
   * Scroll motion (desktop only)
   * ------------------------------------------- */
  const { scrollY } = useScroll();
  const yTransform = useTransform(scrollY, [0, 500], [0, 50]);
  const opacityTransform = useTransform(scrollY, [0, 300], [1, 0]);

  const y = isMobile ? 0 : yTransform;
  const opacity = isMobile ? 1 : opacityTransform;

  /* ---------------------------------------------
   * Typing effect (client enhancement only)
   * ------------------------------------------- */
  useEffect(() => {
    isMountedRef.current = true;

    // cleanup helper
    const clearAll = () => {
      timeoutsRef.current.forEach(clearTimeout);
      timeoutsRef.current = [];
    };

    clearAll();

    if (isMobile) {
      setDisplayedTitle(fullTitle);
      setDisplayedSubtitle(fullSubtitle);
      return () => {
        clearAll();
        isMountedRef.current = false;
      };
    }

    setDisplayedTitle("");
    setDisplayedSubtitle("");

    let titleIndex = 0;
    let subtitleIndex = 0;

    const typeTitle = () => {
      if (!isMountedRef.current) return;

      setDisplayedTitle(fullTitle.slice(0, titleIndex));
      titleIndex++;

      if (titleIndex <= fullTitle.length) {
        timeoutsRef.current.push(window.setTimeout(typeTitle, 70));
      } else {
        timeoutsRef.current.push(window.setTimeout(typeSubtitle, 300));
      }
    };

    const typeSubtitle = () => {
      if (!isMountedRef.current) return;

      setDisplayedSubtitle(fullSubtitle.slice(0, subtitleIndex));
      subtitleIndex++;

      if (subtitleIndex <= fullSubtitle.length) {
        timeoutsRef.current.push(window.setTimeout(typeSubtitle, 30));
      }
    };

    timeoutsRef.current.push(window.setTimeout(typeTitle, 200));

    return () => {
      clearAll();
      isMountedRef.current = false;
    };
  }, [lang, fullTitle, fullSubtitle, isMobile]);

  return (
    <div className="relative h-screen overflow-x-clip">
      <SectionWrapper
        parallax={!isMobile}
        overlayOpacity={0.5}
        className="h-full flex items-center justify-center"
      >
        <motion.div
          style={{ opacity, y }}
          className="relative z-20 max-w-5xl mx-auto px-6 text-center"
        >
          {/* TITLE */}
          <h1
            className="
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
            <span className="bg-gradient-to-r from-[#ededed] to-[#ededed]/40 bg-clip-text text-transparent">
              {displayedTitle}
            </span>
          </h1>

          {/* SUBTITLE */}
          <p
            className="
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
            <span className="bg-gradient-to-r from-[#cccccc] to-[#cccccc]/40 bg-clip-text text-transparent">
              {displayedSubtitle}
            </span>
          </p>
        </motion.div>
      </SectionWrapper>
    </div>
  );
}
