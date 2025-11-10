// src/app/sitemap/page.tsx
import Link from 'next/link';
import { servicesData, slugifyItem } from '@/lib/services';

export const metadata = {
  title: 'Sitemap — Corebit Systems',
  description: 'Структура сайта Corebit Systems: все страницы и услуги.',
};

export default function SitemapPage() {
  return (
    <main className="min-h-screen bg-corebit-dark text-corebit-light px-4 sm:px-6 lg:px-8 pt-24 pb-12">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl sm:text-4xl font-bold text-[#00C2C2] mb-10 text-center">
          Sitemap
        </h1>

        <ul className="space-y-6 text-lg">
          {/* Статические страницы */}
          {[
            { name: 'Home', href: '/' },
            { name: 'About', href: '/about' },
            { name: 'Projects', href: '/projects' },
            { name: 'Contact', href: '/contact' },
            { name: 'Privacy Policy', href: '/privacy' },
            { name: 'Terms of Service', href: '/terms' },
          ].map((item) => (
            <li key={item.name}>
              <Link
                href={item.href}
                className="flex items-center gap-3 hover:text-[#00C2C2] transition-colors"
              >
                <div className="w-2 h-2 bg-[#00C2C2] rounded-full"></div>
                {item.name}
              </Link>
            </li>
          ))}

          {/* Услуги */}
          <li>
            <Link
              href="/services"
              className="flex items-center gap-3 hover:text-[#00C2C2] transition-colors"
            >
              <div className="w-2 h-2 bg-[#00C2C2] rounded-full"></div>
              Services
            </Link>

            <ul className="ml-6 mt-2 space-y-3 text-sm text-[#cccccc]">
              {Object.entries(servicesData).map(([slug, service]) => (
                <li key={slug}>
                  <Link
                    href={`/services/${slug}`}
                    className="flex items-center gap-2 hover:text-[#00C2C2] transition-colors"
                  >
                    <div className="w-1.5 h-1.5 bg-[#00C2C2] rounded-full"></div>
                    {service.title}
                  </Link>

                  <ul className="ml-6 mt-1 space-y-1 text-xs text-[#999999]">
                    {service.pricing
                      .flatMap((cat) => cat.items)
                      .map((item) => {
                        const itemSlug = slugifyItem(item.name);
                        return (
                          <li key={item.name}>
                            <Link
                              href={`/services/${slug}/${itemSlug}`}
                              className="hover:text-[#00C2C2] transition-colors"
                            >
                              {item.name}
                            </Link>
                          </li>
                        );
                      })}
                  </ul>
                </li>
              ))}
            </ul>
          </li>

          {/* Сам sitemap */}
          <li>
            <Link
              href="/sitemap"
              className="flex items-center gap-3 hover:text-[#00C2C2] transition-colors"
            >
              <div className="w-2 h-2 bg-[#00C2C2] rounded-full"></div>
              Sitemap (this page)
            </Link>
          </li>
        </ul>

        <p className="mt-12 text-sm text-[#666666] text-center">
          XML sitemap:{' '}
          <a href="/sitemap.xml" className="text-[#00C2C2] underline">
            /sitemap.xml
          </a>
        </p>
      </div>
    </main>
  );
}