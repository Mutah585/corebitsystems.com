// next.config.ts
import type { NextConfig } from "next";

const isDev = process.env.NODE_ENV === "development";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false, // убираем X-Powered-By для безопасности
  swcMinify: true,        // ускоряет сборку и оптимизацию

  async headers() {
    const securityHeaders = [
      {
        key: "X-Content-Type-Options",
        value: "nosniff", // защита от MIME-sniffing
      },
      {
        key: "X-Frame-Options",
        value: "DENY", // запрет на встраивание в iframe
      },
      {
        key: "Referrer-Policy",
        value: "strict-origin-when-cross-origin", // безопасная передача реферера
      },
      {
        key: "Permissions-Policy",
        value: "camera=(), microphone=(), geolocation=()", // запрет доступа к чувствительным API
      },
    ];

    // CSP только в продакшене, чтобы не ломать dev (react-refresh требует unsafe-eval)
    const csp = [
      "default-src 'self'",
      "base-uri 'self'",
      "object-src 'none'",
      "img-src 'self' data: https: blob:",
      `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""}`,
      "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
      "font-src 'self' https://fonts.gstatic.com",
      "connect-src 'self' https:",
      ...(isDev ? [] : ["frame-ancestors 'none'"]),
    ].join("; ");

    return [
      {
        source: "/(.*)",
        headers: [
          ...securityHeaders,
          {
            key: "Content-Security-Policy",
            value: csp,
          },
        ],
      },
    ];
  },
};

export default nextConfig;
