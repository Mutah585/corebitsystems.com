import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import './globals.css'
import Header from '@/components/Header'
import Footer from '@/components/Footer'

// Подключение шрифтов Google
const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
})

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
})

// SEO metadata + favicon + PWA manifest
export const metadata: Metadata = {
  title: 'Corebit Systems — IT-экосистема от VIP Transfer',
  description:
    'Corebit Systems — часть VIP Transfer. Международная IT-структура с инфраструктурой в Болгарии и Черногории, объединяющая техническую экспертизу, юридическую прозрачность и SaaS-направления.',
  openGraph: {
    title: 'Corebit Systems — IT-экосистема от VIP Transfer',
    description:
      'Corebit Systems — часть VIP Transfer. IT-экосистема с инфраструктурой в Болгарии и Черногории. SaaS, юридическая безопасность, экспорт.',
    url: 'https://corebitsystems.com',
    siteName: 'Corebit Systems',
    locale: 'ru_RU',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Corebit Systems — IT-экосистема от VIP Transfer',
    description:
      'Corebit Systems — часть VIP Transfer. IT-экосистема с инфраструктурой в Болгарии и Черногории. SaaS, юридическая безопасность, экспорт.',
  },
  metadataBase: new URL('https://corebitsystems.com'),

  // 🔹 Добавляем ссылку на PWA-манифест
  manifest: '/site.webmanifest',

  // 🔹 Можно сразу указать theme-color для мобильных браузеров
  themeColor: '#ffffff',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru">
      {/* <head> руками не нужен — Next сам соберёт его из metadata */}
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased bg-white text-gray-900`}>
        {/* Общий хедер сайта */}
        <Header />

        {/* Основной контент */}
        <main>{children}</main>

        {/* Футер сайта */}
        <Footer />
      </body>
    </html>
  )
}