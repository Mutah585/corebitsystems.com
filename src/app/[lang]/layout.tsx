// src/app/[lang]/layout.tsx
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import GDPRBanner from '@/components/GDPRBanner';
import LanguageSwitcher from '@/components/LanguageSwitcher';
import { getDictionary } from '@/lib/dictionary';
import { locales, defaultLocale, type Locale } from '@/lib/i18n';

function isValidLocale(lang: string): lang is Locale {
  return locales.includes(lang as Locale);
}

export async function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const validatedLang = isValidLocale(lang) ? lang : defaultLocale;
  const dict = await getDictionary(validatedLang);

  // Определяем направление (для будущих RTL языков)
  const dir = ['ar', 'he', 'fa'].includes(validatedLang) ? 'rtl' : 'ltr';

  return (
    <>
      {/* Это переопределит атрибуты на <html> и <body> через React */}
      <script
        dangerouslySetInnerHTML={{
          __html: `
            document.documentElement.lang = "${validatedLang}";
            document.documentElement.dir = "${dir}";
          `,
        }}
      />

      <div className="relative z-10 flex flex-col min-h-screen">
        <Header dict={dict} lang={validatedLang} />
        <main className="flex-1">{children}</main>
        <Footer dict={dict.footer} lang={validatedLang} />
        <LanguageSwitcher currentLang={validatedLang} />
        <GDPRBanner t={dict.gdpr} lang={validatedLang} />
      </div>
    </>
  );
}