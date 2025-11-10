// src/app/privacy/page.tsx
import Link from 'next/link';
import Script from 'next/script';
import { headers } from 'next/headers';
import type { Metadata } from 'next';

// Мультиязычные метаданные
const metadataLocales = {
  en: {
    title: 'Privacy Policy — Corebit Systems',
    description: 'Corebit Systems Privacy Policy: how we process data and ensure security.',
  },
  ru: {
    title: 'Политика конфиденциальности — Corebit Systems',
    description: 'Политика конфиденциальности Corebit Systems: как мы обрабатываем данные и обеспечиваем безопасность.',
  },
  bg: {
    title: 'Политика за поверителност — Corebit Systems',
    description: 'Политика за поверителност на Corebit Systems: как обработваме данни и осигуряваме сигурност.',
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
export default async function PrivacyPolicyPage() {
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
        id="jsonld-privacy"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'WebPage',
            name: metadataLocales[lang].title,
            url: 'https://corebitsystems.com/privacy',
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

        <div className="space-y-8 text-base sm:text-lg leading-relaxed text-[#cccccc]">
          <section>
            <h2 className="text-[#00C2C2] text-xl font-semibold mb-4">
              {lang === 'en' ? '1. Introduction' : lang === 'ru' ? '1. Введение' : '1. Въведение'}
            </h2>
            <p>
              {lang === 'en'
                ? 'Corebit Systems is committed to protecting your privacy. This policy explains how we collect, use, and safeguard your personal information.'
                : lang === 'ru'
                ? 'Corebit Systems обязуется защищать вашу конфиденциальность. Эта политика объясняет, как мы собираем, используем и защищаем вашу личную информацию.'
                : 'Corebit Systems се ангажира да защитава вашата поверителност. Тази политика обяснява как събираме, използваме и защитаваме вашата лична информация.'}
            </p>
          </section>

          <section>
            <h2 className="text-[#00C2C2] text-xl font-semibold mb-4">
              {lang === 'en' ? '2. Data We Collect' : lang === 'ru' ? '2. Данные, которые мы собираем' : '2. Данни, които събираме'}
            </h2>
            <ul className="list-disc list-inside space-y-2">
              <li>
                {lang === 'en'
                  ? 'Name and contact details (email, phone)'
                  : lang === 'ru'
                  ? 'Имя и контактные данные (email, телефон)'
                  : 'Име и контактни данни (имейл, телефон)'}
              </li>
              <li>
                {lang === 'en'
                  ? 'Business information provided via forms'
                  : lang === 'ru'
                  ? 'Информация о компании, предоставленная через формы'
                  : 'Информация за фирмата, предоставена чрез формуляри'}
              </li>
              <li>
                {lang === 'en'
                  ? 'Technical data (IP address, browser type)'
                  : lang === 'ru'
                  ? 'Технические данные (IP-адрес, тип браузера)'
                  : 'Технически данни (IP адрес, тип браузър)'}
              </li>
              <li>
                {lang === 'en'
                  ? 'Usage data (pages visited, interactions)'
                  : lang === 'ru'
                  ? 'Данные об использовании (посещенные страницы, взаимодействия)'
                  : 'Данни за използване (посетени страници, взаимодействия)'}
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-[#00C2C2] text-xl font-semibold mb-4">
              {lang === 'en' ? '3. How We Use Your Data' : lang === 'ru' ? '3. Как мы используем ваши данные' : '3. Как използваме вашите данни'}
            </h2>
            <ul className="list-disc list-inside space-y-2">
              <li>
                {lang === 'en'
                  ? 'To respond to inquiries and provide services'
                  : lang === 'ru'
                  ? 'Для ответа на запросы и предоставления услуг'
                  : 'За отговор на запитвания и предоставяне на услуги'}
              </li>
              <li>
                {lang === 'en'
                  ? 'To improve our website and user experience'
                  : lang === 'ru'
                  ? 'Для улучшения сайта и пользовательского опыта'
                  : 'За подобряване на сайта и потребителското изживяване'}
              </li>
              <li>
                {lang === 'en'
                  ? 'To comply with legal obligations'
                  : lang === 'ru'
                  ? 'Для соблюдения юридических обязательств'
                  : 'За спазване на законовите задължения'}
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-[#00C2C2] text-xl font-semibold mb-4">
              {lang === 'en' ? '4. Data Protection' : lang === 'ru' ? '4. Защита данных' : '4. Защита на данните'}
            </h2>
            <p>
              {lang === 'en'
                ? 'We use secure servers, encrypted connections, and access controls to protect your data. We do not sell or share your personal information with third parties.'
                : lang === 'ru'
                ? 'Мы используем защищенные серверы, шифрованные соединения и контроль доступа для защиты ваших данных. Мы не продаем и не передаем вашу личную информацию третьим лицам.'
                : 'Използваме защитени сървъри, криптирани връзки и контрол на достъпа за защита на вашите данни. Ние не продаваме и не споделяме вашата лична информация с трети страни.'}
            </p>
          </section>

          <section>
            <h2 className="text-[#00C2C2] text-xl font-semibold mb-4">
              {lang === 'en' ? '5. Your Rights' : lang === 'ru' ? '5. Ваши права' : '5. Вашите права'}
            </h2>
            <p>
              {lang === 'en'
                ? 'You have the right to access, correct, or delete your personal data. To exercise these rights, contact us at '
                : lang === 'ru'
                ? 'Вы имеете право на доступ, исправление или удаление ваших данных. Для реализации этих прав свяжитесь с нами по адресу '
                : 'Имате право на достъп, коригиране или изтриване на вашите данни. За упражняване на тези права се свържете с нас на '}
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
              {lang === 'en' ? '6. Updates' : lang === 'ru' ? '6. Обновления' : '6. Актуализации'}
            </h2>
            <p>
              {lang === 'en'
                ? 'We may update this policy from time to time. Changes will be posted on this page with the updated date.'
                : lang === 'ru'
                ? 'Мы можем обновлять эту политику время от времени. Изменения будут опубликованы на этой странице с обновленной датой.'
                : 'Можем да актуализираме тази политика от време на време. Промените ще бъдат публикувани на тази страница с актуализираната дата.'}
            </p>
          </section>
        </div>

        <p className="text-sm text-[#999999] mt-12 text-center">
          Last updated: {lastUpdated}
        </p>
      </div>
    </main>
  );
}