// src/components/Header.tsx
'use client'
import Link from 'next/link'
import { useState } from 'react'
import Image from 'next/image'  // <-- импортируем Image

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  return (
    <header className="bg-[#0a0a0a] text-[#ededed] sticky top-0 z-50 border-b border-[#333333]">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        {/* Логотип — оптимизированный Image */}
        <Link href="/" className="flex items-center">
          <Image 
            src="/logo-dark.png"  // <-- твой PNG в /public/logo.png
            alt="Corebit Systems Logo"
            width={48}
            height={48}
            className="mr-2"
            priority  // <-- грузим сразу, т.к. в хедере
          />
          <span className="text-2xl font-bold text-[#00C2C2] hidden sm:inline">
            Corebit Systems
          </span>
        </Link>

        {/* Навигация + кнопка — десктоп */}
        <div className="hidden md:flex items-center space-x-8">
          <nav className="space-x-6 text-sm font-medium">
            <Link href="/" className="hover:text-[#00C2C2] transition">Главная</Link>
            <Link href="/services" className="hover:text-[#00C2C2] transition">Услуги</Link>
            <Link href="/contact" className="hover:text-[#00C2C2] transition">Контакты</Link>
          </nav>
          <button className="bg-[#00C2C2] text-[#0a0a0a] font-bold px-6 py-3 rounded-md hover:bg-[#00C2C2]/80 transition uppercase tracking-wide text-xs">
            Get a Free Quote
          </button>
        </div>

        {/* Бургер — мобильные */}
        <div className="md:hidden">
          <button
            className="text-[#ededed] text-2xl"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? "Закрыть меню" : "Открыть меню"}
          >
            {menuOpen ? "×" : "☰"}
          </button>
        </div>
      </div>

      {/* Мобильное меню */}
      {menuOpen && (
        <nav className="md:hidden px-6 pb-4 space-y-2 text-sm font-medium">
          <Link href="/" className="block hover:text-[#00C2C2] transition">Главная</Link>
          <Link href="/services" className="block hover:text-[#00C2C2] transition">Услуги</Link>
          <Link href="/contact" className="block hover:text-[#00C2C2] transition">Контакты</Link>
          <button className="w-full bg-[#00C2C2] text-[#0a0a0a] font-bold px-6 py-3 rounded-md hover:bg-[#00C2C2]/80 transition uppercase tracking-wide text-xs mt-2">
            Get a Free Quote
          </button>
        </nav>
      )}
    </header>
  )
}