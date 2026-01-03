'use client';

import { usePathname, useRouter } from 'next/navigation';
import { languages, type Locale } from '@/lib/i18n';
import type { BlogPost } from '@/types/blog';

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';

export default function LanguageSwitcher({
  currentLang,
  post,
}: {
  currentLang: Locale;
  post?: BlogPost;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const reduceMotion = useReducedMotion();

  const [isOpen, setIsOpen] = useState(false);

  const dropdownRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const itemsRef = useRef<Array<HTMLButtonElement | null>>([]);

  /* -------------------------------------------------------------
     BLOG — localized path resolver
  ------------------------------------------------------------- */
  function getLocalizedBlogPath(
    post: BlogPost,
    targetLocale: Locale
  ): string {
    const localized = post.localeData[targetLocale];

    if (!localized?.slug) {
      // fallback (лучше, чем 404)
      return `/${targetLocale}/blog/${post.slug}`;
    }

    return `/${targetLocale}/blog/${localized.slug}`;
  }

  /* -------------------------------------------------------------
     CHANGE LANGUAGE — i18n SAFE
  ------------------------------------------------------------- */
  const changeLanguage = (lang: Locale) => {
    if (lang === currentLang) {
      setIsOpen(false);
      return;
    }

    // сохраняем cookie (middleware / SSR)
    document.cookie = `NEXT_LOCALE=${lang}; path=/; max-age=31536000`;

    // 🧠 BLOG POST PAGE — slug-aware
    if (post && pathname.includes('/blog/')) {
      const newPath = getLocalizedBlogPath(post, lang);
      setIsOpen(false);
      router.push(newPath);
      return;
    }

    // 🌍 DEFAULT BEHAVIOR (всё как раньше)
    const parts = pathname.split('/').filter(Boolean);

    if (languages[parts[0] as Locale]) {
      parts[0] = lang;
    } else {
      parts.unshift(lang);
    }

    const newPath = '/' + parts.join('/');
    setIsOpen(false);
    router.push(newPath);
  };

  /* -------------------------------------------------------------
     CLOSE ON ROUTE CHANGE
  ------------------------------------------------------------- */
  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  /* -------------------------------------------------------------
     CLOSE ON OUTSIDE CLICK
  ------------------------------------------------------------- */
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (!dropdownRef.current?.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  /* -------------------------------------------------------------
     KEYBOARD NAVIGATION
  ------------------------------------------------------------- */
  useEffect(() => {
    if (!isOpen) return;

    const handler = (e: KeyboardEvent) => {
      const currentIndex = itemsRef.current.findIndex(
        el => el === document.activeElement
      );

      if (e.key === 'Escape') {
        e.preventDefault();
        setIsOpen(false);
        buttonRef.current?.focus();
      }

      if (e.key === 'ArrowDown') {
        e.preventDefault();
        const next = (currentIndex + 1) % itemsRef.current.length;
        itemsRef.current[next]?.focus();
      }

      if (e.key === 'ArrowUp') {
        e.preventDefault();
        const prev =
          (currentIndex - 1 + itemsRef.current.length) %
          itemsRef.current.length;
        itemsRef.current[prev]?.focus();
      }
    };

    document.addEventListener('keydown', handler);
    return () => document.removeEventListener('keydown', handler);
  }, [isOpen]);

  const currentLanguageName = languages[currentLang];

  return (
    <div
      ref={dropdownRef}
      className="
        fixed z-50 select-none
        bottom-[calc(1.5rem+env(safe-area-inset-bottom))]
        right-[calc(1.5rem+env(safe-area-inset-right))]
      "
    >
      {/* TOGGLE BUTTON */}
      <motion.button
        ref={buttonRef}
        type="button"
        aria-label={`Language: ${currentLanguageName}`}
        aria-haspopup="menu"
        aria-expanded={isOpen}
        onClick={() => setIsOpen(p => !p)}
        whileTap={reduceMotion ? undefined : { scale: 0.97 }}
        className="
          px-4 py-2 rounded-full
          bg-[#0e0e0e]/70 backdrop-blur-xl
          border border-[#00C2C2]/30
          flex items-center gap-2 text-white
          transition-all duration-200
          shadow-[0_0_10px_rgba(0,194,194,0.18)]
          hover:shadow-[0_0_22px_rgba(0,194,194,0.35)]
          hover:bg-[#0e0e0e]/90
          focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00C2C2]/50
        "
      >
        {currentLanguageName}
        <svg
          className={`w-4 h-4 transition-transform ${isOpen ? 'rotate-180' : ''}`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 9l-7 7-7-7"
          />
        </svg>
      </motion.button>

      {/* MENU */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            role="menu"
            aria-label="Language options"
            initial={reduceMotion ? false : { opacity: 0, y: 12, scale: 0.97 }}
            animate={reduceMotion ? {} : { opacity: 1, y: 0, scale: 1 }}
            exit={reduceMotion ? {} : { opacity: 0, y: 12, scale: 0.97 }}
            transition={{ duration: 0.18, ease: 'easeOut' }}
            className="
              absolute bottom-[3.8rem] right-0
              w-52 p-3 rounded-xl
              border border-[#00C2C2]/25
              bg-[#0a0a0a]/65 backdrop-blur-2xl
              shadow-[0_0_28px_rgba(0,194,194,0.22)]
            "
          >
            {Object.entries(languages).map(([code, name], index) => {
              const selected = currentLang === code;

              return (
                <button
                  key={code}
                  ref={el => {
                    itemsRef.current[index] = el;
                  }}
                  type="button"
                  aria-current={selected ? 'true' : undefined}
                  onClick={() => changeLanguage(code as Locale)}
                  className={`
                    w-full text-left px-4 py-2 rounded-md text-sm
                    flex justify-between items-center
                    transition-all
                    focus:outline-none focus-visible:bg-white/10
                    ${
                      selected
                        ? 'text-[#00C2C2] bg-[#00C2C2]/10 font-semibold'
                        : 'text-[#cccccc] hover:text-white hover:bg-white/5'
                    }
                  `}
                >
                  <span>{name}</span>
                  {selected && (
                    <span className="text-[#00C2C2]" aria-hidden="true">
                      ✓
                    </span>
                  )}
                </button>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
