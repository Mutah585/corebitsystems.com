// src/app/terms/page.tsx
import Link from 'next/link';
import Script from 'next/script';
import { headers } from 'next/headers';
import type { Metadata } from 'next';

// Мультиязычные метаданные
const metadataLocales = {
  en: {
    title: 'Terms of Service — Corebit Systems',
    description: 'Corebit Systems Terms of Service: rules, responsibilities, rights and limitations.',
  },
  ru: {
    title: 'Условия использования — Corebit Systems',
    description: 'Условия использования Corebit Systems: правила, ответственность, права и ограничения.',
  },
  bg: {
    title: 'Условия за ползване — Corebit Systems',
    description: 'Условия за ползване на Corebit Systems: правила, отговорности, права и ограничения.',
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
export default async function TermsPage() {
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
        id="jsonld-terms"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'WebPage',
            name: metadataLocales[lang].title,
            url: 'https://corebitsystems.com/terms',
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
              {lang === 'en' ? '1. Acceptance of Terms' : lang === 'ru' ? '1. Принятие условий' : '1. Приемане на условията'}
            </h2>
            <p>
              {lang === 'en'
                ? 'By accessing or using Corebit Systems, you agree to be bound by these Terms of Service and all applicable laws and regulations.'
                : lang === 'ru'
                ? 'Получая доступ или используя Corebit Systems, вы соглашаетесь соблюдать настоящие Условия использования и все применимые законы и правила.'
                : 'Като достъпвате или използвате Corebit Systems, вие се съгласявате да спазвате настоящите Условия за ползване и всички приложими закони и разпоредби.'}
            </p>
          </section>

          <section>
            <h2 className="text-[#00C2C2] text-xl font-semibold mb-4">
              {lang === 'en' ? '2. Services Provided' : lang === 'ru' ? '2. Предоставляемые услуги' : '2. Предоставяни услуги'}
            </h2>
            <p>
              {lang === 'en'
                ? 'Corebit Systems offers digital services including web development, mobile apps, integrations, and support. Details are available on our '
                : lang === 'ru'
                ? 'Corebit Systems предоставляет цифровые услуги, включая веб-разработку, мобильные приложения, интеграции и поддержку. Подробности доступны на нашей странице '
                : 'Corebit Systems предлага цифрови услуги, включително уеб разработка, мобилни приложения, интеграции и поддръжка. Подробности са налични на нашата страница '}
              <Link href="/services" className="text-[#00C2C2] underline">
                {lang === 'en' ? 'Services' : lang === 'ru' ? 'Услуги' : 'Услуги'}
              </Link>
              .
            </p>
          </section>

          <section>
            <h2 className="text-[#00C2C2] text-xl font-semibold mb-4">
              {lang === 'en' ? '3. User Responsibilities' : lang === 'ru' ? '3. Обязанности пользователя' : '3. Задължения на потребителя'}
            </h2>
            <ul className="list-disc list-inside space-y-2">
              <li>
                {lang === 'en'
                  ? 'Provide accurate information when contacting us'
                  : lang === 'ru'
                  ? 'Предоставлять точную информацию при обращении к нам'
                  : 'Предоставяйте точна информация при контакт с нас'}
              </li>
              <li>
                {lang === 'en'
                  ? 'Respect intellectual property and usage limits'
                  : lang === 'ru'
                  ? 'Уважать интеллектуальную собственность и ограничения использования'
                  : 'Уважавайте интелектуалната собственост и ограниченията за ползване'}
              </li>
              <li>
                {lang === 'en'
                  ? 'Do not misuse or attempt to disrupt our services'
                  : lang === 'ru'
                  ? 'Не злоупотреблять и не пытаться нарушить работу наших услуг'
                  : 'Не злоупотребявайте и не опитвайте да нарушите работата на нашите услуги'}
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-[#00C2C2] text-xl font-semibold mb-4">
              {lang === 'en' ? '4. Intellectual Property' : lang === 'ru' ? '4. Интеллектуальная собственность' : '4. Интелектуална собственост'}
            </h2>
            <p>
              {lang === 'en'
                ? 'All content, code, and designs provided by Corebit Systems remain our intellectual property unless otherwise agreed in writing.'
                : lang === 'ru'
                ? 'Все содержимое, код и дизайны, предоставленные Corebit Systems, остаются нашей интеллектуальной собственностью, если не оговорено иное в письменной форме.'
                : 'Цялото съдържание, код и дизайни, предоставени от Corebit Systems, остават наша интелектуална собственост, освен ако не е уговорено друго в писмена форма.'}
            </p>
          </section>

          <section>
            <h2 className="text-[#00C2C2] text-xl font-semibold mb-4">
              {lang === 'en' ? '5. Limitation of Liability' : lang === 'ru' ? '5. Ограничение ответственности' : '5. Ограничаване на отговорността'}
            </h2>
            <p>
              {lang === 'en'
                ? 'Corebit Systems is not liable for any indirect or consequential damages arising from the use of our services.'
                : lang === 'ru'
                ? 'Corebit Systems не несет ответственности за косвенные или последующие убытки, возникающие в результате использования наших услуг.'
                : 'Corebit Systems не носи отговорност за косвени или последващи щети, произтичащи от използването на нашите услуги.'}
            </p>
          </section>

          <section>
            <h2 className="text-[#00C2C2] text-xl font-semibold mb-4">
              {lang === 'en' ? '6. Changes to Terms' : lang === 'ru' ? '6. Изменения условий' : '6. Промени в условията'}
            </h2>
            <p>
              {lang === 'en'
                ? 'We may update these terms periodically. Continued use of our services implies acceptance of the updated terms.'
                : lang === 'ru'
                ? 'Мы можем периодически обновлять эти условия. Продолжение использования наших услуг подразумевает принятие обновленных условий.'
                : 'Можем периодично да актуализираме тези условия. Продължаването на използването на нашите услуги предполага приемане на актуализираните условия.'}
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