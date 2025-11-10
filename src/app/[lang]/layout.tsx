// src/app/[lang]/layout.tsx
import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import Script from 'next/script';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import StaticBackground from '@/components/StaticBackground';
import GDPRBanner from '@/components/GDPRBanner';
import LanguageSwitcher from '@/components/LanguageSwitcher';
import { Locale } from '@/lib/i18n';
import { metadataEn, metadataBg, metadataRu } from '@/lib/seo';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

const metadataMap = {
  en: metadataEn,
  bg: metadataBg,
  ru: metadataRu,
} as const;

export function generateStaticParams() {
  return Object.keys(metadataMap).map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: { params: { lang: Locale } }): Promise<Metadata> {
  return metadataMap[params.lang];
}

export default function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: { lang: Locale };
}) {
  const { lang } = params;

  return (
    <html lang={lang} className="dark" style={{ background: 'transparent' }}>
      <head>
        <Script
          id="jsonld-global"
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'WebSite',
              name: 'Corebit Systems',
              url: 'https://corebitsystems.com',
              inLanguage: lang,
              publisher: {
                '@type': 'Organization',
                name: 'Corebit Systems',
                logo: 'https://corebitsystems.com/logo.png',
                email: 'info@corebitsystems.com',
              },
            }),
          }}
        />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased text-[#ededed]`}
        style={{ background: 'transparent', minHeight: '100vh' }}
      >
        <StaticBackground />
        <div className="relative z-20 min-h-screen flex flex-col">
          <Header lang={lang} />
          <main className="flex-grow">{children}</main>
          <Footer lang={lang} />
        </div>
          <LanguageSwitcher currentLang={lang} />
        <GDPRBanner />
      </body>
    </html>
  );
}