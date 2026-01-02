// src/components/ui/Reveal.tsx
"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

type RevealOptions = {
  selector?: string;
  rootMargin?: string;
  threshold?: number;
  once?: boolean;
};

const DEFAULTS: Required<RevealOptions> = {
  selector: "[data-reveal]",
  rootMargin: "0px 0px -10% 0px",
  threshold: 0.15,
  once: true,
};

export default function Reveal(options: RevealOptions = {}) {
  const pathname = usePathname();

  useEffect(() => {
    const opts = { ...DEFAULTS, ...options };

    const elements = Array.from(
      document.querySelectorAll<HTMLElement>(opts.selector)
    );

    if (elements.length === 0) return;

    // 🧠 Respect prefers-reduced-motion
    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // ❌ No IntersectionObserver support or motion disabled → show all
    if (
      prefersReducedMotion ||
      !("IntersectionObserver" in window)
    ) {
      elements.forEach((el) => {
        el.classList.add("is-visible");
        el.style.transitionDelay = "0ms";
      });
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;

          const el = entry.target as HTMLElement;
          const delay = Number(el.dataset.revealDelay ?? 0);

          if (delay > 0) {
            el.style.transitionDelay = `${delay}ms`;
          }

          el.classList.add("is-visible");

          if (opts.once) observer.unobserve(el);
        });
      },
      {
        rootMargin: opts.rootMargin,
        threshold: opts.threshold,
      }
    );

    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();

    // options — intentionally excluded (config object)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  return null;
}
