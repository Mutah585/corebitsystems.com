// src/components/ui/VSCodeCursor.tsx
"use client";

import { motion } from "framer-motion";

interface VSCodeCursorProps {
  active: boolean;
  height?: number;
}

export default function VSCodeCursor({ active, height = 28 }: VSCodeCursorProps) {
  return (
    <motion.span
      aria-hidden="true"
      className="relative inline-block"
      animate={{
        opacity: active ? [1, 1, 0.35, 1] : 0,
        filter: active ? ["blur(0px)", "blur(1px)", "blur(0.5px)", "blur(0px)"] : "blur(0px)",
      }}
      transition={{
        duration: 0.9,
        repeat: Infinity,
        ease: "easeInOut",
      }}
      style={{
        width: "2px",
        height: `${height}px`,
        marginLeft: "4px",
      }}
    >
      {/* Corebit core line */}
      <span
        className="absolute inset-0 bg-[#00C2C2] rounded-sm"
      />

      {/* 🔥 Outer neon glow — Corebit Signature */}
      <span
        className="absolute inset-0 rounded-sm"
        style={{
          background: "#00C2C2",
          filter: "blur(6px)",
          opacity: 0.45,
        }}
      />

      {/* 🔥 Soft aura glow */}
      <span
        className="absolute inset-0 rounded-sm"
        style={{
          background: "#00C2C2",
          filter: "blur(12px)",
          opacity: 0.20,
        }}
      />
    </motion.span>
  );
}
