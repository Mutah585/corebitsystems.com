// src/app/layout.tsx
import "./styles/globals.css";
import { GeistSans } from "geist/font/sans";
import StaticBackground from "@/components/StaticBackground";
import { ScrollToTopButton } from "@/components/ui/ScrollToTopButton";
import { SeoHead } from "@/seo/SeoHead";
import { buildAllJsonLd } from "@/seo/jsonld/all";

const globalJsonLd = buildAllJsonLd({
  includeOrganization: true,
  includeWebsite: true,
  specific: { kind: "none" },
});

export const metadata = {
  metadataBase: new URL("https://corebitsystems.com"),
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <body
        className={`relative min-h-screen overflow-x-hidden bg-corebit-dark text-corebit-light antialiased ${GeistSans.className}`}
      >
        <SeoHead jsonLd={globalJsonLd} />
        <StaticBackground />
        {children}
        <ScrollToTopButton />
      </body>
    </html>
  );
}
