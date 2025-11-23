/** @jest-environment jsdom */

import { stripLangFromPath } from "../config"

describe("stripLangFromPath() — advanced cases", () => {
  test("removes top-level language prefixes", () => {
    expect(stripLangFromPath("/en/about")).toBe("/about")
    expect(stripLangFromPath("/ru")).toBe("/")
    expect(stripLangFromPath("/bg/")).toBe("/")
  })

  test("handles double prefixes", () => {
    expect(stripLangFromPath("/ru/ru/about")).toBe("/about")
    expect(stripLangFromPath("/ru/en/about")).toBe("/about")
    expect(stripLangFromPath("/bg/ru/web")).toBe("/web")
  })

  test("collapses excessive slashes", () => {
    expect(stripLangFromPath("/ru////services")).toBe("/services")
    expect(stripLangFromPath("//bg///shop")).toBe("/shop")
  })

  test("keeps path intact if no language prefix", () => {
    expect(stripLangFromPath("/shop/web")).toBe("/shop/web")
  })
})
