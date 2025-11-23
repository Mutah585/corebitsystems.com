// components/Header.tsx
"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, useEffect, useRef, useCallback, useMemo } from "react";
import { usePathname } from "next/navigation";

interface HeaderProps {
  dict: {
    nav: {
      home: string;
      services: string;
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
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const menuRef = useRef<HTMLDivElement | null>(null);
  const startX = useRef<number | null>(null);
  const scrollLockRef = useRef<number>(0);

  /* --------------------------------------------------------
   * Навигация (мемоизированный список)
   * ------------------------------------------------------ */
  const navItems: NavItem[] = useMemo(
    () => [
      { name: dict.nav.home, path: "/" },
      { name: dict.nav.services, path: "/services" },
      { name: dict.nav.about, path: "/about" },
      { name: dict.nav.contact, path: "/contact" },
    ],
    [dict.nav.home, dict.nav.services, dict.nav.about, dict.nav.contact]
  );

  const isActive = useCallback(
    (path: string) => {
      if (!pathname) return false;
      if (path === "/") {
        return pathname === `/${lang}` || pathname === `/${lang}/`;
      }
      return pathname.startsWith(`/${lang}${path}`);
    },
    [pathname, lang]
  );

  /* --------------------------------------------------------
   * Scroll state (header blur / border / shadow)
   * ------------------------------------------------------ */
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  /* --------------------------------------------------------
   * Scroll-lock для body при открытом меню
   * ------------------------------------------------------ */
  useEffect(() => {
    if (menuOpen) {
      scrollLockRef.current = window.scrollY;
      document.body.style.position = "fixed";
      document.body.style.top = `-${scrollLockRef.current}px`;
      document.body.style.width = "100%";
    } else {
      const top = document.body.style.top;
      document.body.style.position = "";
      document.body.style.top = "";
      document.body.style.width = "";
      if (top) {
        const y = parseInt(top, 10) * -1;
        if (!Number.isNaN(y)) {
          window.scrollTo(0, y);
        }
      }
    }
  }, [menuOpen]);

  /* --------------------------------------------------------
   * Swipe to close на мобильном меню
   * ------------------------------------------------------ */
  useEffect(() => {
    const menu = menuRef.current;
    if (!menu) return;

    const handleTouchStart = (e: TouchEvent) => {
      startX.current = e.touches[0].clientX;
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (!startX.current || !menuOpen) return;
      const diffX = startX.current - e.touches[0].clientX;
      if (diffX > 50) {
        setMenuOpen(false);
      }
    };

    const handleTouchEnd = () => {
      startX.current = null;
    };

    menu.addEventListener("touchstart", handleTouchStart, { passive: true });
    menu.addEventListener("touchmove", handleTouchMove, { passive: true });
    menu.addEventListener("touchend", handleTouchEnd);

    return () => {
      menu.removeEventListener("touchstart", handleTouchStart);
      menu.removeEventListener("touchmove", handleTouchMove);
      menu.removeEventListener("touchend", handleTouchEnd);
    };
  }, [menuOpen]);

  /* --------------------------------------------------------
   * CTA: Get quote / Contact
   * ------------------------------------------------------ */
  const handleGetQuote = useCallback(() => {
    const contactSection = document.getElementById("contact");
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: "smooth" });
    } else {
      window.location.href = `/${lang}/contact`;
    }
    setMenuOpen(false);
  }, [lang]);

  const closeMenu = useCallback(() => setMenuOpen(false), []);

  /* --------------------------------------------------------
   * RENDER
   * ------------------------------------------------------ */
  return (
    <>
      {/* Overlay: blur + затемнение для мобильного меню */}
      <div
        className={`fixed inset-0 bg-black/60 backdrop-blur-md z-40 transition-opacity duration-500 ${
          menuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
        aria-hidden="true"
        onClick={closeMenu}
      />

      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-[#0a0a0a]/95 backdrop-blur-xl border-b border-[#00C2C2]/20 py-3 shadow-2xl shadow-[#00C2C2]/5"
            : "bg-transparent border-b border-transparent py-5"
        }`}
        role="banner"
        itemScope
        itemType="https://schema.org/WebSite"
      >
        {/* Микроразметка WebSite (SEO, не влияет на UI) */}
        <meta itemProp="name" content="Corebit Systems" />
        <meta itemProp="url" content="https://corebitsystems.com" />

        {/* potentialAction: SearchAction — описываем поиск на сайте (микроданные) */}
        <div
          itemProp="potentialAction"
          itemScope
          itemType="https://schema.org/SearchAction"
          className="hidden"
        >
          <meta
            itemProp="target"
            content="https://corebitsystems.com/search?q={search_term_string}"
          />
          <meta itemProp="query-input" content="required name=search_term_string" />
        </div>

        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          {/* ЛОГОТИП — Corebit Systems */}
          <Link
            href={`/${lang}`}
            className="flex items-center group relative"
            onClick={closeMenu}
            aria-label="Corebit Systems — Home"
          >
            <div className="relative">
              <div className="absolute inset-0 bg-[#00C2C2] rounded-full opacity-0 group-hover:opacity-30 blur-xl animate-pulse transition-opacity duration-700" />
              <div className="absolute inset-0 bg-gradient-to-r from-[#00C2C2] to-[#00a8a8] rounded-full scale-110 opacity-0 group-hover:opacity-100 transition-all duration-500" />
              <div className="relative bg-[#0a0a0a] rounded-full p-1.5 group-hover:bg-[#0a0a0a]/90 transition-all duration-300 shadow-lg">
                <Image
                  src="/logo-dark.png"
                  alt="Corebit Systems Logo"
                  width={44}
                  height={44}
                  className="rounded-full transition-all duration-700 group-hover:scale-125 group-hover:rotate-12 shadow-md"
                  priority
                />
              </div>
              <div className="absolute inset-0 bg-[#00C2C2] rounded-full opacity-0 group-hover:opacity-20 blur-md animate-ping transition-opacity duration-700 -z-10" />
            </div>
            <span
              className={`text-2xl font-bold bg-gradient-to-r from-[#00C2C2] to-[#00a8a8] bg-clip-text text-transparent hidden sm:inline ml-4 tracking-tight transition-all duration-500 group-hover:tracking-wider ${
                scrolled ? "text-lg" : "text-xl"
              }`}
            >
              Corebit Systems
            </span>
          </Link>

          {/* ДЕСКТОП НАВИГАЦИЯ */}
          <div className="hidden md:flex items-center space-x-10">
            <nav
              className="flex space-x-10 text-sm font-medium"
              role="navigation"
              aria-label="Main navigation"
            >
              {navItems.map((item) => {
                const active = isActive(item.path);
                return (
                  <Link
                    key={item.path}
                    href={`/${lang}${item.path}`}
                    className={`relative group transition-all duration-300 transform hover:scale-105 ${
                      active ? "text-white" : "text-[#cccccc] hover:text-white"
                    }`}
                    aria-current={active ? "page" : undefined}
                  >
                    {item.name}
                    <span
                      className={`absolute -bottom-1 left-0 h-0.5 bg-gradient-to-r from-[#00C2C2] to-[#00a8a8] transition-all duration-300 ${
                        active ? "w-full" : "w-0 group-hover:w-full"
                      }`}
                    />
                  </Link>
                );
              })}
            </nav>

            <button
              type="button"
              onClick={handleGetQuote}
              className="relative bg-gradient-to-r from-[#00C2C2] via-[#00a8a8] to-[#00C2C2] text-[#0a0a0a] font-bold px-8 py-3.5 rounded-2xl hover:shadow-2xl hover:shadow-[#00C2C2]/40 transition-all duration-500 transform hover:scale-110 active:scale-95 uppercase tracking-wider text-xs group overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 z-0" />
              <span className="relative z-10 flex items-center">
                {dict.home.cta}
                <svg
                  className="w-4 h-4 ml-2 transform group-hover:translate-x-2 transition-transform duration-300"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M13 7l5 5m0 0l-5 5m5-5H6"
                  />
                </svg>
              </span>
            </button>
          </div>

          {/* БУРГЕР-КНОПКА (МОБИЛЬНОЕ МЕНЮ) */}
          <div className="md:hidden relative z-50">
            <button
  type="button"
  onClick={() => setMenuOpen((prev) => !prev)}
  className="relative w-12 h-12 flex items-center justify-center group"
  aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
  aria-expanded={menuOpen ? true : false}       // 🔥 boolean гарантирован
  aria-haspopup="true"
  aria-controls="corebit-mobile-menu"
>
              <div className="absolute inset-0 bg-[#00C2C2]/20 rounded-full scale-0 group-hover:scale-110 transition-all duration-300" />

              {/* Крестик */}
              <svg
                className={`absolute w-6 h-6 transition-all duration-500 ease-in-out ${
                  menuOpen ? "opacity-100 rotate-0 scale-100" : "opacity-0 -rotate-180 scale-0"
                }`}
                style={{ pointerEvents: "none" }}
                fill="none"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  stroke="#00C2C2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2.5}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>

              {/* Бургер */}
              <svg
                className={`absolute w-6 h-6 transition-all duration-500 ease-in-out ${
                  menuOpen ? "opacity-0 rotate-180 scale-0" : "opacity-100 rotate-0 scale-100"
                }`}
                style={{ pointerEvents: "none" }}
                fill="none"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  stroke="#00C2C2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2.5}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            </button>
          </div>
        </div>

        {/* МОБИЛЬНОЕ МЕНЮ */}
        <div
          id="corebit-mobile-menu"
          ref={menuRef}
          className={`fixed top-0 right-0 h-full w-80 bg-gradient-to-br from-[#0a0a0a]/98 to-[#0f0f0f]/95 backdrop-blur-2xl shadow-2xl border-l border-[#00C2C2]/20 z-40 transform transition-transform duration-700 ease-out md:hidden overflow-hidden ${
            menuOpen ? "translate-x-0" : "translate-x-full"
          }`}
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
        >
          <div className="px-8 pt-24 pb-8 overflow-y-auto h-full">
            <nav className="space-y-8" role="navigation" aria-label="Mobile main navigation">
              {navItems.map((item, index) => {
                const active = isActive(item.path);
                return (
                  <Link
                    key={item.path}
                    href={`/${lang}${item.path}`}
                    className={`block text-lg font-medium transition-all duration-700 ease-out transform ${
                      menuOpen ? "translate-x-0 opacity-100" : "-translate-x-8 opacity-0"
                    } ${active ? "text-white" : "text-[#cccccc] hover:text-white"}`}
                    onClick={() => {
                      closeMenu();
                      if (item.path === "/contact") {
                        handleGetQuote();
                      }
                    }}
                    aria-current={active ? "page" : undefined}
                    style={{
                      transitionDelay: menuOpen ? `${index * 100 + 300}ms` : "0ms",
                    }}
                  >
                    <span className="flex items-center group">
                      <div
                        className={`w-2 h-2 bg-[#00C2C2] rounded-full transition-all duration-300 mr-3 shadow-md ${
                          active
                            ? "opacity-100 scale-150 shadow-[#00C2C2]/50"
                            : "opacity-0 group-hover:opacity-100 group-hover:scale-150"
                        }`}
                      />
                      {item.name}
                    </span>
                  </Link>
                );
              })}

              <button
                type="button"
                onClick={handleGetQuote}
                className={`w-full bg-gradient-to-r from-[#00C2C2] to-[#00a8a8] text-[#0a0a0a] font-bold px-8 py-4 rounded-2xl hover:shadow-2xl hover:shadow-[#00C2C2]/40 transition-all duration-700 transform hover:scale-105 active:scale-95 uppercase tracking-wider text-xs mt-12 relative overflow-hidden group ${
                  menuOpen ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
                }`}
                style={{
                  transitionDelay: menuOpen ? `${navItems.length * 100 + 300}ms` : "0ms",
                }}
              >
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 z-0" />
                <span className="relative z-10 flex items-center justify-center">
                  {dict.home.cta}
                  <svg
                    className="w-4 h-4 ml-2 transform group-hover:translate-x-2 transition-transform duration-300"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M13 7l5 5m0 0l-5 5m5-5H6"
                    />
                  </svg>
                </span>
              </button>
            </nav>
          </div>
        </div>
      </header>
    </>
  );
}
