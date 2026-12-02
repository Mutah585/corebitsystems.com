/** @jest-environment jsdom */
// src/seo/__tests__/validation.test.tsx

import React from "react"
import { render } from "@testing-library/react"
import { SeoHead } from "../SeoHead"
import type { JSONLD } from "../jsonld/types"

// ---------- VALID SCHEMAS ----------
const validOrganization: JSONLD = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Corebit Systems",
  url: "https://corebitsystems\.com"
}

const validArticle: JSONLD = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "Test Headline",
  datePublished: "2024-01-01",
  image: ["https://corebitsystems\.com/test.jpg"]
}

// ---------- INVALID SCHEMAS ----------
const invalidMissingContext = {
  "@type": "Organization",
  name: "MissingContext"
}

const invalidMissingType = {
  "@context": "https://schema.org",
  name: "MissingType"
}

const invalidWrongContext = {
  "@context": "http://example.com",
  "@type": "Organization"
}

const invalidWrongType: JSONLD = {
  "@context": "https://schema.org",
  "@type": "NotAllowedType",
  name: "Weird"
}

describe("SeoHead / validation only", () => {
  test("returns null when jsonLd is undefined", () => {
    const { container } = render(<SeoHead />)
    expect(container.firstChild).toBeNull()
  })

  test("returns null when jsonLd is an empty array", () => {
    const { container } = render(<SeoHead jsonLd={[]} />)
    expect(container.firstChild).toBeNull()
  })

  test("renders one <script> for one valid Organization schema", () => {
    const { container } = render(<SeoHead jsonLd={[validOrganization]} />)

    const scripts = container.querySelectorAll("script[type='application/ld+json']")
    expect(scripts.length).toBe(1)

    const script = scripts[0]
    expect(script.innerHTML).toContain('"@context":"https://schema.org"')
    expect(script.innerHTML).toContain('"@type":"Organization"')
  })

  test("skips invalid schemas missing @context or @type or wrong context/type", () => {
    const { container } = render(
      <SeoHead
        jsonLd={[
          validOrganization,
          invalidMissingContext as unknown as JSONLD,
          invalidMissingType as unknown as JSONLD,
          invalidWrongContext as unknown as JSONLD,
          invalidWrongType
        ]}
      />
    )

    const scripts = container.querySelectorAll("script[type='application/ld+json']")
    expect(scripts.length).toBe(1)

    const script = scripts[0]
    expect(script.innerHTML).toContain('"@type":"Organization"')
    expect(script.innerHTML).not.toContain("MissingContext")
    expect(script.innerHTML).not.toContain("MissingType")
    expect(script.innerHTML).not.toContain("NotAllowedType")
  })

  test("adds data-schema-type attribute for valid Article schema", () => {
    const { container } = render(<SeoHead jsonLd={[validArticle]} />)

    const script = container.querySelector("script[data-schema-type='Article']")
    expect(script).not.toBeNull()
    expect(script?.innerHTML).toContain('"@type":"Article"')
  })
})
