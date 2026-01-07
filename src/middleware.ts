// src/middleware.ts
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { locales, defaultLocale } from "@/lib/i18n";
import type { Locale } from "@/lib/i18n";

const PUBLIC_FILE = /\.[a-z0-9]+$/i;

function isLocale(value: string): value is Locale {
  return locales.includes(value as Locale);
}

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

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
    res.headers.set("x-pathname", pathname);
    return res;
  }

  /* -----------------------------------------
     HAS LOCALE IN PATH?
  ----------------------------------------- */
  const pathnameHasLocale = locales.some(
    (locale) => pathname === `/${locale}` || pathname.startsWith(`/${locale}/`)
  );

  if (pathnameHasLocale) {
    const res = NextResponse.next();
    res.headers.set("x-pathname", pathname);
    return res;
  }

  /* -----------------------------------------
     1. COOKIE (VALIDATED)
  ----------------------------------------- */
  const rawCookieLocale = request.cookies.get("NEXT_LOCALE")?.value;
  const cookieLocale: Locale | undefined =
    rawCookieLocale && isLocale(rawCookieLocale)
      ? rawCookieLocale
      : undefined;

  /* -----------------------------------------
     2. ACCEPT-LANGUAGE HEADER (SAFE PARSE)
  ----------------------------------------- */
  const acceptLanguage = request.headers.get("accept-language");
  let detectedLocale: Locale | undefined;

  if (acceptLanguage && acceptLanguage.length < 256) {
    detectedLocale = acceptLanguage
      .split(",")
      .map((lang) => lang.split(";")[0].trim().split("-")[0].toLowerCase())
      .find(isLocale);
  }

  const locale: Locale = cookieLocale || detectedLocale || defaultLocale;

  /* -----------------------------------------
     REDIRECT (TEMPORARY, NO CACHE POISONING)
  ----------------------------------------- */
  const url = new URL(`/${locale}${pathname}`, request.url);
  url.search = request.nextUrl.search;

  const response = NextResponse.redirect(url, 307);

  /* 🔑 IMPORTANT: propagate future pathname */
  response.headers.set("x-pathname", `/${locale}${pathname}`);

  /* -----------------------------------------
     SET COOKIE (PREFERENCE COOKIE)
  ----------------------------------------- */
  response.cookies.set("NEXT_LOCALE", locale, {
    path: "/",
    maxAge: 60 * 60 * 24 * 365,
    sameSite: "lax",
    httpOnly: false,
    secure: process.env.NODE_ENV === "production",
  });

  return response;
}

export const config = {
  matcher: [
    "/((?!_next/|api/|favicon.ico|sitemap.xml|robots.txt|static/|assets/).*)",
  ],
};
