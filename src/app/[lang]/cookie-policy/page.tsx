// src/app/cookie-policy/page.tsx
import Link from 'next/link';
import Script from 'next/script';
import { headers } from 'next/headers';
import type { Metadata } from 'next';

// Мультиязычные метаданные
const metadataLocales = {
  en: {
    title: 'Cookie Policy — Corebit Systems',
    description: 'Corebit Systems Cookie Policy: how we use cookies to improve user experience and site functionality.',
  },
  ru: {
    title: 'Политика использования Cookie — Corebit Systems',
    description: 'Политика использования Cookie Corebit Systems: как мы используем файлы cookie для улучшения опыта и функциональности сайта.',
  },
  bg: {
    title: 'Политика за бисквитките — Corebit Systems',
    description: 'Политика за бисквитките на Corebit Systems: как използваме бисквитки за подобряване на потребителското изживяване и функционалността.',
  },
} as const;

type Locale = keyof typeof metadataLocales;

// Автоопределение языка
async function getLocaleFromHeaders(): Promise<Locale> {
  const headersList = await headers();
  const acceptLanguage = headersList.get('accept-language');

  if (!acceptLanguage) return 'en';

  const lang = acceptLanguage.split(',')[0].split('-')[0].toLowerCase();
  return lang in metadataLocales ? (lang as Locale) : 'en';
}

// Динамические метаданные
export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocaleFromHeaders();
  return {
    ...metadataLocales[locale],
    metadataBase: new URL('https://corebitsystems.com'),
  };
}

// Страница
export default async function CookiePolicyPage() {
  const lang = await getLocaleFromHeaders();

  // Форматируем дату под язык
  const localeForDate = lang === 'bg' ? 'bg-BG' : lang === 'ru' ? 'ru-RU' : 'en-GB';
  const lastUpdated = new Date().toLocaleDateString(localeForDate, {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <main className="min-h-screen bg-corebit-dark text-corebit-light px-4 sm:px-6 lg:px-8 pt-24 pb-12">
      {/* JSON-LD для SEO */}
      <Script
        id="jsonld-cookie-policy"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'WebPage',
            name: metadataLocales[lang].title,
            url: 'https://corebitsystems.com/cookie-policy',
            inLanguage: lang,
            mainEntity: {
              '@type': 'CreativeWork',
              name: metadataLocales[lang].title,
              description: metadataLocales[lang].description,
              dateModified: new Date().toISOString(),
              publisher: {
                '@type': 'Organization',
                name: 'Corebit Systems',
                url: 'https://corebitsystems.com',
                email: 'info@corebitsystems.com',
              },
            },
          }),
        }}
      />

      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl sm:text-4xl font-bold text-[#00C2C2] mb-10 text-center">
          {metadataLocales[lang].title}
        </h1>

        <div className="prose prose-invert max-w-none text-base sm:text-lg leading-relaxed text-[#cccccc] space-y-8">
          <section>
            <h2 className="text-[#00C2C2] text-xl font-semibold mb-4">
              {lang === 'en' ? 'What are Cookies?' : lang === 'ru' ? 'Что такое Cookie?' : 'Какво са бисквитките?'}
            </h2>
            <p>
              {lang === 'en'
                ? 'Cookies are small text files stored on your device when you visit websites. They help sites remember your preferences and improve user experience.'
                : lang === 'ru'
                ? 'Cookie — это небольшие текстовые файлы, которые сохраняются на вашем устройстве при посещении веб-сайтов. Они помогают сайтам запоминать ваши предпочтения и улучшать пользовательский опыт.'
                : 'Бисквитките са малки текстови файлове, които се запазват на вашето устройство при посещение на уебсайтове. Те помагат на сайтовете да запомнят предпочитанията ви и подобряват потребителското изживяване.'}
            </p>
          </section>

          <section>
            <h2 className="text-[#00C2C2] text-xl font-semibold mb-4">
              {lang === 'en' ? 'Types of Cookies We Use' : lang === 'ru' ? 'Типы используемых Cookie' : 'Видове бисквитки, които използваме'}
            </h2>
            <div className="space-y-4">
              <div className="p-4 bg-white/5 rounded-lg">
                <h3 className="text-lg font-semibold mb-2 text-[#00C2C2]">
                  {lang === 'en' ? 'Essential' : lang === 'ru' ? 'Обязательные' : 'Задължителни'}
                </h3>
                <p className="text-[#cccccc]">
                  {lang === 'en'
                    ? 'Necessary for the core functionality of the site.'
                    : lang === 'ru'
                    ? 'Необходимы для работы основных функций сайта.'
                    : 'Необходими за основните функции на сайта.'}
                </p>
              </div>

              <div className="p-4 bg-white/5 rounded-lg">
                <h3 className="text-lg font-semibold mb-2 text-[#00C2C2]">
                  {lang === 'en' ? 'Analytical' : lang === 'ru' ? 'Аналитические' : 'Аналитични'}
                </h3>
                <p className="text-[#cccccc]">
                  {lang === 'en'
                    ? 'Help us understand how visitors interact with the site.'
                    : lang === 'ru'
                    ? 'Помогают нам понимать, как посетители взаимодействуют с сайтом.'
                    : 'Помагат ни да разберем как посетителите взаимодействат със сайта.'}
                </p>
              </div>

              <div className="p-4 bg-white/5 rounded-lg">
                <h3 className="text-lg font-semibold mb-2 text-[#00C2C2]">
                  {lang === 'en' ? 'Functional' : lang === 'ru' ? 'Функциональные' : 'Функционални'}
                </h3>
                <p className="text-[#cccccc]">
                  {lang === 'en'
                    ? 'Remember your preferences and settings.'
                    : lang === 'ru'
                    ? 'Запоминают ваши предпочтения и настройки.'
                    : 'Запомнят вашите предпочитания и настройки.'}
                </p>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-[#00C2C2] text-xl font-semibold mb-4">
              {lang === 'en' ? 'How to Manage Cookies' : lang === 'ru' ? 'Как управлять Cookie' : 'Как да управлявате бисквитките'}
            </h2>
            <p>
              {lang === 'en'
                ? 'You can control and delete cookies through your browser settings. Learn more at '
                : lang === 'ru'
                ? 'Вы можете управлять и удалять cookie через настройки браузера. Подробнее на '
                : 'Можете да контролирате и изтривате бисквитките чрез настройките на браузъра. Повече на '}
              <Link
                href="https://www.aboutcookies.org"
                className="text-[#00C2C2] underline"
                target="_blank"
                rel="noopener noreferrer"
              >
                aboutcookies.org
              </Link>
              .
            </p>
          </section>

          <section>
            <h2 className="text-[#00C2C2] text-xl font-semibold mb-4">
              {lang === 'en' ? 'Contact Us' : lang === 'ru' ? 'Свяжитесь с нами' : 'Свържете се с нас'}
            </h2>
            <p>
              {lang === 'en'
                ? 'If you have questions about our Cookie Policy, contact us at '
                : lang === 'ru'
                ? 'Если у вас есть вопросы по политике Cookie, свяжитесь с нами по адресу '
                : 'Ако имате въпроси относно политиката за бисквитки, свържете се с нас на '}
              <Link
                href="mailto:info@corebitsystems.com"
                className="text-[#00C2C2] underline"
              >
                info@corebitsystems.com
              </Link>
              .
            </p>
          </section>

          <section>
            <h2 className="text-[#00C2C2] text-xl font-semibold mb-4">
              {lang === 'en' ? 'Updates' : lang === 'ru' ? 'Обновления' : 'Актуализации'}
            </h2>
            <p>
              {lang === 'en'
                ? 'We may update this policy from time to time. Changes will be posted on this page.'
                : lang === 'ru'
                ? 'Мы можем обновлять эту политику время от времени. Изменения будут опубликованы на этой странице.'
                : 'Можем да актуализираме тази политика от време на време. Промените ще бъдат публикувани на тази страница.'}
            </p>
          </section>
        </div>

        <p className="text-sm text-[#999999] mt-12 text-center">
          {lang === 'en' ? 'Last updated' : lang === 'ru' ? 'Последнее обновление' : 'Последна актуализация'}: {lastUpdated}
        </p>
      </div>
    </main>
  );
}