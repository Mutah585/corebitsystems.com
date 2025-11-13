// src/app/layout.tsx
import './globals.css';
import { GeistSans } from 'geist/font/sans';
import StaticBackground from '@/components/StaticBackground';

export const metadata = {
  title: 'Corebit Systems',
  description: 'We build what your clients use',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={GeistSans.className} suppressHydrationWarning>
      <head>
        <link rel="icon" href="/favicon.ico" />
        <meta name="theme-color" content="#00C2C2" />
      </head>
      <body className="relative min-h-screen overflow-x-hidden bg-transparent text-corebit-light antialiased">
        {/* ФОН НА ВЕСЬ САЙТ */}
        <StaticBackground />
        {children}
      </body>
    </html>
  );
}