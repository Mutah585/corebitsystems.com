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

// SEO metadata + favicon + PWA manifest + OG banner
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

    // 🔹 Добавляем OG‑баннер (картинка для соцсетей)
    images: [
      {
        url: '/og-image.jpg', // помести баннер в /public/og-image.jpg
        width: 1200,
        height: 630,
        alt: 'Corebit Systems — IT-экосистема от VIP Transfer',
      },
    ],
  },

  twitter: {
    card: 'summary_large_image',
    title: 'Corebit Systems — IT-экосистема от VIP Transfer',
    description:
      'Corebit Systems — часть VIP Transfer. IT-экосистема с инфраструктурой в Болгарии и Черногории. SaaS, юридическая безопасность, экспорт.',

    // 🔹 Twitter тоже будет использовать этот баннер
    images: ['/og-image.jpg'],
  },

  metadataBase: new URL('https://corebitsystems.com'),

  // 🔹 Добавляем PWA-манифест
  manifest: '/site.webmanifest',

  // 🔹 Цвет адресной строки на мобильных
  themeColor: '#ffffff',

  // 🔹 Подключаем иконки
  icons: {
    icon: '/favicon.ico',
    shortcut: '/favicon-32x32.png',
    apple: '/apple-touch-icon.png',
    other: [
      {
        rel: 'icon',
        url: '/android-chrome-192x192.png',
        sizes: '192x192',
      },
      {
        rel: 'icon',
        url: '/android-chrome-512x512.png',
        sizes: '512x512',
      },
    ],
  },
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