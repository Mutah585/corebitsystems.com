"use client";

import { motion, useAnimation } from "framer-motion";
import { useEffect } from "react";

interface ToggleSwitchProps {
  checked: boolean;
  onChange: () => void;
  label: string;
}

export default function ToggleSwitch({
  checked,
  onChange,
  label,
}: ToggleSwitchProps) {
  const thumbControls = useAnimation();

  // iOS bounce
  useEffect(() => {
    thumbControls.start({
      scale: [1, 1.15, 0.95, 1],
      transition: { duration: 0.25, ease: "easeOut" },
    });
  }, [checked, thumbControls]);

  // notify global UI
  useEffect(() => {
    window.dispatchEvent(
      new Event(checked ? "language:open" : "language:close")
    );
  }, [checked]);

  return (
    <label className="relative inline-flex items-center cursor-pointer select-none">
      {/* hidden checkbox */}
      <input
        id="language-toggle-switch"
        name="language-toggle"
        type="checkbox"
        role="switch"
        aria-label={label}
        checked={checked}
        onChange={onChange}
        className="peer sr-only"
      />

      {/* TRACK */}
      <span
        className={`
          w-[46px] h-[26px] rounded-full relative transition-all duration-300 
          ${checked ? "bg-[#00C2C2]" : "bg-[#1a1a1a]"}
          shadow-[inset_0_0_10px_rgba(0,0,0,0.6)]
        `}
      >
        {/* Corebit glow */}
        {checked && (
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.7 }}
            className="
              absolute inset-0 rounded-full
              bg-[#00C2C2]/25 blur-lg 
              shadow-[0_0_25px_8px_rgba(0,194,194,0.35)]
              pointer-events-none
            "
          />
        )}

        {/* THUMB */}
        <motion.span
          aria-hidden="true"
          animate={thumbControls}
          transition={{ type: "spring", stiffness: 420, damping: 28 }}
          className="
            w-[20px] h-[20px]
            bg-white rounded-full
            shadow-[0_3px_8px_rgba(0,0,0,0.55),
                    0_0_8px_rgba(0,194,194,0.35)]
            pointer-events-none
            absolute top-[3px] left-[3px]
            peer-checked:translate-x-[20px]
            transition-transform duration-300
          "
        />
      </span>
    </label>
  );
}
