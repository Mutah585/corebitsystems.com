// app/sitemap.ts
import { MetadataRoute } from 'next';
import { servicesData } from '@/lib/services';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://corebitsystems.com';

  // Статические страницы
  const staticPages = [
    { url: '', lastModified: new Date(), changeFrequency: 'daily' as const, priority: 1 },
    { url: '/about', lastModified: new Date(), changeFrequency: 'monthly' as const, priority: 0.8 },
    { url: '/projects', lastModified: new Date(), changeFrequency: 'weekly' as const, priority: 0.7 },
    { url: '/contact', lastModified: new Date(), changeFrequency: 'monthly' as const, priority: 0.8 },
    { url: '/privacy', lastModified: new Date(), changeFrequency: 'yearly' as const, priority: 0.5 },
    { url: '/terms', lastModified: new Date(), changeFrequency: 'yearly' as const, priority: 0.5 },
    { url: '/sitemap', lastModified: new Date(), changeFrequency: 'monthly' as const, priority: 0.3 },
  ].map(page => ({
    url: `${baseUrl}${page.url}`,
    lastModified: page.lastModified,
    changeFrequency: page.changeFrequency,
    priority: page.priority,
  }));

  // Динамические: /services/[slug]
  const servicePages = Object.keys(servicesData).map(slug => ({
    url: `${baseUrl}/services/${slug}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: 0.9,
  }));

  // Динамические: /services/[slug]/[item]
  const itemPages: MetadataRoute.Sitemap = [];
  Object.entries(servicesData).forEach(([slug, service]) => {
    service.pricing.forEach(category => {
      category.items.forEach(item => {
        const itemSlug = slugifyItem(item.name);
        itemPages.push({
          url: `${baseUrl}/services/${slug}/${itemSlug}`,
          lastModified: new Date(),
          changeFrequency: 'monthly' as const,
          priority: 0.8,
        });
      });
    });
  });

  return [...staticPages, ...servicePages, ...itemPages];
}

// Импортируем slugifyItem
import { slugifyItem } from '@/lib/services';
