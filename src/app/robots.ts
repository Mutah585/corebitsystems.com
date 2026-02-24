// src/app/robots.ts
import type { MetadataRoute } from "next";
import { SEO_BASE } from "@/seo/config";

/**
 * Corebit-grade robots:
 * - Dev/Staging: hard block everything
 * - Prod: block sensitive/internal paths
 * - Explicitly allow /api/og for social crawlers (Twitter/X, FB, LinkedIn, Slack, Discord, etc.)
 * - Keep sitemap + host
 *
 * Notes:
 * - We intentionally DO NOT add `Allow: /` (default is allow-all unless disallowed).
 * - We keep `/api/` blocked, but carve out a clean exception for `/api/og`.
 */
export default function robots(): MetadataRoute.Robots {
  const isProd = process.env.NODE_ENV === "production";

  // 🔒 Dev / Staging — fully closed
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

  // ✅ Production — secure + social-preview friendly
  return {
    rules: [
      /**
       * 1) Social / link preview bots
       * We explicitly allow OG image endpoint even if /api/ is blocked globally.
       * (Some bots are extra strict and appreciate a dedicated group.)
       */
      {
        userAgent: [
          // Twitter / X
          "Twitterbot",
          // Facebook
          "facebookexternalhit",
          "Facebot",
          // LinkedIn
          "LinkedInBot",
          // Slack / Discord / other chat unfurlers
          "Slackbot-LinkExpanding",
          "Slackbot",
          "Discordbot",
          // Telegram / WhatsApp / others (best-effort)
          "TelegramBot",
          "WhatsApp",
          // Pinterest / misc
          "Pinterest",
        ],
        allow: ["/api/og", "/api/og/"],
        disallow: [
          "/api/",
          "/admin/",
          "/login/",
          "/private/",
          "/cdn-cgi/",
        ],
      },

      /**
       * 2) Default rule for everyone else (including Google/Bing)
       * Block sensitive paths; keep everything else indexable.
       */
      {
        userAgent: "*",

        // Carve-out exception: OG images must remain fetchable
        allow: ["/api/og", "/api/og/"],

        // Block sensitive / noisy areas
        disallow: [
          "/api/",
          "/admin/",
          "/login/",
          "/private/",
          "/cdn-cgi/",
          // Optional hardening (uncomment if you ever introduce these)
          // "/_next/webpack-hmr",
        ],
      },
    ],

    // Canonical sitemap + host
    sitemap: `${SEO_BASE.siteUrl}/sitemap.xml`,
    host: new URL(SEO_BASE.siteUrl).hostname,
  };
}