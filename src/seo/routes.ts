// seo/routes.ts
export const staticRoutes = [
  { path: '', priority: 1.0, freq: 'daily' },
  { path: '/about', priority: 0.8, freq: 'monthly' },
  { path: '/projects', priority: 0.7, freq: 'weekly' },
  { path: '/contact', priority: 0.8, freq: 'monthly' },
  { path: '/privacy', priority: 0.5, freq: 'yearly' },
  { path: '/terms', priority: 0.5, freq: 'yearly' },
  { path: '/cookie-policy', priority: 0.5, freq: 'yearly' },
  { path: '/sitemap', priority: 0.3, freq: 'monthly' },
] as const
