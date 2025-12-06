// src/components/blog/CodeHighlightClient.tsx
"use client";

import { useEffect } from "react";
import Prism from "prismjs";

// Базовые стили Prism (ваши, кастомные)
import "@/app/styles/prism-theme.css";

export default function CodeHighlightClient() {
  useEffect(() => {
    async function load() {
      // Всегда сначала базовые языки
      await import("prismjs/components/prism-markup");
      await import("prismjs/components/prism-css");
      await import("prismjs/components/prism-clike");
      await import("prismjs/components/prism-javascript");
      await import("prismjs/components/prism-typescript");

      // Затем JSX / TSX — они зависят от js/ts
      await import("prismjs/components/prism-jsx");
      await import("prismjs/components/prism-tsx");

      // Доп. языки
      await import("prismjs/components/prism-json");
      await import("prismjs/components/prism-bash");
      await import("prismjs/components/prism-diff");

      // Переподсветить всё
      Prism.highlightAll();
    }

    load().catch((err) => {
      console.error("Prism load error:", err);
    });
  }, []);

  return null;
}