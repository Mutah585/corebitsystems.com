'use client';

import { useRouter, usePathname } from 'next/navigation';
import { languages, type Locale } from '@/lib/i18n';
import type { BlogPost } from '@/types/blog';

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';

export default function BlogLanguageSwitcher({
  currentLang,
  post,
}: {
  currentLang: Locale;
  post: BlogPost;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const reduceMotion = useReducedMotion();

  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // вычисляем ДО хуков, но НЕ делаем early-return
  const locales = (Object.keys(post.localeData) as Locale[]).filter(
    (l) => !!post.localeData[l]?.slug
  );

  const hasMultipleLocales = locales.length > 1;

  /* -------------------------------------------------------------
     PATH RESOLVER (slug-aware)
  ------------------------------------------------------------- */
  function resolveBlogPath(targetLocale: Locale): string | null {
    if (targetLocale === currentLang) return null;

    const localized = post.localeData[targetLocale];
    if (!localized?.slug) return null;

    return `/${targetLocale}/blog/${localized.slug}`;
  }

  /* -------------------------------------------------------------
     CHANGE LANGUAGE
  ------------------------------------------------------------- */
  function changeLanguage(lang: Locale) {
    const path = resolveBlogPath(lang);
    if (!path) return;

    document.cookie = `NEXT_LOCALE=${lang}; path=/; max-age=31536000`;
    setIsOpen(false);
    router.push(path);
  }

  /* -------------------------------------------------------------
     CLOSE ON ROUTE CHANGE
  ------------------------------------------------------------- */
  useEffect(() => {
    if (!hasMultipleLocales) return;
    setIsOpen(false);
  }, [pathname, hasMultipleLocales]);

  /* -------------------------------------------------------------
     CLOSE ON OUTSIDE CLICK
  ------------------------------------------------------------- */
  useEffect(() => {
    if (!isOpen || !hasMultipleLocales) return;

    const handler = (e: MouseEvent) => {
      if (!dropdownRef.current?.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, [isOpen, hasMultipleLocales]);

  // ✅ EARLY RETURN ТОЛЬКО ПОСЛЕ ВСЕХ ХУКОВ
  if (!hasMultipleLocales) return null;

  const currentLanguageName = languages[currentLang];

  return (
    <div
      ref={dropdownRef}
      className="fixed z-50 right-6 bottom-6 select-none"
    >
      <motion.button
        type="button"
        aria-haspopup="menu"
        aria-expanded={isOpen}
        onClick={() => setIsOpen((v) => !v)}
        whileTap={reduceMotion ? undefined : { scale: 0.97 }}
        className="
          px-4 py-2 rounded-full
          bg-[#0e0e0e]/70 backdrop-blur-xl
          border border-[#00C2C2]/30
          flex items-center gap-2 text-white text-sm
          shadow-[0_0_12px_rgba(0,194,194,0.25)]
          hover:bg-[#0e0e0e]/90
        "
      >
        {currentLanguageName}
        <svg
          className={`w-4 h-4 transition-transform ${
            isOpen ? 'rotate-180' : ''
          }`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 9l-7 7-7-7"
          />
        </svg>
      </motion.button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            role="menu"
            initial={reduceMotion ? false : { opacity: 0, y: 8, scale: 0.98 }}
            animate={reduceMotion ? {} : { opacity: 1, y: 0, scale: 1 }}
            exit={reduceMotion ? {} : { opacity: 0, y: 8, scale: 0.98 }}
            transition={{ duration: 0.15, ease: 'easeOut' }}
            className="
              absolute right-0 bottom-full mb-3
              w-44 p-2 rounded-xl
              border border-[#00C2C2]/25
              bg-[#0a0a0a]/70 backdrop-blur-2xl
              shadow-[0_0_24px_rgba(0,194,194,0.22)]
            "
          >
            {Object.entries(languages).map(([code, name]) => {
              const locale = code as Locale;
              const isCurrent = locale === currentLang;
              const hasLocale = !!post.localeData[locale]?.slug;

              return (
                <button
                  key={code}
                  type="button"
                  disabled={!hasLocale}
                  onClick={() => changeLanguage(locale)}
                  className={`
                    w-full text-left px-3 py-2 rounded-md text-sm
                    flex justify-between items-center
                    transition-all
                    ${
                      isCurrent
                        ? 'text-[#00C2C2] bg-[#00C2C2]/10 font-semibold'
                        : hasLocale
                        ? 'text-[#cccccc] hover:text-white hover:bg-white/5'
                        : 'text-[#555] cursor-not-allowed'
                    }
                  `}
                >
                  <span>{name}</span>
                  {isCurrent && <span>✓</span>}
                </button>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
