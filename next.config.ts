// next.config.ts
import type { NextConfig } from "next";

const isDev = process.env.NODE_ENV === "development";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  experimental: {
    staticGenerationMaxConcurrency: 8,
  },

  images: {
    unoptimized: true,
  },

  async headers() {
    const securityHeaders = [
      { key: "X-Content-Type-Options", value: "nosniff" },
      { key: "X-Frame-Options", value: "DENY" },
      { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
      { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
    ];

    const csp = [
      // Base
      "default-src 'self'",
      "base-uri 'self'",
      "object-src 'none'",

      // Images
      "img-src 'self' data: blob: https: https://px.ads.linkedin.com",

      // Media
      "media-src 'self' https://corebitsystems-com.pages.dev",

      // Scripts
      isDev
        ? "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://challenges.cloudflare.com https://static.cloudflareinsights.com https://snap.licdn.com"
        : "script-src 'self' 'unsafe-inline' https://challenges.cloudflare.com https://static.cloudflareinsights.com https://snap.licdn.com",

      // Script elements
      isDev
        ? "script-src-elem 'self' 'unsafe-inline' 'unsafe-eval' https://challenges.cloudflare.com https://static.cloudflareinsights.com https://snap.licdn.com"
        : "script-src-elem 'self' 'unsafe-inline' https://challenges.cloudflare.com https://static.cloudflareinsights.com https://snap.licdn.com",

      // Turnstile iframe
      "frame-src https://challenges.cloudflare.com",

      // Styles
      "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",

      // Fonts
      "font-src 'self' https://fonts.gstatic.com",

      // Network
      "connect-src 'self' https://challenges.cloudflare.com https://static.cloudflareinsights.com https://px.ads.linkedin.com https://snap.licdn.com https: ws: wss:",

      // Anti-framing
      ...(isDev ? [] : ["frame-ancestors 'none'"]),
    ].join("; ");

    const staticCacheHeaders = [
      {
        key: "Cache-Control",
        value: "public, max-age=31536000, immutable",
      },
    ];

    return [
      {
        source: "/(.*)",
        headers: [
          ...securityHeaders,
          { key: "Content-Security-Policy", value: csp },
        ],
      },
      {
        source: "/_next/image",
        headers: staticCacheHeaders,
      },
      {
        source: "/hero-bg.webp",
        headers: staticCacheHeaders,
      },
      {
        source: "/hero-bg.jpg",
        headers: staticCacheHeaders,
      },
      {
        source: "/logo-dark.webp",
        headers: staticCacheHeaders,
      },
      {
        source: "/logo-dark.png",
        headers: staticCacheHeaders,
      },
      {
        source: "/team-photo.webp",
        headers: staticCacheHeaders,
      },
      {
        source: "/team-photo.jpg",
        headers: staticCacheHeaders,
      },
      {
        source: "/logo.svg",
        headers: staticCacheHeaders,
      },
      {
        source: "/og-image.png",
        headers: staticCacheHeaders,
      },
      {
        source: "/fonts/:path*",
        headers: staticCacheHeaders,
      },
      {
        source: "/videos/:path*",
        headers: staticCacheHeaders,
      },
    ];
  },
  webpack: (config, { isServer }) => {
    if (!isServer) {
      config.target = ["web", "es2022"];
      config.resolve.alias = {
        ...config.resolve.alias,
        "core-js/modules/es.array.at": false,
        "core-js/modules/es.array.flat": false,
        "core-js/modules/es.array.flat-map": false,
        "core-js/modules/es.object.from-entries": false,
      };
    }
    return config;
  },
};

export default nextConfig;