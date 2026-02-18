// src/app/robots.ts
import type { MetadataRoute } from "next";
import { SEO_BASE } from "@/seo/config";

export default function robots(): MetadataRoute.Robots {
  const isProd = process.env.NODE_ENV === "production";

  // 🔒 Dev / Staging — полностью закрываем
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

  // 🚀 Production
  return {
    rules: [
      {
        userAgent: "*",
        allow: [
          "/",        // Разрешаем всё
          "/api/og",  // 🔥 ВАЖНО: разрешаем OG-картинки
        ],
        disallow: [
          "/api/",      // Закрываем остальное API
          "/admin/",
          "/login/",
          "/private/",
          "/cdn-cgi/",
        ],
      },
    ],
    sitemap: `${SEO_BASE.siteUrl}/sitemap.xml`,
    host: SEO_BASE.siteUrl,
  };
}
