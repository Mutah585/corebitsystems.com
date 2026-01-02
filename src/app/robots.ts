// src/app/robots.ts
import { MetadataRoute } from 'next'
import { SEO_BASE } from '@/seo/config'

export default function robots(): MetadataRoute.Robots {
  const isProd = process.env.NODE_ENV === 'production'

  // 🔒 Dev / Staging — полностью закрыто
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

  // 🚀 Production — открыто + явные поисковые боты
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
