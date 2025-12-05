// src/components/blog/CodeHighlightClient.tsx
"use client";

import { useEffect } from "react";

export default function CodeHighlightClient() {
  useEffect(() => {
    (async () => {
      const Prism = await import("prismjs");

      // по необходимости расширяй
      await import("prismjs/components/prism-typescript");
      await import("prismjs/components/prism-javascript");
      await import("prismjs/components/prism-tsx");
      await import("prismjs/components/prism-jsx");

      Prism.highlightAll();
    })();
  }, []);

  return null;
}
