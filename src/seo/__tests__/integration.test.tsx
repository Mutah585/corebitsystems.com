/** @jest-environment jsdom */
// src/seo/__tests__/integration.test.tsx

import React from "react";
import { render } from "@testing-library/react";
import { SeoHead } from "../SeoHead";
import type { JSONLD } from "../jsonld/types";

// ---------- TEST SCHEMAS ----------
const orgSchema: JSONLD = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Corebit Systems",
  url: "https://corebitsystems.com",
  logo: "https://corebitsystems.com/logo.png",
};

const websiteSchema: JSONLD = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  url: "https://corebitsystems.com",
  name: "Corebit Systems — Premium Web Development",
  potentialAction: {
    "@type": "SearchAction",
    target: "https://corebitsystems.com/?q={search_term_string}",
    "query-input": "required name=search_term_string",
  },
};

const breadcrumbSchema: JSONLD = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: "Home",
      item: "https://corebitsystems.com/",
    },
    {
      "@type": "ListItem",
      position: 2,
      name: "Services",
      item: "https://corebitsystems.com/services",
    },
  ],
};

const articleSchema: JSONLD = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "Why Your Business Needs a Premium Website",
  author: {
    "@type": "Person",
    name: "Corebit Systems Team",
  },
  datePublished: "2024-01-01",
  image: ["https://corebitsystems.com/img/hero.jpg"],
};

// duplicate for dedup integration testing
const articleDuplicate: JSONLD = {
  ...articleSchema,
};

describe("SeoHead / integration", () => {
  test("renders full SEO stack (Organization + Website + Breadcrumb + Article)", () => {
    const { container } = render(
      <SeoHead
        jsonLd={[orgSchema, websiteSchema, breadcrumbSchema, articleSchema]}
      />
    );

    const scripts = container.querySelectorAll(
      "script[type='application/ld+json']"
    );
    expect(scripts.length).toBe(4);

    // Organization
    expect(scripts[0].innerHTML).toContain('"@type":"Organization"');

    // Website
    expect(scripts[1].innerHTML).toContain('"@type":"WebSite"');

    // BreadcrumbList
    expect(scripts[2].innerHTML).toContain('"@type":"BreadcrumbList"');

    // Article
    expect(scripts[3].innerHTML).toContain('"@type":"Article"');
  });

  test("deduplicates in integration mode (duplicate article)", () => {
    const { container } = render(
      <SeoHead
        jsonLd={[
          orgSchema,
          articleSchema,
          articleDuplicate, // duplicate
          breadcrumbSchema,
        ]}
      />
    );

    const scripts = container.querySelectorAll(
      "script[type='application/ld+json']"
    );
    expect(scripts.length).toBe(3);
  });

  test("respects rendering order and schema type metadata", () => {
    const { container } = render(
      <SeoHead jsonLd={[orgSchema, websiteSchema, articleSchema]} />
    );

    const scripts = container.querySelectorAll(
      "script[type='application/ld+json']"
    );

    expect(scripts.length).toBe(3);

    expect((scripts[0] as HTMLElement).dataset.schemaType).toBe("Organization");
    expect((scripts[1] as HTMLElement).dataset.schemaType).toBe("WebSite");
    expect((scripts[2] as HTMLElement).dataset.schemaType).toBe("Article");
  });

  test("snapshot: full stack SEO JSON-LD output", () => {
    const { container } = render(
      <SeoHead
        jsonLd={[orgSchema, websiteSchema, breadcrumbSchema, articleSchema]}
      />
    );

    expect(container).toMatchSnapshot();
  });
});
