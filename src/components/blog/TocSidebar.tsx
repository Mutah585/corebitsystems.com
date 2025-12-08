// src/components/blog/TocSidebar.tsx
"use client";

import { useEffect, useState, MouseEvent } from "react";
import { motion } from "framer-motion";
import type { TocItem } from "@/lib/blog/toc";

interface TocSidebarProps {
  toc: TocItem[];
}

export default function TocSidebar({ toc }: TocSidebarProps) {
  const [activeId, setActiveId] = useState<string | null>(null);

  // Scroll-spy через IntersectionObserver
  useEffect(() => {
    if (!toc.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => (a.target as HTMLElement).offsetTop - (b.target as HTMLElement).offsetTop);

        if (visible.length > 0) {
          const topMost = visible[0];
          setActiveId(topMost.target.id);
        }
      },
      {
        root: null,
        rootMargin: "-120px 0px -60% 0px", // чтобы учитывать фиксированный хедер
        threshold: [0.1, 0.25, 0.5],
      }
    );

    toc.forEach((item) => {
      const el = document.getElementById(item.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [toc]);

  if (!toc.length) return null;

  const handleClick = (e: MouseEvent, id: string) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (!el) return;

    const headerOffset = 90; // примерная высота шапки
    const rect = el.getBoundingClientRect();
    const top = rect.top + window.scrollY - headerOffset;

    window.scrollTo({ top, behavior: "smooth" });

    // необязательно, но красиво обновляет hash в адресе
    if (history.replaceState) {
      const url = new URL(window.location.href);
      url.hash = id;
      history.replaceState(null, "", url.toString());
    }
  };

  const handleBackToTop = (e: MouseEvent) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <aside className="hidden 2xl:block fixed right-6 top-32 w-64 z-30">
      <motion.div
        initial={{ opacity: 0, x: 24 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        className="
          rounded-2xl border border-white/10 
          bg-black/80 backdrop-blur-2xl 
          px-4 py-4
          shadow-[0_18px_60px_rgba(0,0,0,0.85)]
        "
      >
        <div className="flex items-center justify-between mb-3">
          <span className="text-neutral-400 text-[11px] tracking-[0.22em] uppercase">
            Contents
          </span>
        </div>

        <div className="max-h-[60vh] overflow-y-auto pr-1">
          <ul className="space-y-1.5">
            {toc.map((item) => {
              const isActive = activeId === item.id;
              return (
                <li
                  key={item.id}
                  className={item.level === 3 ? "ml-3" : ""}
                >
                  <button
                    type="button"
                    onClick={(e) => handleClick(e, item.id)}
                    className={`
                      group w-full text-left text-[13px] leading-snug
                      transition-colors duration-200
                      ${
                        isActive
                          ? "text-[#00E2E2]"
                          : "text-neutral-400 hover:text-neutral-100"
                      }
                    `}
                  >
                    <span className="inline-flex items-center gap-2 w-full">
                      <span
                        className={`
                          h-[18px] w-[2px] rounded-full
                          ${
                            isActive
                              ? "bg-[#00E2E2]"
                              : "bg-neutral-700/40 group-hover:bg-neutral-500"
                          }
                        `}
                      />
                      <span className="flex-1">{item.text}</span>
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>

        <button
          type="button"
          onClick={handleBackToTop}
          className="
            mt-4 w-full text-[11px] uppercase tracking-[0.18em]
            text-neutral-500 hover:text-[#00C2C2]
            transition-colors duration-200
          "
        >
          Back to top ↑
        </button>
      </motion.div>
    </aside>
  );
}
