"use client";

import { useEffect, useState } from "react";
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
  const [displayedTitle, setDisplayedTitle] = useState("");
  const [displayedSubtitle, setDisplayedSubtitle] = useState("");
  const [isMobile, setIsMobile] = useState(false);

  const fullTitle = t.title;
  const fullSubtitle = t.subtitle;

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
   * Typing effect (desktop only)
   * ------------------------------------------- */
  useEffect(() => {
    if (isMobile) {
      setDisplayedTitle(fullTitle);
      setDisplayedSubtitle(fullSubtitle);
      return;
    }

    setDisplayedTitle("");
    setDisplayedSubtitle("");

    let i = 0;
    const titleInterval = setInterval(() => {
      if (i <= fullTitle.length) {
        setDisplayedTitle(fullTitle.slice(0, i));
        i++;
      } else {
        clearInterval(titleInterval);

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
