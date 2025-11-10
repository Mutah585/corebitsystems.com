// src/app/not-found.tsx
import Link from 'next/link';
import Script from 'next/script';
import { headers } from 'next/headers';
import type { Metadata } from 'next';
import NotFound404Icon from '@/components/icons/NotFoundIcon';

type Locale = 'en' | 'ru' | 'bg';

// Мультиязычные метаданные
const metadataLocales = {
  en: {
    title: '404 — Page Not Found',
    description: "The page you're looking for doesn't exist or has been moved.",
  },
  ru: {
    title: '404 — Страница не найдена',
    description: 'Страница, которую вы ищете, не существует или была перемещена.',
  },
  bg: {
    title: '404 — Страницата не е намерена',
    description: 'Страницата, която търсите, не съществува или е преместена.',
  },
} as const;

// Автоопределение языка
async function getLocaleFromHeaders(): Promise<Locale> {
  const headersList = await headers();
  const acceptLanguage = headersList.get('accept-language');
  if (!acceptLanguage) return 'en';
  const lang = acceptLanguage.split(',')[0].split('-')[0].toLowerCase();
  return lang === 'ru' || lang === 'bg' ? (lang as Locale) : 'en';
}

// Динамические метаданные
export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocaleFromHeaders();
  return {
    ...metadataLocales[locale],
    metadataBase: new URL('https://corebitsystems.com'),
  };
}

export default async function NotFound() {
  const lang = await getLocaleFromHeaders();

  // Мультиязычные тексты
  const translations = {
    en: {
      description:
        "The page you're looking for doesn't exist or has been moved. Let's get you back on track.",
      button: 'Back to Home',
    },
    ru: {
      description:
        'Страница, которую вы ищете, не существует или была перемещена. Давайте вернём вас на правильный путь.',
      button: 'На главную',
    },
    bg: {
      description:
        'Страницата, която търсите, не съществува или е преместена. Нека ви върнем на правилния път.',
      button: 'Обратно към началото',
    },
  } as const;

  const t = translations[lang];

  return (
    <main className="min-h-screen bg-[#0F0F0F] text-white flex items-center justify-center px-4 sm:px-6 lg:px-8">
      {/* ✅ JSON-LD для 404 */}
      <Script
        id="jsonld-404"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'WebPage',
            additionalType: 'https://schema.org/ErrorPage',
            name: metadataLocales[lang].title,
            url: 'https://corebitsystems.com/404',
            inLanguage: lang,
            description: t.description,
            dateModified: new Date().toISOString(),
            publisher: {
              '@type': 'Organization',
              name: 'Corebit Systems',
              url: 'https://corebitsystems.com',
            },
          }),
        }}
      />

      <div className="max-w-xl text-center space-y-8">
        {/* Иконка 404 */}
        <div className="animate-bounce">
          <NotFound404Icon className="mx-auto w-32 h-32 text-[#00C2C2] drop-shadow-xl" />
        </div>

        {/* Описание */}
        <p className="text-[#cccccc] text-lg sm:text-xl leading-relaxed">
          {t.description}
        </p>

        {/* Кнопка */}
        <Link
          href="/"
          className="inline-block bg-gradient-to-r from-[#00C2C2] to-[#00a8a8] 
                     text-black font-bold px-8 py-4 rounded-lg 
                     hover:shadow-2xl hover:shadow-[#00C2C2]/40 
                     transition-all duration-300 transform hover:scale-105 
                     uppercase tracking-widest text-sm"
        >
          {t.button}
        </Link>
      </div>
    </main>
  );
}