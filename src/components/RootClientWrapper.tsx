// src/components/RootClientWrapper.tsx
"use client";

import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";

interface Props {
  children: React.ReactNode;
}

export default function RootClientWrapper({ children }: Props) {
  // Фикс scroll-restore + стиль плавного появления
  useEffect(() => {
    // Отключаем авто-скролл браузера
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }
  }, []);

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key="corebit-root-wrapper"
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -6 }}
        transition={{
          duration: 0.35,
          ease: "easeOut",
        }}
        className="min-h-screen"
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}
