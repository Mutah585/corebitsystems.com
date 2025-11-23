// components/Header.tsx
'use client';

import Link from 'next/link';
import { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { usePathname } from 'next/navigation';

// Правильные типы для пропсов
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

export default function Header({ dict, lang }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const menuRef = useRef<HTMLDivElement>(null);
  const startX = useRef<number | null>(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (menuOpen) {
      const scrollY = window.scrollY;
      document.body.style.position = 'fixed';
      document.body.style.top = `-${scrollY}px`;
      document.body.style.width = '100%';
    } else {
      const scrollY = document.body.style.top;
      document.body.style.position = '';
      document.body.style.top = '';
      document.body.style.width = '';
      window.scrollTo(0, parseInt(scrollY || '0') * -1);
    }
  }, [menuOpen]);

  useEffect(() => {
    const menu = menuRef.current;
    if (!menu) return;

    const handleTouchStart = (e: TouchEvent) => startX.current = e.touches[0].clientX;
    const handleTouchMove = (e: TouchEvent) => {
      if (!startX.current || !menuOpen) return;
      const diffX = startX.current - e.touches[0].clientX;
      if (diffX > 50) setMenuOpen(false);
    };
    const handleTouchEnd = () => startX.current = null;

    menu.addEventListener('touchstart', handleTouchStart);
    menu.addEventListener('touchmove', handleTouchMove);
    menu.addEventListener('touchend', handleTouchEnd);

    return () => {
      menu.removeEventListener('touchstart', handleTouchStart);
      menu.removeEventListener('touchmove', handleTouchMove);
      menu.removeEventListener('touchend', handleTouchEnd);
    };
  }, [menuOpen]);

  const handleGetQuote = () => {
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.location.href = `/${lang}/contact`;
    }
    setMenuOpen(false);
  };

  const closeMenu = () => setMenuOpen(false);

  // Используем переводы из словаря
  const navItems = [
    { name: dict.nav.home, path: '/' },
    { name: dict.nav.services, path: '/services' },
    { name: dict.nav.about, path: '/about' },
    { name: dict.nav.contact, path: '/contact' },
  ];

  const isActive = (path: string) => {
    if (path === '/') {
      return pathname === `/${lang}` || pathname === `/${lang}/`;
    }
    return pathname.startsWith(`/${lang}${path}`);
  };

  return (
    <>
      {/* Blur + затемнение */}
      <div
        className={`fixed inset-0 bg-black/60 backdrop-blur-md z-40 transition-opacity duration-500 ${
          menuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        onClick={closeMenu}
      />

      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-[#0a0a0a]/95 backdrop-blur-xl border-b border-[#00C2C2]/20 py-3 shadow-2xl shadow-[#00C2C2]/5'
            : 'bg-transparent border-b border-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          {/* ЛОГОТИП — ПУЛЬСАЦИЯ */}
          <Link href={`/${lang}`} className="flex items-center group relative" onClick={closeMenu}>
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
                scrolled ? 'text-lg' : 'text-xl'
              }`}
            >
              Corebit Systems
            </span>
          </Link>

          {/* ДЕСКТОП */}
          <div className="hidden md:flex items-center space-x-10">
            <nav className="flex space-x-10 text-sm font-medium">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  href={`/${lang}${item.path}`}
                  className={`relative group transition-all duration-300 transform hover:scale-105 ${
                    isActive(item.path) ? 'text-white' : 'text-[#cccccc] hover:text-white'
                  }`}
                >
                  {item.name}
                  <span
                    className={`absolute -bottom-1 left-0 h-0.5 bg-gradient-to-r from-[#00C2C2] to-[#00a8a8] transition-all duration-300 ${
                      isActive(item.path) ? 'w-full' : 'w-0 group-hover:w-full'
                    }`}
                  />
                </Link>
              ))}
            </nav>

            <button
              onClick={handleGetQuote}
              className="relative bg-gradient-to-r from-[#00C2C2] via-[#00a8a8] to-[#00C2C2] text-[#0a0a0a] font-bold px-8 py-3.5 rounded-2xl hover:shadow-2xl hover:shadow-[#00C2C2]/40 transition-all duration-500 transform hover:scale-110 active:scale-95 uppercase tracking-wider text-xs group overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 z-0" />
              <span className="relative z-10 flex items-center">
                {dict.home.cta}
                <svg className="w-4 h-4 ml-2 transform group-hover:translate-x-2 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </span>
            </button>
          </div>

          {/* БУРГЕР → КРЕСТИК — ПОВЕРХ ПАНЕЛИ */}
          <div className="md:hidden relative z-50">
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="relative w-12 h-12 flex items-center justify-center group"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            >
              <div className="absolute inset-0 bg-[#00C2C2]/20 rounded-full scale-0 group-hover:scale-110 transition-all duration-300" />

              {/* КРЕСТИК */}
              <svg
                className={`absolute w-6 h-6 transition-all duration-500 ease-in-out ${
                  menuOpen ? 'opacity-100 rotate-0 scale-100' : 'opacity-0 -rotate-180 scale-0'
                }`}
                style={{ pointerEvents: 'none' }}
                fill="none"
                viewBox="0 0 24 24"
              >
                <path
                  stroke="#00C2C2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2.5}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>

              {/* БУРГЕР */}
              <svg
                className={`absolute w-6 h-6 transition-all duration-500 ease-in-out ${
                  menuOpen ? 'opacity-0 rotate-180 scale-0' : 'opacity-100 rotate-0 scale-100'
                }`}
                style={{ pointerEvents: 'none' }}
                fill="none"
                viewBox="0 0 24 24"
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

        {/* МОБИЛЬНОЕ МЕНЮ — НЕ ПЕРЕКРЫВАЕТ КРЕСТИК */}
        <div
          ref={menuRef}
          className={`fixed top-0 right-0 h-full w-80 bg-gradient-to-br from-[#0a0a0a]/98 to-[#0f0f0f]/95 backdrop-blur-2xl shadow-2xl border-l border-[#00C2C2]/20 z-40 transform transition-transform duration-700 ease-out md:hidden overflow-hidden ${
            menuOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          <div className="px-8 pt-24 pb-8 overflow-y-auto h-full">
            <nav className="space-y-8">
              {navItems.map((item, index) => (
                <Link
                  key={item.path}
                  href={`/${lang}${item.path}`}
                  className={`block text-lg font-medium transition-all duration-700 ease-out transform ${
                    menuOpen ? 'translate-x-0 opacity-100' : '-translate-x-8 opacity-0'
                  } ${isActive(item.path) ? 'text-white' : 'text-[#cccccc] hover:text-white'}`}
                  onClick={() => {
                    closeMenu();
                    if (item.path === '/contact') handleGetQuote();
                  }}
                  style={{ transitionDelay: menuOpen ? `${index * 100 + 300}ms` : '0ms' }}
                >
                  <span className="flex items-center group">
                    <div
                      className={`w-2 h-2 bg-[#00C2C2] rounded-full transition-all duration-300 mr-3 shadow-md ${
                        isActive(item.path) ? 'opacity-100 scale-150 shadow-[#00C2C2]/50' : 'opacity-0 group-hover:opacity-100 group-hover:scale-150'
                      }`}
                    />
                    {item.name}
                  </span>
                </Link>
              ))}

              <button
                onClick={handleGetQuote}
                className={`w-full bg-gradient-to-r from-[#00C2C2] to-[#00a8a8] text-[#0a0a0a] font-bold px-8 py-4 rounded-2xl hover:shadow-2xl hover:shadow-[#00C2C2]/40 transition-all duration-700 transform hover:scale-105 active:scale-95 uppercase tracking-wider text-xs mt-12 relative overflow-hidden group ${
                  menuOpen ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
                }`}
                style={{ transitionDelay: menuOpen ? `${navItems.length * 100 + 300}ms` : '0ms' }}
              >
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 z-0" />
                <span className="relative z-10 flex items-center justify-center">
                  {dict.home.cta}
                  <svg className="w-4 h-4 ml-2 transform group-hover:translate-x-2 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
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
