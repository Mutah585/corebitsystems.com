// app/[lang]/layout.tsx
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import GDPRBanner from '@/components/GDPRBanner';
import LanguageSwitcher from '@/components/LanguageSwitcher';
import { getDictionary } from '@/lib/dictionary';
import { locales, defaultLocale, type Locale } from '@/lib/i18n';

// Type guard для проверки Locale
function isValidLocale(lang: string): lang is Locale {
  return locales.includes(lang as Locale);
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;

  // Проверяем и валидируем язык
  const validatedLang = isValidLocale(lang) ? lang : defaultLocale;

  // Загружаем словарь для выбранного языка
  const dict = await getDictionary(validatedLang);

  return (
    <div className="relative z-10 flex flex-col min-h-screen">
      <Header dict={dict} lang={validatedLang} />
      <main className="flex-1">{children}</main>
      <Footer dict={dict.footer} lang={validatedLang} />
      <LanguageSwitcher currentLang={validatedLang} />
      <GDPRBanner t={dict.gdpr} lang={validatedLang} />
    </div>
  );
}