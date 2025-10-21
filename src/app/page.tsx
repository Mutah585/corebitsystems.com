// src/app/page.tsx
import Hero from '@/components/Hero'
import About from '@/components/About'
import Services from '@/components/Services'
import Contact from '@/components/Contact'
import Stats from '@/components/Stats'

export const metadata = {
  title: 'Corebit Systems — IT-экосистема от VIP Transfer',
  description:
    'Corebit Systems — часть VIP Transfer. Международная IT-структура с инфраструктурой в Болгарии и Черногонии, объединяющая техническую экспертизу, юридическую прозрачность и SaaS-направления.',
  openGraph: {
    title: 'Corebit Systems — IT-экосистема от VIP Transfer',
    description:
      'Corebit Systems — часть VIP Transfer. IT-экосистема с инфраструктурой в Болгарии и Черногонии. SaaS, юридическая безопасность, экспорт.',
    url: 'https://corebitsystems.com',
    siteName: 'Corebit Systems',
    locale: 'ru_RU',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Corebit Systems — IT-экосистема от VIP Transfer',
    description:
      'Corebit Systems — часть VIP Transfer. IT-экосистема с инфраструктурой в Болгарии и Черногонии. SaaS, юридическая безопасность, экспорт.',
  },
  metadataBase: new URL('https://corebitsystems.com'),
}

export default function HomePage() {
  return (
    <main className="min-h-screen bg-corebit-dark text-corebit-light">
      <Hero />
      <Stats />
      <About />
      <Services />
      <Contact />
    </main>
  )
}