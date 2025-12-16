// src/components/StaticBackground.tsx
'use client';

import { useRef, useEffect, useState } from 'react';

export default function StaticBackground() {
  const videoRef = useRef<HTMLVideoElement>(null);

  // ⚠️ ВАЖНО: по умолчанию считаем mobile,
  // чтобы видео не мелькало на первом рендере
  const [isMobile, setIsMobile] = useState(true);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // ВКЛЮЧАЕМ ВИДЕО ТОЛЬКО НА ДЕСКТОПЕ
  useEffect(() => {
    if (!isMobile && videoRef.current) {
      videoRef.current.play().catch(() => {});
    }
  }, [isMobile]);

  return (
    <div className="fixed inset-0 -z-50 overflow-x-clip">
      {/* ВИДЕО ИЛИ КАРТИНКА */}
      {!isMobile ? (
        <video
          ref={videoRef}
          muted
          autoPlay
          loop
          playsInline
          preload="auto"
          poster="/hero-bg.jpg"
          className="absolute inset-0 w-full h-full object-cover"
        >
          <source src="/videos/background.mp4" type="video/mp4" />
        </video>
      ) : (
        <div
          className="absolute inset-0 w-full h-full bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: "url('/hero-bg.jpg')" }}
        />
      )}

      {/* ТЁМНЫЙ ОВЕРЛЕЙ — ПОВЕРХ ВИДЕО! */}
      <div className="absolute inset-0 bg-black/60 pointer-events-none" />
    </div>
  );
}
