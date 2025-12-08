"use client";

import { useEffect, useState, useRef, MouseEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import type { TocItem } from "@/lib/blog/toc";

interface TocSidebarProps {
  toc: TocItem[];
}

export default function TocSidebar({ toc }: TocSidebarProps) {
  const [activeId, setActiveId] = useState<string | null>(null);

  // visibility logic
  const [allowShow, setAllowShow] = useState(false); // free space check
  const [visible, setVisible] = useState(true); // auto-hide on scroll

  const lastScroll = useRef(0);

  /* --------------------------------------------------------
   * 1) RULE: show TOC only if free space on the right ≥ 260px
   * ------------------------------------------------------ */
  useEffect(() => {
    const update = () => {
      const article = document.querySelector(".article-container");
      if (!article) {
        setAllowShow(false);
        return;
      }

      const rect = article.getBoundingClientRect();
      const freeRight = window.innerWidth - rect.right;

      setAllowShow(freeRight >= 260);
    };

    update();
    window.addEventListener("resize", update);

    return () => window.removeEventListener("resize", update);
  }, []);

  /* --------------------------------------------------------
   * 2) AUTO–HIDE ON SCROLL (like Notion)
   * ------------------------------------------------------ */
  useEffect(() => {
    const onScroll = () => {
      const current = window.scrollY;

      if (current > lastScroll.current + 15) {
        // scrolling DOWN — hide
        setVisible(false);
      } else if (current < lastScroll.current - 15) {
        // scrolling UP — show
        setVisible(true);
      }

      lastScroll.current = current;
    };

    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* --------------------------------------------------------
   * 3) SCROLL SPY
   * ------------------------------------------------------ */
  useEffect(() => {
    if (!toc.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleEntries = entries
          .filter((e) => e.isIntersecting)
          .sort(
            (a, b) =>
              (a.target as HTMLElement).offsetTop -
              (b.target as HTMLElement).offsetTop
          );

        if (visibleEntries.length > 0) {
          setActiveId(visibleEntries[0].target.id);
        }
      },
      {
        root: null,
        rootMargin: "-120px 0px -60% 0px",
        threshold: [0.1, 0.3, 0.5],
      }
    );

    toc.forEach((item) => {
      const el = document.getElementById(item.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [toc]);

  // If TOC must not appear → exit fully.
  if (!allowShow || !toc.length) return null;

  /* --------------------------------------------------------
   * Smooth scroll to heading
   * ------------------------------------------------------ */
  const handleClick = (e: MouseEvent, id: string) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (!el) return;

    const headerOffset = 90;
    const top = el.getBoundingClientRect().top + window.scrollY - headerOffset;

    window.scrollTo({ top, behavior: "smooth" });

    const url = new URL(window.location.href);
    url.hash = id;
    history.replaceState(null, "", url.toString());
  };

  /* ---------------------- RENDER ----------------------- */

  return (
    <aside className="fixed right-8 top-32 w-64 z-[9999] pointer-events-none">
      <AnimatePresence>
        {visible && (
          <motion.div
            key="toc"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            className="
              pointer-events-auto
              rounded-2xl border border-white/10 
              bg-black/80 backdrop-blur-2xl 
              px-5 py-5
              shadow-[0_18px_60px_rgba(0,0,0,0.85)]
            "
          >
            <span className="text-neutral-400 text-[11px] tracking-[0.22em] uppercase mb-3 block">
              Contents
            </span>

            <div className="max-h-[60vh] overflow-y-auto pr-1">
              <ul className="space-y-1.5">
                {toc.map((item) => {
                  const isActive = activeId === item.id;

                  return (
                    <li key={item.id} className={item.level === 3 ? "ml-3" : ""}>
                      <button
                        type="button"
                        onClick={(e) => handleClick(e, item.id)}
                        className={`
                          w-full text-left text-[13px]
                          transition-colors duration-200
                          ${
                            isActive
                              ? "text-[#00E2E2]"
                              : "text-neutral-400 hover:text-neutral-100"
                          }
                        `}
                      >
                        {item.text}
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>

            <button
              type="button"
              onClick={() =>
                window.scrollTo({ top: 0, behavior: "smooth" })
              }
              className="
                mt-4 w-full text-[11px] uppercase tracking-[0.18em]
                text-neutral-500 hover:text-[#00C2C2]
                transition-colors duration-200
              "
            >
              Back to top ↑
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </aside>
  );
}
