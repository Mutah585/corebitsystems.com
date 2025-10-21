// src/app/layout.tsx
import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import './globals.css'
import Header from '@/components/Header'
import Footer from '@/components/Footer'

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
})

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
})

export const metadata: Metadata = {
  title: 'Corebit Systems — IT-экосистема от VIP Transfer',
  description: 'Corebit Systems — часть VIP Transfer. Международная IT-структура с инфраструктурой в Болгарии и Черногонии, объединяющая техническую экспертизу, юридическую прозрачность и SaaS-направления.',
  openGraph: {
    title: 'Corebit Systems — IT-экосистема от VIP Transfer',
    description: 'Corebit Systems — часть VIP Transfer. IT-экосистема с инфраструктурой в Болгарии и Черногонии. SaaS, юридическая безопасность, экспорт.',
    url: 'https://corebitsystems.com',
    siteName: 'Corebit Systems',
    locale: 'ru_RU',
    type: 'website',
    images: [{ url: '/og-image.jpg', width: 1200, height: 630 }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Corebit Systems — IT-экосистема от VIP Transfer',
    description: 'Corebit Systems — часть VIP Transfer. IT-экосистема с инфраструктурой в Болгарии и Черногонии. SaaS, юридическая безопасность, экспорт.',
    images: ['/og-image.jpg'],
  },
  metadataBase: new URL('https://corebitsystems.com'),
  manifest: '/site.webmanifest',
  icons: {
    icon: '/favicon.ico',
    shortcut: '/favicon-32x32.png',
    apple: '/apple-touch-icon.png',
  },
}

export const viewport = {
  themeColor: '#0a0a0a',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru" className="dark">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased bg-[#0a0a0a] text-[#ededed]`}>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}