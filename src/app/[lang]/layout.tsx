// src/app/[lang]/layout.tsx
import type { ReactNode } from "react";
import "@/app/styles/globals.css";
import { GeistSans } from "geist/font/sans";

import RootClientWrapper from "@/components/RootClientWrapper";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import GlobalLanguageSwitcher from "@/components/GlobalLanguageSwitcher";
import GDPRBanner from "@/components/GDPRBanner";
import Reveal from "@/components/ui/Reveal";

import StaticBackground from "@/components/StaticBackground";
import { ScrollToTopButton } from "@/components/ui/ScrollToTopButton";
import { SeoHead } from "@/seo/SeoHead";
import { buildAllJsonLd } from "@/seo/jsonld/all";
import DeferredAnalytics from "@/components/DeferredAnalytics";

import { getDictionary } from "@/lib/dictionary";
import { locales, defaultLocale, type Locale } from "@/lib/i18n";

interface LayoutProps {
  children: ReactNode;
  params: Promise<{ lang: string }>;
}

const isValidLocale = (lang: string): lang is Locale =>
  locales.includes(lang as Locale);

export async function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export const metadata = {
  metadataBase: new URL("https://corebitsystems.io"),
};

const globalJsonLd = buildAllJsonLd({
  includeOrganization: true,
  includeWebsite: true,
  specific: { kind: "none" },
});

export default async function RootLayout({
  children,
  params,
}: LayoutProps) {
  const { lang } = await params;
  const locale = isValidLocale(lang) ? lang : defaultLocale;

  const dict = await getDictionary(locale);

  return (
    <html lang={locale} suppressHydrationWarning>
      <head>
        {/* Connection hints to speed up DNS/TCP handshakes */}
        <link rel="preconnect" href="https://snap.licdn.com" />
        <link rel="preconnect" href="https://challenges.cloudflare.com" />
        <link rel="dns-prefetch" href="https://snap.licdn.com" />
        <link rel="dns-prefetch" href="https://challenges.cloudflare.com" />

        {/* Inlined Layout Foundations (CLS = 0) */}
        <style dangerouslySetInnerHTML={{ __html: `
          html, body {
            background-color: #0d0e12;
            color: #fafafa;
          }
        `}} />

        {/* Runtime style interceptor to load CSS stylesheets asynchronously */}
        <script dangerouslySetInnerHTML={{ __html: `
          (function() {
            const observer = new MutationObserver((mutations) => {
              mutations.forEach((mutation) => {
                mutation.addedNodes.forEach((node) => {
                  if (node.tagName === 'LINK' && node.rel === 'stylesheet' && !node.getAttribute('media')) {
                    node.setAttribute('media', 'print');
                    node.onload = function() { this.media = 'all'; };
                  }
                });
              });
            });
            observer.observe(document.head || document.documentElement, { childList: true, subtree: true });
          })();
        `}} />
      </head>
      <body
        className={`relative min-h-screen overflow-x-hidden bg-corebit-dark text-corebit-light antialiased ${GeistSans.className}`}
        data-scroll-behavior="smooth"
      >
        <DeferredAnalytics />

        <SeoHead jsonLd={globalJsonLd} />
        <StaticBackground />

        <RootClientWrapper>
          <Reveal />

          <Header dict={dict} lang={locale} />
          <GlobalLanguageSwitcher currentLang={locale} />

          <main className="relative z-10 min-h-screen pt-0">
            {children}
          </main>

          <Footer dict={dict.footer} lang={locale} />
          <GDPRBanner t={dict.gdpr} lang={locale} />
        </RootClientWrapper>

        <ScrollToTopButton />
      </body>
    </html>
  );
}
