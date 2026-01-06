/** @jest-environment jsdom */

import { getAlternateLinks } from "../config"

describe("getAlternateLinks() — Ultra edge cases", () => {
  test("query parameters propagate correctly", () => {
    const links = getAlternateLinks("/about?x=1")

    expect(links.map((l) => l.href)).toEqual([
      "https://corebitsystems.io/en/about?x=1",
      "https://corebitsystems.io/ru/about?x=1",
      "https://corebitsystems.io/bg/about?x=1",
      "https://corebitsystems.io/about?x=1"
    ])
  })

  test("hash fragments propagate correctly", () => {
    const links = getAlternateLinks("/services#pricing")

    expect(links.map((l) => l.href)).toEqual([
      "https://corebitsystems.io/en/services#pricing",
      "https://corebitsystems.io/ru/services#pricing",
      "https://corebitsystems.io/bg/services#pricing",
      "https://corebitsystems.io/services#pricing"
    ])
  })

  test("double prefixes cleaned properly", () => {
    const links = getAlternateLinks("/ru/ru/web")

    expect(links[0].href).toBe("https://corebitsystems.io/en/web")
    expect(links[3].href).toBe("https://corebitsystems.io/web")
  })
})
