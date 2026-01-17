// next.config.ts
import type { NextConfig } from "next";

const isDev = process.env.NODE_ENV === "development";

/**
 * Безопасно вытаскиваем хост Strapi из ENV
 * (STRAPI_URL или NEXT_PUBLIC_STRAPI_URL)
 */
function resolveStrapiRemotePattern() {
  const raw = process.env.STRAPI_URL || process.env.NEXT_PUBLIC_STRAPI_URL;

  if (!raw) return null;

  try {
    const url = new URL(raw);

    return {
      protocol: url.protocol.replace(":", "") as "http" | "https",
      hostname: url.hostname,
      port: url.port || "",
      pathname: "/uploads/**",
    };
  } catch {
    return null;
  }
}

const strapiRemotePattern = resolveStrapiRemotePattern();

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,

  /* -----------------------------------------
     next/image — Strapi support
  ----------------------------------------- */
  images: {
    remotePatterns: [
      // Local Strapi (dev)
      {
        protocol: "http",
        hostname: "localhost",
        port: "1337",
        pathname: "/uploads/**",
      },

      // Prod / staging Strapi (from ENV)
      ...(strapiRemotePattern ? [strapiRemotePattern] : []),
    ],
  },

  /* -----------------------------------------
     Security Headers (STATIC CSP — WORKING)
  ----------------------------------------- */
  async headers() {
    const securityHeaders = [
      {
        key: "X-Content-Type-Options",
        value: "nosniff",
      },
      {
        key: "X-Frame-Options",
        value: "DENY",
      },
      {
        key: "Referrer-Policy",
        value: "strict-origin-when-cross-origin",
      },
      {
        key: "Permissions-Policy",
        value: "camera=(), microphone=(), geolocation=()",
      },
    ];

    /**
     * ⚠️ ВАЖНО
     * Next.js App Router требует inline-скрипты
     * для гидратации и RSC.
     *
     * Поэтому в PROD мы ОСОЗНАННО
     * оставляем 'unsafe-inline'
     */
    const csp = [
      "default-src 'self'",
      "base-uri 'self'",
      "object-src 'none'",

      // Images
      "img-src 'self' data: blob: https:",

      // Scripts — ключевой момент
      isDev
        ? "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://challenges.cloudflare.com"
        : "script-src 'self' 'unsafe-inline' https://challenges.cloudflare.com",

      // Styles
      "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",

      // Fonts
      "font-src 'self' https://fonts.gstatic.com",

      // API / Strapi / Edge / WS
      "connect-src 'self' https: ws: wss:",

      // Extra hardening (prod only)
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
