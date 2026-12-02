// src/app/robots.ts
import type { MetadataRoute } from "next";
import { SEO_BASE } from "@/seo/config";

/**
 * Corebit-grade robots — premium edition
 *
 * Goals:
 * - Dev / staging: block everything
 * - Prod: allow indexing of public pages only
 * - Keep sensitive / noisy paths closed
 * - Explicitly allow OG image endpoint for social unfurlers
 * - Keep sitemap + host
 *
 * Notes:
 * - We intentionally do NOT add `Allow: /` globally.
 *   By default, everything is crawlable unless explicitly disallowed.
 *
 * - We block `/api/` broadly, but carve out `/api/og`
 *   because social crawlers need it for previews.
 *
 * - Separate rule groups are kept on purpose:
 *   this makes crawler intent explicit and easier to extend later.
 */
export default function robots(): MetadataRoute.Robots {
  const isProd = process.env.NODE_ENV === "production" &&
    (!process.env.VERCEL_ENV || process.env.VERCEL_ENV === "production");

  /* -----------------------------------------
     DEV / STAGING — fully closed
  ----------------------------------------- */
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

  /* -----------------------------------------
     Shared path policy
  ----------------------------------------- */
  const SOCIAL_OG_ALLOW = ["/api/og", "/api/og/"];

  const SENSITIVE_DISALLOW = [
    "/api/",
    "/admin/",
    "/login/",
    "/private/",
    "/cdn-cgi/",

    // Future-safe reserved/internal areas
    "/_next/webpack-hmr",
    "/_vercel/",
  ];

  /* -----------------------------------------
     Known social / unfurl bots
     These bots often fetch OG assets for rich previews.
  ----------------------------------------- */
  const SOCIAL_BOTS = [
    // X / Twitter
    "Twitterbot",

    // Meta
    "facebookexternalhit",
    "Facebot",

    // LinkedIn
    "LinkedInBot",

    // Slack
    "Slackbot-LinkExpanding",
    "Slackbot",

    // Discord
    "Discordbot",

    // Telegram / WhatsApp
    "TelegramBot",
    "WhatsApp",

    // Pinterest
    "Pinterest",
  ];

  return {
    rules: [
      /**
       * 1) Social / preview crawlers
       * Allow OG endpoint explicitly, while keeping internal paths closed.
       */
      {
        userAgent: SOCIAL_BOTS,
        allow: SOCIAL_OG_ALLOW,
        disallow: SENSITIVE_DISALLOW,
      },

      /**
       * 2) Main search crawlers
       * Explicitly define policy for major engines.
       * This is not strictly required, but keeps intent premium and explicit.
       */
      {
        userAgent: ["Googlebot", "Bingbot", "Yandex", "DuckDuckBot"],
        allow: SOCIAL_OG_ALLOW,
        disallow: SENSITIVE_DISALLOW,
      },

      /**
       * 3) Default fallback for everyone else
       */
      {
        userAgent: "*",
        allow: SOCIAL_OG_ALLOW,
        disallow: SENSITIVE_DISALLOW,
      },
    ],

    sitemap: `${SEO_BASE.siteUrl}/sitemap.xml`,
    host: new URL(SEO_BASE.siteUrl).hostname,
  };
}