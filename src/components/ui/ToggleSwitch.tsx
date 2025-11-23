// src/components/ui/ToggleSwitch.tsx
'use client';

import { motion, useAnimation } from 'framer-motion';
import { useEffect } from 'react';

interface ToggleSwitchProps {
  checked: boolean;
  onChange: () => void;
  label: string;
}

export default function ToggleSwitch({ checked, onChange, label }: ToggleSwitchProps) {
  const thumbControls = useAnimation();

  // iOS bounce / haptic feel
  useEffect(() => {
    thumbControls.start({
      scale: [1, 1.15, 0.95, 1],
      transition: { duration: 0.25, ease: "easeOut" }
    });
  }, [checked, thumbControls]);

  return (
    <label className="relative inline-flex items-center cursor-pointer select-none">
      {/* Native input */}
      <input
        type="checkbox"
        role="switch"
        checked={checked}
        onChange={onChange}
        aria-label={label}
        className="sr-only peer"
      />

      {/* TRACK (iOS look + Vercel glow) */}
      <span
        className={`
          w-[46px] h-[26px] rounded-full transition-all duration-300 relative
          ${checked ? 'bg-[#00C2C2]' : 'bg-[#2a303b]'}
        `}
      >
        {/* Vercel-like glow when ON */}
        {checked && (
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.7 }}
            className="
              absolute inset-0 rounded-full
              bg-[#00C2C2]/30 blur-md pointer-events-none
            "
          />
        )}
      </span>

      {/* THUMB with haptic bounce & iOS shadow */}
      <motion.span
        aria-hidden="true"
        animate={thumbControls}
        initial={false}
        transition={{ type: "spring", stiffness: 400, damping: 25 }}
        className="
          absolute top-[3px] left-[3px]
          w-[20px] h-[20px]
          bg-white rounded-full shadow-lg
          peer-checked:translate-x-[20px]
          transition-transform duration-300
        "
      />
    </label>
  );
}
