// src/app/sitemap-1.xml/route.ts
import { NextResponse } from "next/server";
import { locations } from "@/data/locations";
import { locales, defaultLocale } from "@/lib/i18n";
import { SEO_BASE } from "@/seo/config";

export const dynamic = "force-dynamic";

function escapeXml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");
}

export async function GET() {
  try {
    const urls: string[] = [];

    for (const city of locations) {
      for (const lang of locales) {
        const locUrl = `${SEO_BASE.siteUrl}/${lang}/offices/${city.slug}`;
        
        // Alternates
        const alternates = locales
          .map((l) => {
            const href = `${SEO_BASE.siteUrl}/${l}/offices/${city.slug}`;
            const hrefLang = l === "en" ? "en-US" : l === "ru" ? "ru-RU" : "bg-BG";
            return `    <xhtml:link rel="alternate" hreflang="${hrefLang}" href="${escapeXml(href)}" />`;
          })
          .join("\n");

        const xDefault = `${SEO_BASE.siteUrl}/${defaultLocale}/offices/${city.slug}`;

        urls.push(`  <url>
    <loc>${escapeXml(locUrl)}</loc>
${alternates}
    <xhtml:link rel="alternate" hreflang="x-default" href="${escapeXml(xDefault)}" />
  </url>`);
      }
    }

    const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset
  xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
  xmlns:xhtml="http://www.w3.org/1999/xhtml"
>
${urls.join("\n")}
</urlset>`;

    return new NextResponse(xml, {
      headers: {
        "Content-Type": "application/xml; charset=utf-8",
      },
    });
  } catch (error) {
    console.error("[sitemap-1] Failed to generate sitemap:", error);
    return new NextResponse("Internal Server Error", { status: 500 });
  }
}
