// src/app/[lang]/privacy/page.tsx
import Link from 'next/link';
import Script from 'next/script';
import type { Metadata } from 'next';
import { getDictionary } from '@/lib/dictionary';
import { locales, defaultLocale, type Locale } from '@/lib/i18n';

interface PageProps {
  params: Promise<{ lang: string }>; // ✅ params теперь Promise
}

// Динамические метаданные
export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { lang } = await params; // ✅ обязательно await
  const validatedLang = locales.includes(lang as Locale) ? (lang as Locale) : defaultLocale;
  const dict = await getDictionary(validatedLang);

  return {
    title: dict.privacyPolicy.title,
    description: dict.privacyPolicy.sections.introduction.text,
    metadataBase: new URL('https://corebitsystems.com'),
  };
}

export default async function PrivacyPolicyPage({ params }: PageProps) {
  const { lang } = await params; // ✅ обязательно await
  const validatedLang = locales.includes(lang as Locale) ? (lang as Locale) : defaultLocale;
  const dict = await getDictionary(validatedLang);

  const localeForDate =
    validatedLang === 'bg' ? 'bg-BG' : validatedLang === 'ru' ? 'ru-RU' : 'en-GB';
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
            name: dict.privacyPolicy.title,
            url: `https://corebitsystems.com/${validatedLang}/privacy`,
            inLanguage: validatedLang,
            mainEntity: {
              '@type': 'CreativeWork',
              name: dict.privacyPolicy.title,
              description: dict.privacyPolicy.sections.introduction.text,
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
          {dict.privacyPolicy.title}
        </h1>

        <div className="space-y-8 text-base sm:text-lg leading-relaxed text-[#cccccc]">
          {/* 1. Введение */}
          <section>
            <h2 className="text-[#00C2C2] text-xl font-semibold mb-4">
              {dict.privacyPolicy.sections.introduction.title}
            </h2>
            <p>{dict.privacyPolicy.sections.introduction.text}</p>
          </section>

          {/* 2. Данные, которые мы собираем */}
          <section>
            <h2 className="text-[#00C2C2] text-xl font-semibold mb-4">
              {dict.privacyPolicy.sections.dataCollected.title}
            </h2>
            <ul className="list-disc list-inside space-y-2">
              {dict.privacyPolicy.sections.dataCollected.items.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
          </section>

          {/* 3. Как мы используем данные */}
          <section>
            <h2 className="text-[#00C2C2] text-xl font-semibold mb-4">
              {dict.privacyPolicy.sections.dataUsage.title}
            </h2>
            <ul className="list-disc list-inside space-y-2">
              {dict.privacyPolicy.sections.dataUsage.items.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
          </section>

          {/* 4. Защита данных */}
          <section>
            <h2 className="text-[#00C2C2] text-xl font-semibold mb-4">
              {dict.privacyPolicy.sections.dataProtection.title}
            </h2>
            <p>{dict.privacyPolicy.sections.dataProtection.text}</p>
          </section>

          {/* 5. Ваши права */}
          <section>
            <h2 className="text-[#00C2C2] text-xl font-semibold mb-4">
              {dict.privacyPolicy.sections.rights.title}
            </h2>
            <p>
              {dict.privacyPolicy.sections.rights.text}{' '}
              <Link href="mailto:info@corebitsystems.com" className="text-[#00C2C2] underline">
                info@corebitsystems.com
              </Link>
              .
            </p>
          </section>

          {/* 6. Обновления */}
          <section>
            <h2 className="text-[#00C2C2] text-xl font-semibold mb-4">
              {dict.privacyPolicy.sections.updates.title}
            </h2>
            <p>{dict.privacyPolicy.sections.updates.text}</p>
          </section>
        </div>

        <p className="text-sm text-[#999999] mt-12 text-center">
          {dict.privacyPolicy.sections.lastUpdated}: {lastUpdated}
        </p>
      </div>
    </main>
  );
}