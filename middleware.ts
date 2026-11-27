import { NextRequest, NextResponse } from 'next/server'
import { TOKEN_NAME } from './constants'
import { decodeToken } from './helpers/token'
import { canAccessDashboard, isStaff } from './helpers/roles'

export default function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl
  const session = decodeToken(req.cookies.get(TOKEN_NAME)?.value)

  // Ya inició sesión: no tiene caso ver login / registro
  if (pathname === '/login' || pathname === '/registro') {
    if (session) {
      return NextResponse.redirect(new URL(isStaff(session.roles) ? '/dashboard' : '/', req.url))
    }
    return NextResponse.next()
  }

  // Todo lo demás del matcher requiere sesión
  if (!session) {
    const url = new URL('/login', req.url)
    url.searchParams.set('next', pathname)
    return NextResponse.redirect(url)
  }

  // Panel del personal: según el rol
  if (pathname.startsWith('/dashboard') && !canAccessDashboard(pathname, session.roles)) {
    return NextResponse.redirect(new URL(isStaff(session.roles) ? '/dashboard' : '/', req.url))
  }

  return NextResponse.next()
}

export const config = {
  matcher: ['/dashboard/:path*', '/mis-boletos', '/mi-cuenta', '/login', '/registro'],
}
