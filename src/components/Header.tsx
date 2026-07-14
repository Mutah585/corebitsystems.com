"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, useEffect, useRef, useCallback, useMemo } from "react";
import { usePathname } from "next/navigation";
import { useScrollLock } from "@/hooks/useScrollLock";

interface HeaderProps {
  dict: {
    nav: {
      home: string;
      services: string;
      blog: string;
      about: string;
      contact: string;
    };
    home: {
      cta: string;
    };
  };
  lang: string;
}

interface NavItem {
  name: string;
  path: string;
}

export default function Header({ dict, lang }: HeaderProps) {
  const pathname = usePathname();

  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const panelRef = useRef<HTMLDivElement>(null);
  const startX = useRef<number | null>(null);

  /* ---------------- SCROLL LOCK ---------------- */
  useScrollLock(menuOpen);

  /* ---------------- NAV ---------------- */
  const withLang = useCallback(
    (path: string) => (path === "/" ? `/${lang}` : `/${lang}${path}`),
    [lang]
  );

  // ❌ Desktop — БЕЗ Home
  const desktopNavItems: NavItem[] = useMemo(
    () => [
      { name: dict.nav.services, path: withLang("/services") },
      { name: dict.nav.blog, path: withLang("/blog") },
      { name: dict.nav.about, path: withLang("/about") },
      { name: dict.nav.contact, path: withLang("/contact") },
    ],
    [dict.nav, withLang]
  );

  // ✅ Mobile — С Home
  const mobileNavItems: NavItem[] = useMemo(
    () => [
      { name: dict.nav.home, path: withLang("/") },
      { name: dict.nav.services, path: withLang("/services") },
      { name: dict.nav.blog, path: withLang("/blog") },
      { name: dict.nav.about, path: withLang("/about") },
      { name: dict.nav.contact, path: withLang("/contact") },
    ],
    [dict.nav, withLang]
  );

  const isActive = useCallback(
    (path: string) => {
      if (!pathname) return false;

      // Home: /en или /en/
      if (path === `/${lang}`) {
        return pathname === `/${lang}` || pathname === `/${lang}/`;
      }

      // Остальные: начинается с /en/...
      return pathname.startsWith(path);
    },
    [pathname, lang]
  );

  /* ---------------- SCROLL STATE ---------------- */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* ---------------- DRAG CLOSE (mobile) ---------------- */
  useEffect(() => {
    const el = panelRef.current;
    if (!el) return;

    const onStart = (e: TouchEvent) => {
      startX.current = e.touches[0].clientX;
    };

    const onMove = (e: TouchEvent) => {
      if (startX.current === null) return;
      const delta = startX.current - e.touches[0].clientX;
      if (delta > 60) setMenuOpen(false);
    };

    const onEnd = () => {
      startX.current = null;
    };

    el.addEventListener("touchstart", onStart, { passive: true });
    el.addEventListener("touchmove", onMove, { passive: true });
    el.addEventListener("touchend", onEnd);

    return () => {
      el.removeEventListener("touchstart", onStart);
      el.removeEventListener("touchmove", onMove);
      el.removeEventListener("touchend", onEnd);
    };
  }, []);

  const closeMenu = useCallback(() => setMenuOpen(false), []);
  const toggleMenu = useCallback(() => setMenuOpen((v) => !v), []);

  const handleGetQuote = useCallback(() => {
    window.location.href = `/${lang}/contact`;
    setMenuOpen(false);
  }, [lang]);

  /* ============================================================
     RENDER
  ============================================================ */
  return (
    <>
      {/* OVERLAY */}
      {menuOpen && (
        <button
          type="button"
          aria-label="Close menu"
          onClick={closeMenu}
          className="fixed inset-0 z-40 bg-black/40 backdrop-blur-sm"
        />
      )}

      {/* HEADER */}
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-[#0a0a0a]/90 backdrop-blur-xl shadow-lg"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          {/* LOGO → HOME */}
          <Link
            href={`/${lang}`}
            onClick={closeMenu}
            className="flex items-center group"
            aria-label="Home"
          >
            <div className="transition-transform duration-300 group-hover:scale-105">
              <Image
                src="/logo-dark.webp"
                alt="Corebit Systems"
                width={44}
                height={44}
                className="rounded-full"
                priority
              />
            </div>
            <span className="hidden sm:inline ml-4 font-semibold tracking-tight bg-gradient-to-r from-[#00C2C2] to-[#00a8a8] bg-clip-text text-transparent transition-all duration-300 group-hover:tracking-wider">
              Corebit Systems
            </span>
          </Link>

          {/* DESKTOP NAV + CTA */}
          <div className="hidden md:flex items-center gap-10">
            <nav className="flex gap-10 text-sm">
              {desktopNavItems.map((item) => {
                const active = isActive(item.path);
                return (
                  <Link
                    key={item.path}
                    href={item.path}
                    className={`relative transition ${
                      active
                        ? "text-white"
                        : "text-[#cfcfcf] hover:text-[#00C2C2]"
                    }`}
                  >
                    {item.name}
                    <span
                      className={`absolute left-0 -bottom-1 h-0.5 bg-[#00C2C2] transition-all ${
                        active ? "w-full" : "w-0 hover:w-full"
                      }`}
                    />
                  </Link>
                );
              })}
            </nav>

            {/* CTA */}
            <button
              type="button"
              onClick={handleGetQuote}
              className="
                group relative overflow-hidden
                h-12 px-7 rounded-full
                flex items-center gap-3
                bg-[#00C2C2]
                text-[#031818]
                text-sm font-semibold tracking-wide
                transition-all duration-300
                hover:shadow-[0_0_32px_rgba(0,194,194,0.55)]
                active:scale-[0.97]
              "
            >
              <span className="relative z-10 transition-transform duration-300 group-hover:-translate-x-0.5">
                {dict.home.cta}
              </span>
              <span className="relative z-10 transition-all duration-300 group-hover:translate-x-1.5">
                →
              </span>
              <span
                className="
                  pointer-events-none absolute inset-0
                  translate-x-[-130%]
                  bg-[linear-gradient(
                    120deg,
                    transparent 35%,
                    rgba(255,255,255,0.7),
                    transparent 70%
                  )]
                  transition-transform duration-700 ease-out
                  group-hover:translate-x-[130%]
                "
              />
            </button>
          </div>

          {/* BURGER */}
          <button
            type="button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            onClick={toggleMenu}
            className="md:hidden w-12 h-12 flex items-center justify-center"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="#00C2C2"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2.5}
                d={
                  menuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"
                }
              />
            </svg>
          </button>
        </div>
      </header>

      {/* MOBILE MENU */}
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label="Navigation"
        className={`
          fixed top-0 right-0 z-45 h-full w-[86vw] max-w-[380px]
          transform transition-transform duration-500 ease-out
          ${menuOpen ? "translate-x-0" : "translate-x-full"}
          backdrop-blur-3xl backdrop-saturate-150
          bg-[linear-gradient(
            180deg,
            rgba(10,10,10,0.75),
            rgba(10,10,10,0.45)
          )]
          shadow-2xl
        `}
      >
        <div className="relative pt-28 px-8 flex flex-col h-full">
          <nav className="space-y-10 text-[18px] tracking-wide">
            {mobileNavItems.map((item) => (
              <Link
                key={item.path}
                href={item.path}
                onClick={closeMenu}
                className="group relative block text-[#d6d6d6] hover:text-white transition"
              >
                <span className="absolute -left-4 top-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-[#00C2C2] opacity-0 group-hover:opacity-100 transition" />
                {item.name}
              </Link>
            ))}
          </nav>

          <button
            type="button"
            onClick={handleGetQuote}
            className="
              mt-auto mb-24 pb-[env(safe-area-inset-bottom)]
              h-12 px-8 rounded-2xl
              flex items-center justify-center
              bg-[#00C2C2]
              hover:bg-[#00b5b5]
              text-[#0a0a0a]
              text-sm font-semibold
              transition
            "
          >
            {dict.home.cta}
          </button>
        </div>
      </div>
    </>
  );
}
