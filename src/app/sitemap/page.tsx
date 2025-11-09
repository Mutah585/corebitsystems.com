// src/app/sitemap/page.tsx
import Link from 'next/link'

export const metadata = {
  title: 'Sitemap — Corebit Systems',
  description: 'Структура сайта Corebit Systems: страницы, услуги, контакты.',
}

export default function SitemapPage() {
  return (
    <main className="min-h-screen bg-corebit-dark text-corebit-light px-4 sm:px-6 lg:px-8 pt-24 pb-12">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl sm:text-4xl font-bold text-[#00C2C2] mb-10 text-center">
          Sitemap
        </h1>

        <ul className="space-y-6 text-lg">
          {[
            { name: 'Home', href: '/' },
            { name: 'About', href: '/about' },
            { name: 'Services', href: '/services', children: [
              { name: 'Web Development', href: '/services/web-development' },
              { name: 'Mobile Apps', href: '/services/mobile-apps' },
              { name: 'Support & Maintenance', href: '/services/support-maintenance' },
              { name: 'IT Integrations', href: '/services/it-integrations' },
              { name: 'Packages', href: '/services/packages' },
            ]},
            { name: 'Projects', href: '/projects' },
            { name: 'Contact', href: '/contact' },
            { name: 'Privacy Policy', href: '/privacy' },
            { name: 'Terms of Service', href: '/terms' },
            { name: 'Sitemap', href: '/sitemap' },
          ].map((item) => (
            <li key={item.name}>
              <Link href={item.href} className="flex items-center gap-3 hover:text-[#00C2C2] transition-colors">
                <div className="w-2 h-2 bg-[#00C2C2] rounded-full"></div>
                {item.name}
              </Link>

              {item.children && (
                <ul className="ml-6 mt-2 space-y-2 text-sm text-[#cccccc]">
                  {item.children.map((child) => (
                    <li key={child.name}>
                      <Link href={child.href} className="flex items-center gap-2 hover:text-[#00C2C2] transition-colors">
                        <div className="w-1.5 h-1.5 bg-[#00C2C2] rounded-full"></div>
                        {child.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ul>
      </div>
    </main>
  )
}