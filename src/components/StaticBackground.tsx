// src/components/StaticBackground.tsx
"use client";

import { useRef, useEffect } from "react";

export default function StaticBackground() {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.play().catch(() => {});
    }
  }, []);

  return (
    <div className="fixed inset-0 w-full h-screen -z-50 pointer-events-none overflow-hidden bg-transparent">
      <video
        ref={videoRef}
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        poster="/hero-bg.webp"
        className="absolute inset-0 w-full h-full object-cover -z-10"
      >
        <source src="/videos/background.mp4" type="video/mp4" />
        <source
          src="https://corebitsystems-com.pages.dev/videos/background.mp4"
          type="video/mp4"
        />
      </video>

      {/* Мягкое затенение для отличной читаемости текста */}
      <div className="absolute inset-0 bg-black/35 pointer-events-none z-0" />
    </div>
  );
}

