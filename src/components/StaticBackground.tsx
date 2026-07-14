// src/components/StaticBackground.tsx
"use client";

import { useRef, useEffect, useState } from "react";
import Image from "next/image";

export default function StaticBackground() {
  const videoRef = useRef<HTMLVideoElement>(null);

  // По умолчанию — mobile / fallback
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    const update = () => {
      setIsDesktop(mq.matches && !reducedMotion.matches);
    };

    update();
    mq.addEventListener("change", update);
    reducedMotion.addEventListener("change", update);

    return () => {
      mq.removeEventListener("change", update);
      reducedMotion.removeEventListener("change", update);
    };
  }, []);

  useEffect(() => {
    if (isDesktop && videoRef.current) {
      videoRef.current.play().catch(() => {});
    }
  }, [isDesktop]);

  return (
    <div className="fixed inset-0 -z-50 overflow-hidden">
      {isDesktop ? (
        <video
          ref={videoRef}
          muted
          loop
          playsInline
          preload="none"
          poster="/hero-bg.webp"
          className="absolute inset-0 w-full h-full object-cover"
        >
          <source
            src="https://corebitsystems-com.pages.dev/videos/background.mp4"
            type="video/mp4"
          />
        </video>
      ) : (
        <div className="absolute inset-0 w-full h-full">
          <Image
            src="/hero-bg.webp"
            alt="Hero background"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
        </div>
      )}

      {/* ТЁМНЫЙ ОВЕРЛЕЙ */}
      <div className="absolute inset-0 bg-black/60 pointer-events-none" />
    </div>
  );
}
