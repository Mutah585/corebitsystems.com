// src/app/sitemap.xml/route.ts
import { NextResponse } from "next/server";
import { SEO_BASE } from "@/seo/config";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const xml = `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <sitemap>
    <loc>${SEO_BASE.siteUrl}/sitemap-0.xml</loc>
  </sitemap>
  <sitemap>
    <loc>${SEO_BASE.siteUrl}/sitemap-1.xml</loc>
  </sitemap>
  <sitemap>
    <loc>${SEO_BASE.siteUrl}/sitemap-2.xml</loc>
  </sitemap>
</sitemapindex>`;

    return new NextResponse(xml, {
      headers: {
        "Content-Type": "application/xml; charset=utf-8",
      },
    });
  } catch (error) {
    console.error("[sitemap-index] Failed to generate index:", error);
    return new NextResponse("Internal Server Error", { status: 500 });
  }
}