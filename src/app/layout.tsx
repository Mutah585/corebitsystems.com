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
    <html lang="en" suppressHydrationWarning>
      <head />
      <body className={`relative min-h-screen overflow-x-hidden bg-transparent text-corebit-light antialiased ${GeistSans.className}`}>
        <StaticBackground />
        {children}
      </body>
    </html>
  );
}
