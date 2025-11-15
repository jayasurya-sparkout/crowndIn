// middleware.ts
import createMiddleware from 'next-intl/middleware';
import {NextRequest} from 'next/server';

const locales = ['en', 'es', 'de', 'ta', 'kn'];
const defaultLocale = 'en';

export default createMiddleware({
  locales,
  defaultLocale,
  localePrefix: 'always',

  // Custom locale detection + fallback
  localeDetection: false, // We'll handle it manually
});

export function middleware(request: NextRequest) {
  const {pathname} = request.nextUrl;

  // Extract locale from pathname: /es/about → 'es'
  const pathnameLocale = locales.find((locale) =>
    pathname.startsWith(`/${locale}/`) || pathname === `/${locale}`
  );

  // If no valid locale in path, redirect to default with locale prefix
  if (!pathnameLocale && !pathname.startsWith('/_next') && !pathname.startsWith('/api')) {
    const url = request.nextUrl.clone();
    url.pathname = `/${defaultLocale}${pathname}`;
    return Response.redirect(url);
  }

  // Let next-intl middleware handle the rest
  return createMiddleware({
    locales,
    defaultLocale,
    localePrefix: 'always',
  })(request);
}

export const config = {
  matcher: ['/((?!_next|api|favicon.ico).*)'],
};