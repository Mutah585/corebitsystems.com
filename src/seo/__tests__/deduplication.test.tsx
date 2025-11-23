/** @jest-environment jsdom */
// src/seo/__tests__/deduplication.test.ts

import React from "react";
import { render } from "@testing-library/react";
import { SeoHead } from "../SeoHead";
import type { JSONLD } from "../jsonld/types";

const validOrganization: JSONLD = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Corebit Systems",
  url: "https://corebitsystems\.com",
};

const validArticle: JSONLD = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "Test 1",
  datePublished: "2024-01-01",
  image: ["https://corebitsystems\.com/img1.jpg"],
};

const sameArticleDifferentObject: JSONLD = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "Test 1",
  datePublished: "2024-01-01",
  image: ["https://corebitsystems\.com/img1.jpg"],
};

const articleWithDifferentHeadline: JSONLD = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "Different Headline",
  datePublished: "2024-01-01",
  image: ["https://corebitsystems\.com/img1.jpg"],
};

const schemaWithId1: JSONLD = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": "corebit-main",
  name: "Corebit",
};

const schemaWithId2: JSONLD = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": "corebit-second",
  name: "Corebit",
};

describe("SeoHead / deduplication", () => {
  test("does not duplicate identical JSONLD objects (same reference)", () => {
    const { container } = render(
      <SeoHead jsonLd={[validOrganization, validOrganization]} />
    );

    const scripts = container.querySelectorAll(
      "script[type='application/ld+json']"
    );
    expect(scripts.length).toBe(1);
  });

  test("does not duplicate identical JSONLD objects (different references but same content)", () => {
    const { container } = render(
      <SeoHead jsonLd={[validArticle, sameArticleDifferentObject]} />
    );

    const scripts = container.querySelectorAll(
      "script[type='application/ld+json']"
    );
    expect(scripts.length).toBe(1);
  });

  test("renders both schemas when they differ", () => {
    const { container } = render(
      <SeoHead jsonLd={[validArticle, articleWithDifferentHeadline]} />
    );

    const scripts = container.querySelectorAll(
      "script[type='application/ld+json']"
    );
    expect(scripts.length).toBe(2);
  });

  test("does not duplicate schemas with the same @id", () => {
    const copyWithSameId: JSONLD = { ...schemaWithId1 };

    const { container } = render(
      <SeoHead jsonLd={[schemaWithId1, copyWithSameId]} />
    );

    const scripts = container.querySelectorAll(
      "script[type='application/ld+json']"
    );
    expect(scripts.length).toBe(1);
  });

  test("renders both schemas when @id differs", () => {
    const { container } = render(
      <SeoHead jsonLd={[schemaWithId1, schemaWithId2]} />
    );

    const scripts = container.querySelectorAll(
      "script[type='application/ld+json']"
    );
    expect(scripts.length).toBe(2);
  });

  test("renders both schemas even with same @type but different details", () => {
    const { container } = render(
      <SeoHead jsonLd={[validArticle, articleWithDifferentHeadline]} />
    );

    const scripts = container.querySelectorAll(
      "script[type='application/ld+json']"
    );
    expect(scripts.length).toBe(2);
  });

  test("skips cyclic JSONLD objects safely (does not throw)", () => {
    type CyclicJSON = Record<string, unknown> & { self?: unknown };

    const cyclic: CyclicJSON = {
      "@context": "https://schema.org",
      "@type": "Organization",
    };

    cyclic.self = cyclic; // создаём циклическую ссылку

    const { container } = render(
      <SeoHead jsonLd={[validOrganization, cyclic]} />
    );

    const scripts = container.querySelectorAll(
      "script[type='application/ld+json']"
    );
    expect(scripts.length).toBe(1); // только validOrganization
  });
});
