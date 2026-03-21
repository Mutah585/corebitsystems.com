// src/middleware.ts
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { locales, defaultLocale, type Locale } from "@/lib/i18n";

const PUBLIC_FILE = /\.[a-z0-9]+$/i;
const LOCALE_COOKIE = "NEXT_LOCALE";

function isLocale(value: string): value is Locale {
  return locales.includes(value as Locale);
}

function normalizePathname(pathname: string): string {
  if (!pathname) return "/";
  const collapsed = pathname.replace(/\/{2,}/g, "/");
  if (collapsed === "") return "/";
  return collapsed.startsWith("/") ? collapsed : `/${collapsed}`;
}

function hasLocalePrefix(pathname: string): boolean {
  return locales.some(
    (locale) => pathname === `/${locale}` || pathname.startsWith(`/${locale}/`)
  );
}

function extractLocaleFromPath(pathname: string): Locale | null {
  const segment = pathname.split("/").filter(Boolean)[0];
  return segment && isLocale(segment) ? segment : null;
}

function detectLocaleFromAcceptLanguage(
  header: string | null
): Locale | undefined {
  if (!header || header.length > 256) return undefined;

  const parsed = header
    .split(",")
    .map((part) => part.split(";")[0]?.trim().toLowerCase())
    .filter(Boolean);

  // 1) exact-ish base match: bg-BG -> bg
  for (const lang of parsed) {
    const base = lang.split("-")[0];
    if (base && isLocale(base)) return base;
  }

  return undefined;
}

function setLocaleCookie(response: NextResponse, locale: Locale) {
  response.cookies.set(LOCALE_COOKIE, locale, {
    path: "/",
    maxAge: 60 * 60 * 24 * 365,
    sameSite: "lax",
    httpOnly: false,
    secure: process.env.NODE_ENV === "production",
  });
}

function setCommonDebugHeaders(response: NextResponse, pathname: string) {
  response.headers.set("x-pathname", pathname);
}

function setVaryForSmartRoot(response: NextResponse) {
  // Root redirect depends on cookie + Accept-Language.
  response.headers.set("Vary", "Accept-Language, Cookie");
  // Do not let shared caches freeze one locale for everyone.
  response.headers.set("Cache-Control", "private, no-store");
}

export function middleware(request: NextRequest) {
  const rawPathname = request.nextUrl.pathname;
  const pathname = normalizePathname(rawPathname);

  /* -----------------------------------------
     SKIP INTERNAL / STATIC / API
  ----------------------------------------- */
  if (
    pathname.startsWith("/_next") ||
    pathname.startsWith("/api") ||
    pathname.startsWith("/static") ||
    pathname.startsWith("/assets") ||
    PUBLIC_FILE.test(pathname)
  ) {
    const res = NextResponse.next();
    setCommonDebugHeaders(res, pathname);
    return res;
  }

  /* -----------------------------------------
     IF URL ALREADY HAS LOCALE:
     - pass through
     - persist locale choice in cookie
  ----------------------------------------- */
  if (hasLocalePrefix(pathname)) {
    const res = NextResponse.next();
    setCommonDebugHeaders(res, pathname);

    const localeInPath = extractLocaleFromPath(pathname);
    if (localeInPath) {
      const currentCookie = request.cookies.get(LOCALE_COOKIE)?.value;
      if (currentCookie !== localeInPath) {
        setLocaleCookie(res, localeInPath);
      }
    }

    return res;
  }

  /* -----------------------------------------
     SMART ROOT REDIRECT ONLY
     `/` may vary by cookie / Accept-Language
  ----------------------------------------- */
  if (pathname === "/") {
    const rawCookieLocale = request.cookies.get(LOCALE_COOKIE)?.value;
    const cookieLocale =
      rawCookieLocale && isLocale(rawCookieLocale)
        ? rawCookieLocale
        : undefined;

    const detectedLocale = detectLocaleFromAcceptLanguage(
      request.headers.get("accept-language")
    );

    const locale: Locale = cookieLocale || detectedLocale || defaultLocale;

    const url = request.nextUrl.clone();
    url.pathname = `/${locale}`;

    // Temporary for the smart root decision.
    const response = NextResponse.redirect(url, 307);
    setCommonDebugHeaders(response, `/${locale}`);
    setLocaleCookie(response, locale);
    setVaryForSmartRoot(response);

    return response;
  }

  /* -----------------------------------------
     STRICT SEO REDIRECT FOR ALL OTHER
     NON-LOCALIZED PATHS
     /about -> /en/about
  ----------------------------------------- */
  const url = request.nextUrl.clone();
  url.pathname = `/${defaultLocale}${pathname}`;

  const response = NextResponse.redirect(url, 308);
  setCommonDebugHeaders(response, `/${defaultLocale}${pathname}`);

  return response;
}

export const config = {
  matcher: [
    "/((?!_next/|api/|favicon.ico|sitemap.xml|robots.txt|static/|assets/).*)",
  ],
};