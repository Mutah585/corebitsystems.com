import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import './globals.css'
import Header from '@/components/Header'

// Подключение шрифтов
const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
})

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
})

// SEO metadata
export const metadata: Metadata = {
  title: 'Corebit Systems — Международная IT-инфраструктура',
  description:
    'Corebit Systems — международная структура, объединяющая IT-экспертизу, юридическую прозрачность и современные SaaS-решения.',
  openGraph: {
    title: 'Corebit Systems — Международная IT-инфраструктура',
    description:
      'IT-экосистема с инфраструктурой в Болгарии и Черногории. SaaS, юридическая безопасность, экспорт.',
    url: 'https://corebitsystems.com',
    siteName: 'Corebit Systems',
    locale: 'ru_RU',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Corebit Systems — Международная IT-инфраструктура',
    description:
      'IT-экосистема с инфраструктурой в Болгарии и Черногории. SaaS, юридическая безопасность, экспорт.',
  },
  metadataBase: new URL('https://corebitsystems.com'),
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased bg-white text-gray-900`}>
        <Header />
        <main>{children}</main>
      </body>
    </html>
  )
}