import { SEO_BASE, SEO_LANGUAGES, getCanonical, getAlternateLinks } from "../config";

describe("SEO CONFIG — domain + canonical + languages", () => {
  test("SEO_BASE.domain matches expected", () => {
    expect(SEO_BASE.domain).toBe("https://corebitsystems.com");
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
      expect(c).toBe("https://corebitsystems.com/about");
    });

    test("normalizes missing leading slash", () => {
      const c = getCanonical("contact");
      expect(c).toBe("https://corebitsystems.com/contact");
    });

    test("preserves query strings and hashes", () => {
      const c = getCanonical("/search?q=test#top");
      expect(c).toBe("https://corebitsystems.com/search?q=test#top");
    });

    test("empty input returns base domain", () => {
      const c = getCanonical("");
      expect(c).toBe("https://corebitsystems.com/");
    });

    test("external full URLs collapse to base domain", () => {
      const c = getCanonical("https://google.com/about");
      expect(c).toBe("https://corebitsystems.com/about");
    });

    test("snapshot full canonical behavior", () => {
      expect({
        canonical1: getCanonical(""),
        canonical2: getCanonical("/services"),
        canonical3: getCanonical("/ru/about"),
        canonical4: getCanonical("/bg"),
      }).toMatchInlineSnapshot(`
{
  "canonical1": "https://corebitsystems.com/",
  "canonical2": "https://corebitsystems.com/services",
  "canonical3": "https://corebitsystems.com/ru/about",
  "canonical4": "https://corebitsystems.com/bg",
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
      expect(xDefault?.href).toBe("https://corebitsystems.com/about");
    });

    test("snapshot structure for /about", () => {
      expect(getAlternateLinks("/about")).toMatchInlineSnapshot(`
[
  {
    "href": "https://corebitsystems.com/en/about",
    "hrefLang": "en-US",
    "rel": "alternate",
  },
  {
    "href": "https://corebitsystems.com/ru/about",
    "hrefLang": "ru-RU",
    "rel": "alternate",
  },
  {
    "href": "https://corebitsystems.com/bg/about",
    "hrefLang": "bg-BG",
    "rel": "alternate",
  },
  {
    "href": "https://corebitsystems.com/about",
    "hrefLang": "x-default",
    "rel": "alternate",
  },
]
`);
    });
  });
});
