// src/app/[lang]/cookie-policy/page.tsx
import Link from 'next/link';
import Script from 'next/script';
import type { Metadata } from 'next';
import { getDictionary } from '@/lib/dictionary';
import { locales, defaultLocale, type Locale } from '@/lib/i18n';

interface PageProps {
  params: { lang: string };
}

// Динамические метаданные
export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const lang = locales.includes(params.lang as Locale) ? (params.lang as Locale) : defaultLocale;
  const dict = await getDictionary(lang);

  return {
    title: dict.cookiePolicy.title,
    description: dict.cookiePolicy.sections.whatAreCookies.text,
    metadataBase: new URL('https://corebitsystems.com'),
  };
}

export default async function CookiePolicyPage({ params }: PageProps) {
  const lang = locales.includes(params.lang as Locale) ? (params.lang as Locale) : defaultLocale;
  const dict = await getDictionary(lang);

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
            name: dict.cookiePolicy.title,
            url: 'https://corebitsystems.com/cookie-policy',
            inLanguage: lang,
            mainEntity: {
              '@type': 'CreativeWork',
              name: dict.cookiePolicy.title,
              description: dict.cookiePolicy.sections.whatAreCookies.text,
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
          {dict.cookiePolicy.title}
        </h1>

        <div className="prose prose-invert max-w-none text-base sm:text-lg leading-relaxed text-[#cccccc] space-y-8">
          {/* Что такое Cookie */}
          <section>
            <h2 className="text-[#00C2C2] text-xl font-semibold mb-4">
              {dict.cookiePolicy.sections.whatAreCookies.title}
            </h2>
            <p>{dict.cookiePolicy.sections.whatAreCookies.text}</p>
          </section>

          {/* Типы Cookie */}
          <section>
            <h2 className="text-[#00C2C2] text-xl font-semibold mb-4">
              {dict.cookiePolicy.sections.types.title}
            </h2>
            <div className="space-y-4">
              <div className="p-4 bg-white/5 rounded-lg">
                <h3 className="text-lg font-semibold mb-2 text-[#00C2C2]">
                  {dict.cookiePolicy.sections.types.essentialTitle}
                </h3>
                <p className="text-[#cccccc]">{dict.cookiePolicy.sections.types.essential}</p>
              </div>

              <div className="p-4 bg-white/5 rounded-lg">
                <h3 className="text-lg font-semibold mb-2 text-[#00C2C2]">
                  {dict.cookiePolicy.sections.types.analyticalTitle}
                </h3>
                <p className="text-[#cccccc]">{dict.cookiePolicy.sections.types.analytical}</p>
              </div>

              <div className="p-4 bg-white/5 rounded-lg">
                <h3 className="text-lg font-semibold mb-2 text-[#00C2C2]">
                  {dict.cookiePolicy.sections.types.functionalTitle}
                </h3>
                <p className="text-[#cccccc]">{dict.cookiePolicy.sections.types.functional}</p>
              </div>
            </div>
          </section>

          {/* Управление Cookie */}
          <section>
            <h2 className="text-[#00C2C2] text-xl font-semibold mb-4">
              {dict.cookiePolicy.sections.manage.title}
            </h2>
            <p>
              {dict.cookiePolicy.sections.manage.text}{' '}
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

          {/* Контакты */}
          <section>
            <h2 className="text-[#00C2C2] text-xl font-semibold mb-4">
              {dict.cookiePolicy.sections.contact.title}
            </h2>
            <p>
              {dict.cookiePolicy.sections.contact.text}{' '}
              <Link href="mailto:info@corebitsystems.com" className="text-[#00C2C2] underline">
                info@corebitsystems.com
              </Link>
              .
            </p>
          </section>

          {/* Обновления */}
          <section>
            <h2 className="text-[#00C2C2] text-xl font-semibold mb-4">
              {dict.cookiePolicy.sections.updates.title}
            </h2>
            <p>{dict.cookiePolicy.sections.updates.text}</p>
          </section>
        </div>

        <p className="text-sm text-[#999999] mt-12 text-center">
          {dict.cookiePolicy.sections.lastUpdated}: {lastUpdated}
        </p>
      </div>
    </main>
  );
}