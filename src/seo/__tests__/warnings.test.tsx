import { render } from "@testing-library/react";
import { SeoHead } from "../SeoHead";
import type { JSONLD } from "../jsonld/types";

// Вспомогательная функция для смены NODE_ENV без any
function setNodeEnv(env: "development" | "production") {
  jest.resetModules();

  const editableEnv: Record<string, string> = process.env as Record<string, string>;
  editableEnv.NODE_ENV = env;
}

// Дефолтный environment
beforeEach(() => {
  setNodeEnv("development");
});

afterEach(() => {
  jest.restoreAllMocks();
});

// --------------------
// ТЕСТЫ WARNINGS
// --------------------
describe("SeoHead / warnings (dev vs prod)", () => {
  const badArticle: JSONLD = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "Invalid",
    datePublished: "01/01/2024", // неправильный ISO
    image: []
  };

  const badArticle2: JSONLD = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "Invalid 2",
    datePublished: "not-a-date",
    image: []
  };

  test("dev: warns when Article has non-ISO datePublished", () => {
    setNodeEnv("development");

    const warnSpy = jest.spyOn(console, "warn").mockImplementation(() => {});

    render(<SeoHead jsonLd={[badArticle]} />);

    // ожидаем только одно предупреждение — наше
    const warningCalls = warnSpy.mock.calls.filter(c =>
      String(c[0]).includes("non-ISO")
    );

    expect(warningCalls.length).toBe(1);
    expect(warningCalls[0][0]).toContain("non-ISO");
    expect(warningCalls[0][0]).toContain("datePublished");

    warnSpy.mockRestore();
  });

  test("dev: warns even if datePublished exists but is invalid", () => {
    setNodeEnv("development");

    const warnSpy = jest.spyOn(console, "warn").mockImplementation(() => {});

    render(<SeoHead jsonLd={[badArticle2]} />);

    const warningCalls = warnSpy.mock.calls.filter(c =>
      String(c[0]).includes("non-ISO")
    );

    expect(warningCalls.length).toBe(1);
    expect(warningCalls[0][0]).toContain("non-ISO");

    warnSpy.mockRestore();
  });

  test("prod: does NOT warn on non-ISO datePublished", () => {
    setNodeEnv("production");

    const warnSpy = jest.spyOn(console, "warn").mockImplementation(() => {});

    render(<SeoHead jsonLd={[badArticle]} />);

    const warningCalls = warnSpy.mock.calls.filter(c =>
      String(c[0]).includes("non-ISO")
    );

    expect(warningCalls.length).toBe(0);

    warnSpy.mockRestore();
  });

  test("prod: does NOT warn when multiple invalid articles provided", () => {
    setNodeEnv("production");

    const warnSpy = jest.spyOn(console, "warn").mockImplementation(() => {});

    render(<SeoHead jsonLd={[badArticle, badArticle2]} />);

    const warningCalls = warnSpy.mock.calls.filter(c =>
      String(c[0]).includes("non-ISO")
    );

    expect(warningCalls.length).toBe(0);

    warnSpy.mockRestore();
  });
});
