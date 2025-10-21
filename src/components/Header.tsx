'use client'
import Link from 'next/link'
import { useState } from 'react'

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  return (
    <header className="bg-corebit-dark text-corebit-light sticky top-0 z-50 border-b border-corebit-muted">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        {/* Логотип */}
        <Link href="/" className="text-2xl font-bold text-corebit-accent">
          Corebit Systems
        </Link>
        {/* Навигация — десктоп */}
        <nav className="space-x-6 text-sm font-medium hidden md:flex">
          <Link href="/" className="hover:text-corebit-accent transition">Главная</Link>
          <Link href="/services" className="hover:text-corebit-accent transition">Услуги</Link>
          <Link href="/contact" className="hover:text-corebit-accent transition">Контакты</Link>
        </nav>
        <div className="bg-corebit-dark text-corebit-light p-4">
  Tailwind работает!
</div>
        {/* Бургер-кнопка — только на мобильных */}
        <div className="md:hidden">
          <button
            className="text-corebit-light text-2xl"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? "Закрыть меню" : "Открыть меню"}
          >
            {menuOpen ? "×" : "☰"}
          </button>
        </div>
      </div>
      {/* Навигация — мобильная */}
      {menuOpen && (
        <nav className="md:hidden px-6 pb-4 space-y-2 text-sm font-medium">
          <Link href="/" className="block hover:text-corebit-accent transition">Главная</Link>
          <Link href="/services" className="block hover:text-corebit-accent transition">Услуги</Link>
          <Link href="/contact" className="block hover:text-corebit-accent transition">Контакты</Link>
        </nav>
      )}
    </header>
  )
}

export const metadata = {
  title: 'Corebit Systems — Международная IT-инфраструктура',
  description: 'Corebit Systems — международная структура, объединяющая IT-экспертизу, юридическую прозрачность и современные SaaS-решения.',
  openGraph: {
    title: 'Corebit Systems — Международная IT-инфраструктура',
    description: 'IT-экосистема с инфраструктурой в Болгарии и Черногории. SaaS, юридическая безопасность, экспорт.',
    url: 'https://corebitsystems.com',
    siteName: 'Corebit Systems',
    locale: 'ru_RU',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Corebit Systems — Международная IT-инфраструктура',
    description: 'IT-экосистема с инфраструктурой в Болгарии и Черногории. SaaS, юридическая безопасность, экспорт.',
  },
}