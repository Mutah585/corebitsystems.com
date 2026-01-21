// next.config.ts
import type { NextConfig } from "next";

const isDev = process.env.NODE_ENV === "development";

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
      },

      // Prod Strapi (Cloudflare proxied)
      {
        protocol: "https",
        hostname: "api.corebitsystems.io",
      },
    ],
  },

  /* -----------------------------------------
     Security Headers (STATIC CSP — PROD SAFE)
  ----------------------------------------- */
  async headers() {
    const securityHeaders = [
      { key: "X-Content-Type-Options", value: "nosniff" },
      { key: "X-Frame-Options", value: "DENY" },
      { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
      {
        key: "Permissions-Policy",
        value: "camera=(), microphone=(), geolocation=()",
      },
    ];

    const csp = [
      // Base
      "default-src 'self'",
      "base-uri 'self'",
      "object-src 'none'",

      // Images — КРИТИЧНО для next/image
      "img-src 'self' data: blob: https:",

      // Scripts
      isDev
        ? "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://challenges.cloudflare.com https://static.cloudflareinsights.com"
        : "script-src 'self' 'unsafe-inline' https://challenges.cloudflare.com https://static.cloudflareinsights.com",

      // Script elements (Next.js + Cloudflare)
      isDev
        ? "script-src-elem 'self' 'unsafe-inline' 'unsafe-eval' https://challenges.cloudflare.com https://static.cloudflareinsights.com"
        : "script-src-elem 'self' 'unsafe-inline' https://challenges.cloudflare.com https://static.cloudflareinsights.com",

      // Turnstile iframe
      "frame-src https://challenges.cloudflare.com",

      // Styles
      "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",

      // Fonts
      "font-src 'self' https://fonts.gstatic.com",

      // Network
      "connect-src 'self' https://challenges.cloudflare.com https://static.cloudflareinsights.com https: ws: wss:",

      // Anti-framing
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
