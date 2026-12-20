import { NextResponse, NextRequest } from 'next/server'
import { locales } from 'app/[locale]/i18n/settings'
import { fallbackLng } from 'app/[locale]/i18n/locales'

export function middleware(request: NextRequest) {
  const url = request.nextUrl.clone()
  const { pathname } = url

  if (pathname.startsWith(`/${fallbackLng}/`) || pathname === `/${fallbackLng}`) {
    url.pathname = pathname.slice(fallbackLng.length + 1) || '/'
    return NextResponse.redirect(url)
  }

  if (!locales.some((locale) => pathname === `/${locale}` || pathname.startsWith(`/${locale}/`))) {
    url.pathname = `/${fallbackLng}${pathname}`
    return NextResponse.rewrite(url)
  }
}

export const config = {
  // Do not run the middleware on the following paths
  // prettier-ignore
  matcher:
  '/((?!api|static|track|data|css|scripts|.*\\..*|_next).*|sitemap.xml)',
}
