import Hero from '@/components/Hero'
import About from '@/components/About'
import Services from '@/components/Services'
import Contact from '@/components/Contact'

export const metadata = {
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
}

export default function HomePage() {
  return (
    <main className="min-h-screen bg-white text-gray-900">
      <Hero />
      <About />
      <Services />
      <Contact />
    </main>
  )
}