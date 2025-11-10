// src/app/sitemap/page.tsx
import Link from 'next/link';
import Script from 'next/script';
import { headers } from 'next/headers';
import type { Metadata } from 'next';
import { servicesData, slugifyItem } from '@/lib/services';

// Мультиязычные метаданные
const metadataLocales = {
  en: {
    title: 'Sitemap — Corebit Systems',
    description: 'Site structure of Corebit Systems: all pages and services.',
  },
  ru: {
    title: 'Карта сайта — Corebit Systems',
    description: 'Структура сайта Corebit Systems: все страницы и услуги.',
  },
  bg: {
    title: 'Карта на сайта — Corebit Systems',
    description: 'Структура на сайта Corebit Systems: всички страници и услуги.',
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

export default async function SitemapPage() {
  const lang = await getLocaleFromHeaders();

  // Список основных страниц
  const staticPages = [
    { name: lang === 'en' ? 'Home' : lang === 'ru' ? 'Главная' : 'Начало', url: 'https://corebitsystems.com/' },
    { name: lang === 'en' ? 'About' : lang === 'ru' ? 'О нас' : 'За нас', url: 'https://corebitsystems.com/about' },
    { name: lang === 'en' ? 'Projects' : lang === 'ru' ? 'Проекты' : 'Проекти', url: 'https://corebitsystems.com/projects' },
    { name: lang === 'en' ? 'Contact' : lang === 'ru' ? 'Контакты' : 'Контакти', url: 'https://corebitsystems.com/contact' },
    { name: lang === 'en' ? 'Privacy Policy' : lang === 'ru' ? 'Политика конфиденциальности' : 'Политика за поверителност', url: 'https://corebitsystems.com/privacy' },
    { name: lang === 'en' ? 'Terms of Service' : lang === 'ru' ? 'Условия использования' : 'Условия за ползване', url: 'https://corebitsystems.com/terms' },
    { name: lang === 'en' ? 'Cookie Policy' : lang === 'ru' ? 'Политика Cookie' : 'Политика за бисквитките', url: 'https://corebitsystems.com/cookie-policy' },
    { name: lang === 'en' ? 'Sitemap' : lang === 'ru' ? 'Карта сайта' : 'Карта на сайта', url: 'https://corebitsystems.com/sitemap' },
  ];

  // Услуги и вложенные элементы
  const servicesPages = Object.entries(servicesData).flatMap(([slug, service]) => {
    const baseUrl = `https://corebitsystems.com/services/${slug}`;
    const items = service.pricing.flatMap((cat) =>
      cat.items.map((item) => ({
        name: item.name,
        url: `${baseUrl}/${slugifyItem(item.name)}`,
      }))
    );
    return [{ name: service.title, url: baseUrl }, ...items];
  });

  // JSON-LD массив навигации
  const navigationEntities = [...staticPages, ...servicesPages].map((page) => ({
    '@type': 'SiteNavigationElement',
    name: page.name,
    url: page.url,
  }));

  return (
    <main className="min-h-screen bg-corebit-dark text-corebit-light px-4 sm:px-6 lg:px-8 pt-24 pb-12">
      {/* ✅ JSON-LD для Sitemap */}
      <Script
        id="jsonld-sitemap"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'WebPage',
            name: metadataLocales[lang].title,
            url: 'https://corebitsystems.com/sitemap',
            inLanguage: lang,
            dateModified: new Date().toISOString(),
            mainEntity: navigationEntities,
            publisher: {
              '@type': 'Organization',
              name: 'Corebit Systems',
              url: 'https://corebitsystems.com',
            },
          }),
        }}
      />

      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl sm:text-4xl font-bold text-[#00C2C2] mb-10 text-center">
          {lang === 'en' ? 'Sitemap' : lang === 'ru' ? 'Карта сайта' : 'Карта на сайта'}
        </h1>

        <ul className="space-y-6 text-lg">
          {staticPages.map((item) => (
            <li key={item.url}>
              <Link href={item.url.replace('https://corebitsystems.com', '')} className="flex items-center gap-3 hover:text-[#00C2C2] transition-colors">
                <div className="w-2 h-2 bg-[#00C2C2] rounded-full"></div>
                {item.name}
              </Link>
            </li>
          ))}

          <li>
            <Link href="/services" className="flex items-center gap-3 hover:text-[#00C2C2] transition-colors">
              <div className="w-2 h-2 bg-[#00C2C2] rounded-full"></div>
              {lang === 'en' ? 'Services' : lang === 'ru' ? 'Услуги' : 'Услуги'}
            </Link>

            <ul className="ml-6 mt-2 space-y-3 text-sm text-[#cccccc]">
              {Object.entries(servicesData).map(([slug, service]) => (
                <li key={slug}>
                  <Link href={`/services/${slug}`} className="flex items-center gap-2 hover:text-[#00C2C2] transition-colors">
                    <div className="w-1.5 h-1.5 bg-[#00C2C2] rounded-full"></div>
                    {service.title}
                  </Link>

                  <ul className="ml-6 mt-1 space-y-1 text-xs text-[#999999]">
                    {service.pricing.flatMap((cat) =>
                      cat.items.map((item) => {
                        const itemSlug = slugifyItem(item.name);
                        return (
                          <li key={item.name}>
                            <Link href={`/services/${slug}/${itemSlug}`} className="hover:text-[#00C2C2] transition-colors">
                              {item.name}
                            </Link>
                          </li>
                        );
                      })
                    )}
                  </ul>
                </li>
              ))}
            </ul>
          </li>
        </ul>

        <p className="mt-12 text-sm text-[#666666] text-center">
          {lang === 'en' ? 'XML sitemap' : lang === 'ru' ? 'XML-карта сайта' : 'XML карта на сайта'}:{' '}
          <a href="/sitemap.xml" className="text-[#00C2C2] underline" target="_blank" rel="noopener">
            /sitemap.xml
          </a>
        </p>
      </div>
    </main>
  );
}