// src/components/blog/TocSidebar.tsx
"use client";

import { useEffect, useState } from "react";
import type { TocItem } from "@/lib/blog/toc";

export default function TocSidebar({ toc }: { toc: TocItem[] }) {
  const [activeId, setActiveId] = useState<string | null>(null);

  useEffect(() => {
    const handler = () => {
      let current = null;

      toc.forEach((item) => {
        const el = document.getElementById(item.id);
        if (el) {
          const top = el.getBoundingClientRect().top;
          if (top <= 120) current = item.id;
        }
      });

      setActiveId(current);
    };

    window.addEventListener("scroll", handler);
    handler(); // initial
    return () => window.removeEventListener("scroll", handler);
  }, [toc]);

  if (!toc.length) return null;

  return (
    <aside className="hidden xl:block fixed right-10 top-40 w-60">
      <h4 className="text-neutral-400 uppercase tracking-wide mb-4 text-sm">
        Contents
      </h4>

      <ul className="space-y-2">
        {toc.map((item) => (
          <li key={item.id} className={item.level === 3 ? "ml-4" : ""}>
            <a
              href={`#${item.id}`}
              className={`
                block text-sm transition
                ${
                  activeId === item.id
                    ? "text-[#00C2C2]"
                    : "text-neutral-500 hover:text-neutral-300"
                }
              `}
            >
              {item.text}
            </a>
          </li>
        ))}
      </ul>
    </aside>
  );
}
