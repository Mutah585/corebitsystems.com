import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import './globals.css'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import StaticBackground from '@/components/StaticBackground'
import GDPRBanner from '@/components/GDPRBanner'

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
  // ... остальная metadata
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru" className="dark" style={{ background: 'transparent' }}>
      <body 
        className={`${geistSans.variable} ${geistMono.variable} antialiased text-[#ededed]`}
        style={{ background: 'transparent', minHeight: '100vh' }}
      >
        {/* Фиксированный фон для всех страниц */}
        <StaticBackground />
        
        {/* Весь контент поверх фона */}
        <div className="relative z-20 min-h-screen flex flex-col">
          <Header />
          <main className="flex-grow">{children}</main>
          <Footer />
        </div>

        {/* GDPR баннер - будет поверх всего контента */}
        <GDPRBanner />
      </body>
    </html>
  )
}