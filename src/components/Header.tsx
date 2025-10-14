import Link from 'next/link'

export default function Header() {
  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        {/* Логотип / Название */}
        <Link href="/" className="text-2xl font-bold text-gray-900">
          Corebit Systems
        </Link>

        {/* Навигация */}
        <nav className="space-x-6 text-gray-700 font-medium">
          <Link href="/">Главная</Link>
          <Link href="/services">Услуги</Link>
          <Link href="/contact">Контакты</Link>
        </nav>
      </div>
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
