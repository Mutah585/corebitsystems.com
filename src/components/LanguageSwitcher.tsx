'use client';

import { usePathname } from 'next/navigation';
import { languages, Locale } from '@/lib/i18n';
import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function LanguageSwitcher({ currentLang }: { currentLang: Locale }) {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [lift, setLift] = useState(0); // ← теперь мы сами управляем высотой
  const dropdownRef = useRef<HTMLDivElement>(null);

  const changeLanguage = (lang: Locale) => {
    document.cookie = `NEXT_LOCALE=${lang}; path=/; max-age=31536000`;

    const segments = pathname.split('/');
    segments[1] = lang;
    const newPath = segments.join('/');

    window.location.href = newPath;
  };

  // --- Закрытие при клике вне
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (!dropdownRef.current?.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  // --- COREBIT SMART FOOTER AVOIDANCE 🚀 — он больше не исчезает
  useEffect(() => {
    const handleScroll = () => {
      const scrollBottom =
        document.documentElement.scrollHeight -
        window.innerHeight -
        window.scrollY;

      // Если до низа меньше 140px → поднимаем на 60px
      if (scrollBottom < 140) {
        setLift(60);
      } else {
        setLift(0);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.div
      ref={dropdownRef}
      animate={{ y: -lift }} // ← теперь НЕ уходит вниз, только вверх
      transition={{ type: "spring", stiffness: 160, damping: 20 }}
      className="fixed bottom-6 right-6 z-50 select-none"
    >

      {/* BUTTON */}
      <button
        type="button"
        onClick={() => setIsOpen(p => !p)}
        className="
          px-4 py-2 rounded-full
          bg-[#0e0e0e]/70 
          backdrop-blur-xl
          border border-[#00C2C2]/30
          flex items-center gap-2 text-white
          transition-all duration-300
          shadow-[0_0_8px_rgba(0,194,194,0.15)]
          hover:shadow-[0_0_18px_rgba(0,194,194,0.35)]
          hover:bg-[#0e0e0e]/90
        "
      >
        {languages[currentLang]}
        <svg
          className={`w-4 h-4 transition-transform ${isOpen ? 'rotate-180' : ''}`}
          fill="none" stroke="currentColor" viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {/* DROPDOWN */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 14, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.97 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="
              absolute bottom-[3.8rem] right-0 
              w-52 p-3 rounded-xl 
              border border-[#00C2C2]/25
              bg-[#0a0a0a]/60
              backdrop-blur-2xl
              shadow-[0_0_35px_rgba(0,194,194,0.18)]
              overflow-hidden
            "
          >

            {/* Noise */}
            <div className="absolute inset-0 opacity-[0.07] pointer-events-none"
                 style={{ backgroundImage:"url('https://grainy-gradients.vercel.app/noise.svg')" }}
            />

            {/* Neon aura */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.25 }}
              className="absolute inset-0 bg-[#00C2C2]/20 blur-2xl rounded-xl pointer-events-none"
            />

            {/* Corner lights */}
            <div className="absolute -top-3 -left-3 w-10 h-10 bg-[#00C2C2]/20 blur-2xl rounded-full pointer-events-none" />
            <div className="absolute -bottom-3 -right-3 w-10 h-10 bg-[#00C2C2]/25 blur-2xl rounded-full pointer-events-none" />

            {/* Border glow */}
            <div className="absolute inset-0 border border-[#00C2C2]/20 rounded-xl pointer-events-none" />

            {/* Inner glow */}
            <div className="absolute inset-0 rounded-xl shadow-[inset_0_0_25px_rgba(0,194,194,0.15)] pointer-events-none" />

            {Object.entries(languages).map(([code, name]) => {
              const selected = currentLang === code;

              return (
                <button
                  key={code}
                  type="button"
                  onClick={() => changeLanguage(code as Locale)}
                  className={`
                    relative z-10
                    w-full text-left px-4 py-2 rounded-md text-sm
                    transition-all flex justify-between items-center
                    ${selected
                      ? 'text-[#00C2C2] bg-[#00C2C2]/10 font-semibold'
                      : 'text-[#cccccc] hover:text-white hover:bg-white/5'
                    }
                  `}
                >
                  {name}

                  {selected && (
                    <motion.span
                      initial={{ opacity: 0, scale: 0.5 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="text-[#00C2C2]"
                    >
                      ✓
                    </motion.span>
                  )}
                </button>
              );
            })}

          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
