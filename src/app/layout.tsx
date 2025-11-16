// src/app/layout.tsx
import './globals.css';
import { GeistSans } from 'geist/font/sans';
import StaticBackground from '@/components/StaticBackground';
import GDPRBanner from '@/components/GDPRBanner';
import { getDictionary } from '@/lib/dictionary';
import { defaultLocale } from '@/lib/i18n';

export const metadata = {
  title: 'Corebit Systems',
  description: 'We build what your clients use',
};

// 🌐 Язык по умолчанию — можно позже вытягивать из headers или URL
const lang = defaultLocale;

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const dict = await getDictionary(lang);

  return (
    <html lang={lang} className={GeistSans.className} suppressHydrationWarning>
      <head>
        <link rel="icon" href="/favicon.ico" />
        <meta name="theme-color" content="#00C2C2" />
      </head>
      <body className="relative min-h-screen overflow-x-hidden bg-transparent text-corebit-light antialiased">
        {/* 🌌 Фон на весь сайт */}
        <StaticBackground />

        

        {children}
      </body>
    </html>
  );
}