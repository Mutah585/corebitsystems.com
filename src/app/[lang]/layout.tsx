import type { Metadata } from 'next';
import { getMetadata, seoData } from '@/lib/seo';
import { Locale } from '@/lib/i18n';
import { Geist, Geist_Mono } from 'next/font/google';
import Script from 'next/script';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import StaticBackground from '@/components/StaticBackground';
import GDPRBanner from '@/components/GDPRBanner';
import LanguageSwitcher from '@/components/LanguageSwitcher';

const geistSans = Geist({ variable: '--font-geist-sans', subsets: ['latin'] });
const geistMono = Geist_Mono({ variable: '--font-geist-mono', subsets: ['latin'] });

export function generateStaticParams() {
  return Object.keys(seoData).map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: { params: { lang: Locale } }): Promise<Metadata> {
  const meta = getMetadata(params.lang);
  return {
    ...meta,
    alternates: {
      languages: Object.keys(seoData).reduce((acc, l) => {
        acc[l] = `https://corebitsystems.com/${l}`;
        return acc;
      }, {} as Record<string, string>),
    },
  };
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
    <div className={`${geistSans.variable} ${geistMono.variable} min-h-screen`}>
      {/* JSON-LD */}
      <Script
        id="jsonld-website"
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
            },
          }),
        }}
      />

      {/* ⚡ Видео/фон */}
      <StaticBackground />

      {/* Контент поверх фона */}
      <div className="relative z-20 min-h-screen flex flex-col text-[#ededed]">
        <Header lang={lang} />
        <main className="flex-grow">{children}</main>
        <Footer lang={lang} />
        <LanguageSwitcher currentLang={lang} />
        <GDPRBanner />
      </div>
    </div>
  );
}