// next-sitemap.config.js
module.exports = {
  siteUrl: "https://corebitsystems.io",

  // robots.txt генерируется ТОЛЬКО через src/app/robots.ts
  generateRobotsTxt: false,

  sitemapSize: 5000,
  changefreq: "weekly",
  priority: 0.7,
};