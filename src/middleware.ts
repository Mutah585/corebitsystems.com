// src/middleware.ts
import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { locales, defaultLocale } from '@/lib/i18n';

const PUBLIC_FILE = /\.(.*)$/;

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Пропускаем файлы, API, _next
  if (
    pathname.startsWith('/_next') ||
    pathname.startsWith('/api') ||
    PUBLIC_FILE.test(pathname)
  ) {
    return NextResponse.next();
  }

  const pathnameHasLocale = locales.some(
    (locale) => pathname.startsWith(`/${locale}/`) || pathname === `/${locale}`
  );

  // Если язык уже в URL — пропускаем
  if (pathnameHasLocale) return NextResponse.next();

  // 1. Куки
  const cookieLocale = request.cookies.get('NEXT_LOCALE')?.value as Locale | undefined;

  // 2. Заголовок Accept-Language
  const acceptLanguage = request.headers.get('accept-language');
  let detectedLocale: Locale | undefined;

  if (acceptLanguage) {
    const preferred = acceptLanguage
      .split(',')
      .map((lang) => lang.split(';')[0].trim().split('-')[0].toLowerCase())
      .find((lang) => locales.includes(lang as Locale));
    detectedLocale = preferred as Locale | undefined;
  }

  // 3. Приоритет: cookie → заголовок → default
  const locale = cookieLocale || detectedLocale || defaultLocale;

  // Редирект: / → /bg
  const url = new URL(`/${locale}${pathname}`, request.url);
  url.search = request.nextUrl.search;

  const response = NextResponse.redirect(url);
  response.cookies.set('NEXT_LOCALE', locale, {
    path: '/',
    maxAge: 31536000, // 1 год
    sameSite: 'lax',
  });

  return response;
}

export const config = {
  matcher: [
    '/((?!_next|api|favicon.ico|sitemap.xml|robots.txt).*)',
  ],
};