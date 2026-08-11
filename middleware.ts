import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

const locales = ['it', 'en', 'fr', 'de', 'es', 'ja'];

// Di default mandiamo tutti sulla versione Italiana!
const defaultLocale = 'it'; 

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Ignoriamo immagini, favicon e file di sistema
  if (
    pathname.startsWith('/_next') || 
    pathname.includes('.')
  ) {
    return;
  }

  // Se l'utente ha già digitato una lingua (es. /en o /ja), lo lasciamo passare
  const pathnameHasLocale = locales.some(
    (locale) => pathname.startsWith(`/${locale}/`) || pathname === `/${locale}`
  );
  if (pathnameHasLocale) return;

  // Se arriva sulla root (romeweddingvenue.com), intercettiamo la lingua del suo browser
  const acceptLanguage = request.headers.get('accept-language') || '';
  let detectedLocale = defaultLocale;

  for (const locale of locales) {
    if (acceptLanguage.includes(locale)) {
      detectedLocale = locale;
      break;
    }
  }

  // Lo reindirizziamo istantaneamente!
  request.nextUrl.pathname = `/${detectedLocale}${pathname}`;
  return NextResponse.redirect(request.nextUrl);
}

export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico|.*\\.).*)',
  ],
};