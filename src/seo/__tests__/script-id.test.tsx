/** @jest-environment jsdom */
// src/seo/__tests__/script-id.test.ts

import React from "react"
import { render } from "@testing-library/react"
import { SeoHead } from "../SeoHead"
import type { JSONLD } from "../jsonld/types"

const schemaWithId: JSONLD = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": "corebit main-org!!",
  name: "Corebit"
}

const schemaWithCleanId: JSONLD = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": "corebit",
  name: "Corebit"
}

const schemaWithoutId_1: JSONLD = {
  "@context": "https://schema.org",
  "@type": "Organization",
  url: "https://corebitsystems\.com"
}

const schemaWithoutId_2: JSONLD = {
  "@context": "https://schema.org",
  "@type": "Organization",
  url: "https://corebitsystems\.com/about"
}

describe("SeoHead / script ID generation", () => {
  test("uses @id to generate script element ID", () => {
    const { container } = render(<SeoHead jsonLd={[schemaWithCleanId]} />)

    // ожидается id = "corebit-jsonld-corebit"
    const script = container.querySelector("#corebit-jsonld-corebit")

    expect(script).not.toBeNull()
    expect(script?.innerHTML).toContain('"@id":"corebit"')
  })

  test("sanitizes invalid characters in @id", () => {
    const { container } = render(<SeoHead jsonLd={[schemaWithId]} />)

    // пробел → _, ! → _ → ожидается "corebit_main-org__"
    const expectedId = "corebit-jsonld-corebit_main-org__"
    const script = container.querySelector(`#${expectedId}`)

    expect(script).not.toBeNull()
    expect(script?.innerHTML).toContain('"@id":"corebit main-org!!"')
  })

  test("creates deterministic fallback ID when @id is missing", () => {
    const { container } = render(<SeoHead jsonLd={[schemaWithoutId_1]} />)

    const scripts = container.querySelectorAll("script[type='application/ld+json']")
    expect(scripts.length).toBe(1)

    const script = scripts[0]

    // fallback id всегда начинается с corebit-jsonld-
    expect(script.id.startsWith("corebit-jsonld-")).toBe(true)
  })

  test("ensures two schemas without @id get different fallback IDs", () => {
    const { container } = render(
      <SeoHead jsonLd={[schemaWithoutId_1, schemaWithoutId_2]} />
    )

    const scripts = container.querySelectorAll("script[type='application/ld+json']")

    expect(scripts.length).toBe(2)
    expect(scripts[0].id).not.toBe(scripts[1].id)
  })

  test("fallback ID is stable across re-renders", () => {
    const firstRender = render(<SeoHead jsonLd={[schemaWithoutId_1]} />)
    const firstId = firstRender.container.querySelector("script")?.id

    const secondRender = render(<SeoHead jsonLd={[schemaWithoutId_1]} />)
    const secondId = secondRender.container.querySelector("script")?.id

    // одинаковый контент → одинаковый хэш → одинаковый ID
    expect(firstId).toBe(secondId)
  })
})
