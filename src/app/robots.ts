// src/app/robots.ts
import type { MetadataRoute } from "next";
import { SEO_BASE } from "@/seo/config";

export default function robots(): MetadataRoute.Robots {
  const isProd = process.env.NODE_ENV === "production";

  // 🔒 Dev / Staging — полностью закрыто от индексации
  if (!isProd) {
    return {
      rules: [
        {
          userAgent: "*",
          disallow: "/",
        },
      ],
    };
  }

  // 🚀 Production — открытая индексация + чистый crawl budget
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: [
          "/api/",       // Внутренние API
          "/admin/",     // Админка
          "/login/",     // Авторизация
          "/private/",   // Личные кабинеты
          "/cdn-cgi/", // Cloudflare internal (email-protection, etc.)
        ],
      },
    ],
    sitemap: `${SEO_BASE.siteUrl}/sitemap.xml`,
    host: SEO_BASE.siteUrl,
  };
}
