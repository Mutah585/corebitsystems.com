"use client";

import { useEffect, useState } from "react";

const RING_WIDTH = 1;

export function ScrollToTopButton() {
  const [visible, setVisible] = useState(false);
  const [progress, setProgress] = useState(0);
  const [languageOpen, setLanguageOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;

      const p = docHeight > 0 ? scrollTop / docHeight : 0;

      setProgress(Math.min(Math.max(p, 0), 1));
      setVisible(scrollTop > 500);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const open = () => setLanguageOpen(true);
    const close = () => setLanguageOpen(false);

    window.addEventListener("language:open", open);
    window.addEventListener("language:close", close);

    return () => {
      window.removeEventListener("language:open", open);
      window.removeEventListener("language:close", close);
    };
  }, []);

  if (!visible || languageOpen) return null;

  return (
    <button
      aria-label="Scroll to top"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className="
        group
        fixed bottom-20 right-6 z-50
        h-14 w-14 rounded-full
        flex items-center justify-center
        transition-transform duration-300
        hover:scale-105
        focus:outline-none
      "
      style={{
        background: `
          linear-gradient(#0e0e0e, #0e0e0e) padding-box,
          conic-gradient(
            #00C2C2 ${progress * 360}deg,
            rgba(0,194,194,0.25) ${progress * 360}deg
          ) border-box
        `,
        border: `${RING_WIDTH}px solid transparent`,
        backdropFilter: "blur(16px)",
      }}
    >
      <span className="text-[#00C2C2] text-lg leading-none">↑</span>
    </button>
  );
}
