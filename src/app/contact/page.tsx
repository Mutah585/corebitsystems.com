// src/app/contact/page.tsx
import Contact from '@/components/Contact'

export const metadata = {
  title: 'Contact Us - Corebit Systems',
  description: 'Get in touch with Corebit Systems for collaboration and support.',
  openGraph: {
    title: 'Contact Us - Corebit Systems',
    description: 'Get in touch with Corebit Systems for collaboration and support.',
    url: 'https://corebitsystems.com/contact',
    siteName: 'Corebit Systems',
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Contact Us - Corebit Systems',
    description: 'Get in touch with Corebit Systems for collaboration and support.',
  },
  metadataBase: new URL('https://corebitsystems.com'),
}

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-[#0a0a0a] text-[#ededed]">
      <Contact />
    </main>
  )
}