/** @jest-environment jsdom */

import { normalizePath } from "../config";

describe("normalizePath() — Level 3 Edge Cases", () => {
  test("collapses duplicate slashes", () => {
    expect(normalizePath("//about")).toBe("/about");
    expect(normalizePath("///services//web")).toBe("/services/web");
  });

  test("handles relative paths", () => {
    expect(normalizePath("./about")).toBe("/about");
    expect(normalizePath("../test")).toBe("/test");
  });

  test("keeps special protocols intact (mailto, tel, file)", () => {
    expect(normalizePath("mailto:test@example.com")).toBe("/");
    expect(normalizePath("tel:+123")).toBe("/");
    expect(normalizePath("file:///C:/temp")).toBe("/");
  });

  test("handles full valid URLs", () => {
    expect(normalizePath("https://corebitsystems.com/about")).toBe("/about");
    expect(normalizePath("http://example.com/x/y")).toBe("/x/y");
  });

  test("empty or invalid input returns '/'", () => {
    // @ts-expect-error invalid input type for testing fallback behavior
    expect(normalizePath(undefined)).toBe("/");
    // @ts-expect-error invalid input type for testing fallback behavior
    expect(normalizePath(null)).toBe("/");
    expect(normalizePath("")).toBe("/");
    expect(normalizePath("   ")).toBe("/");
  });
});
