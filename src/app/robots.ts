// src/app/robots.ts
import { MetadataRoute } from 'next'
import { SEO_BASE } from '@/seo/config'

export default function robots(): MetadataRoute.Robots {
  const isProd = SEO_BASE.siteUrl.startsWith('https://corebitsystems.com')

  // ❌ Dev / staging — полностью закрыто
  if (!isProd) {
    return {
      rules: [
        {
          userAgent: '*',
          disallow: '/',
        },
      ],
    }
  }

  // ✅ Production — открыто + явные поисковые боты
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
      },
      {
        userAgent: 'Googlebot',
        allow: '/',
      },
      {
        userAgent: 'Bingbot',
        allow: '/',
      },
      {
        userAgent: 'Yandex',
        allow: '/',
      },
    ],
    sitemap: `${SEO_BASE.siteUrl}/sitemap.xml`,
  }
}
