import { SEO_BASE, SEO_LANGUAGES, getCanonical, getAlternateLinks } from "../config";

describe("SEO CONFIG — domain + canonical + languages", () => {
  test("SEO_BASE.domain matches expected", () => {
    expect(SEO_BASE.domain).toBe("https://corebitsystems.io");
  });

  test("languages list matches snapshot", () => {
    expect(SEO_LANGUAGES).toMatchInlineSnapshot(`
[
  {
    "code": "en",
    "hrefLang": "en-US",
    "isDefault": true,
  },
  {
    "code": "ru",
    "hrefLang": "ru-RU",
  },
  {
    "code": "bg",
    "hrefLang": "bg-BG",
  },
]
`);
  });

  // -------------------------------------
  // C A N O N I C A L
  // -------------------------------------
  describe("getCanonical()", () => {
    test("returns full domain + path", () => {
      const c = getCanonical("/about");
      expect(c).toBe("https://corebitsystems.io/about");
    });

    test("normalizes missing leading slash", () => {
      const c = getCanonical("contact");
      expect(c).toBe("https://corebitsystems.io/contact");
    });

    test("preserves query strings and hashes", () => {
      const c = getCanonical("/search?q=test#top");
      expect(c).toBe("https://corebitsystems.io/search?q=test#top");
    });

    test("empty input returns base domain", () => {
      const c = getCanonical("");
      expect(c).toBe("https://corebitsystems.io/");
    });

    test("external full URLs collapse to base domain", () => {
      const c = getCanonical("https://google.com/about");
      expect(c).toBe("https://corebitsystems.io/about");
    });

    test("snapshot full canonical behavior", () => {
      expect({
        canonical1: getCanonical(""),
        canonical2: getCanonical("/services"),
        canonical3: getCanonical("/ru/about"),
        canonical4: getCanonical("/bg"),
      }).toMatchInlineSnapshot(`
{
  "canonical1": "https://corebitsystems.io/",
  "canonical2": "https://corebitsystems.io/services",
  "canonical3": "https://corebitsystems.io/ru/about",
  "canonical4": "https://corebitsystems.io/bg",
}
`);
    });
  });

  // -------------------------------------
  // A L T E R N A T E   L I N K S
  // -------------------------------------
  describe("getAlternateLinks()", () => {
    test("x-default always points to default language URL", () => {
      const links = getAlternateLinks("/about");
      const xDefault = links.find((l) => l.hrefLang === "x-default");
      expect(xDefault?.href).toBe("https://corebitsystems.io/about");
    });

    test("snapshot structure for /about", () => {
      expect(getAlternateLinks("/about")).toMatchInlineSnapshot(`
[
  {
    "href": "https://corebitsystems.io/en/about",
    "hrefLang": "en-US",
    "rel": "alternate",
  },
  {
    "href": "https://corebitsystems.io/ru/about",
    "hrefLang": "ru-RU",
    "rel": "alternate",
  },
  {
    "href": "https://corebitsystems.io/bg/about",
    "hrefLang": "bg-BG",
    "rel": "alternate",
  },
  {
    "href": "https://corebitsystems.io/about",
    "hrefLang": "x-default",
    "rel": "alternate",
  },
]
`);
    });
  });
});
