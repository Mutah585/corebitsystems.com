// src/app/services/page.tsx
import Services from '@/components/Services'

export const metadata = {
  title: 'Услуги Corebit Systems — часть VIP Transfer',
  description:
    'IT-инфраструктура, юридическая безопасность и SaaS-направления от Corebit Systems — международной структуры VIP Transfer.',
  openGraph: {
    title: 'Услуги Corebit Systems — часть VIP Transfer',
    description:
      'IT-инфраструктура, юридическая безопасность и SaaS-направления от Corebit Systems — международной структуры VIP Transfer.',
    url: 'https://corebitsystems.com/services',
    siteName: 'Corebit Systems',
    locale: 'ru_RU',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Услуги Corebit Systems — часть VIP Transfer',
    description:
      'IT-инфраструктура, юридическая безопасность и SaaS-направления от Corebit Systems — международной структуры VIP Transfer.',
  },
  metadataBase: new URL('https://corebitsystems.com'),
}

export default function ServicesPage() {
  return (
    <main className="min-h-screen bg-[#0a0a0a] text-[#ededed]">
      <Services />
    </main>
  )
}