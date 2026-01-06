/** @jest-environment jsdom */

import { getCanonical } from "../config";

describe("getCanonical() — edge behavior with query and hash", () => {
  test("keeps query parameters", () => {
    expect(getCanonical("/about?ref=123")).toBe(
      "https://corebitsystems.io/about?ref=123"
    );
  });

  test("keeps hash fragments", () => {
    expect(getCanonical("/services#pricing")).toBe(
      "https://corebitsystems.io/services#pricing"
    );
  });

  test("keeps both query and hash", () => {
    expect(getCanonical("/test?a=1#z")).toBe(
      "https://corebitsystems.io/test?a=1#z"
    );
  });

  test("handles empty path", () => {
    expect(getCanonical("")).toBe("https://corebitsystems.io/");
  });

  test("handles strange input", () => {
    // @ts-expect-error invalid input type for testing canonical fallback behavior
    expect(getCanonical(null)).toBe("https://corebitsystems.io/");
    expect(getCanonical("    ")).toBe("https://corebitsystems.io/");
  });
});
