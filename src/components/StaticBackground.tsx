'use client';

import { useRef, useEffect, useState } from 'react';

export default function StaticBackground() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isMobile, setIsMobile] = useState(false);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };

    checkMobile();
    window.addEventListener('resize', checkMobile);

    let attemptCount = 0;
    const maxAttempts = 3;

    const tryPlay = async () => {
      if (!videoRef.current || isMobile || attemptCount >= maxAttempts) return;

      try {
        await videoRef.current.play();
      } catch {
        attemptCount++;
        timeoutRef.current = setTimeout(tryPlay, 1000);
      }
    };

    if (!isMobile) {
      tryPlay();
    }

    return () => {
      window.removeEventListener('resize', checkMobile);
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, [isMobile]);

  return (
    <div className="fixed inset-0 z-[-1] pointer-events-none overflow-hidden">
      {!isMobile ? (
        <video
          ref={videoRef}
          muted
          loop
          playsInline
          preload="auto"
          className="absolute inset-0 w-full h-full object-cover z-[-2]"
        >
          <source src="/videos/background.mp4" type="video/mp4" />
        </video>
      ) : (
        <div
          className="absolute inset-0 bg-cover bg-center z-[-2]"
          style={{ backgroundImage: "url('/hero-bg.jpg')" }}
        />
      )}

      {/* Гарантированно работающий overlay */}
      <div
        className="absolute inset-0 z-[-1] pointer-events-none"
        style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}
      />
    </div>
  );
}