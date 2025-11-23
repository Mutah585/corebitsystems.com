/** @jest-environment jsdom */

import { getAlternateLinks } from "../config"

describe("getAlternateLinks() — Ultra edge cases", () => {
  test("query parameters propagate correctly", () => {
    const links = getAlternateLinks("/about?x=1")

    expect(links.map((l) => l.href)).toEqual([
      "https://corebitsystems.com/en/about?x=1",
      "https://corebitsystems.com/ru/about?x=1",
      "https://corebitsystems.com/bg/about?x=1",
      "https://corebitsystems.com/about?x=1"
    ])
  })

  test("hash fragments propagate correctly", () => {
    const links = getAlternateLinks("/services#pricing")

    expect(links.map((l) => l.href)).toEqual([
      "https://corebitsystems.com/en/services#pricing",
      "https://corebitsystems.com/ru/services#pricing",
      "https://corebitsystems.com/bg/services#pricing",
      "https://corebitsystems.com/services#pricing"
    ])
  })

  test("double prefixes cleaned properly", () => {
    const links = getAlternateLinks("/ru/ru/web")

    expect(links[0].href).toBe("https://corebitsystems.com/en/web")
    expect(links[3].href).toBe("https://corebitsystems.com/web")
  })
})
