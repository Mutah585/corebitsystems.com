// src/app/layout.tsx
import "./styles/globals.css";
import { GeistSans } from "geist/font/sans";
import Script from "next/script";

import StaticBackground from "@/components/StaticBackground";
import { ScrollToTopButton } from "@/components/ui/ScrollToTopButton";
import { SeoHead } from "@/seo/SeoHead";
import { buildAllJsonLd } from "@/seo/jsonld/all";

import { defaultLocale } from "@/lib/i18n";

const globalJsonLd = buildAllJsonLd({
  includeOrganization: true,
  includeWebsite: true,
  specific: { kind: "none" },
});

export const metadata = {
  metadataBase: new URL("https://corebitsystems.io"),
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang={defaultLocale} suppressHydrationWarning>
      <body
        className={`relative min-h-screen overflow-x-hidden bg-corebit-dark text-corebit-light antialiased ${GeistSans.className}`}
        data-scroll-behavior="smooth"
      >
        {/* LinkedIn Insight Tag */}
        <Script id="linkedin-insight" strategy="afterInteractive">
          {`
            _linkedin_partner_id = "9773073";
            window._linkedin_data_partner_ids = window._linkedin_data_partner_ids || [];
            window._linkedin_data_partner_ids.push(_linkedin_partner_id);
          `}
        </Script>

        <Script
          src="https://snap.licdn.com/li.lms-analytics/insight.min.js"
          strategy="afterInteractive"
        />

        <SeoHead jsonLd={globalJsonLd} />
        <StaticBackground />
        {children}
        <ScrollToTopButton />
      </body>
    </html>
  );
}