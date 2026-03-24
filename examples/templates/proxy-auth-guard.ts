// proxy/auth-guard.ts — Extracted auth guard logic for proxy
import { NextRequest, NextResponse } from 'next/server'

const protectedRoutes = ['/dashboard', '/settings', '/profile']
const publicRoutes = ['/login', '/signup']

export async function handleAuthGuard(request: NextRequest) {
  const { pathname } = request.nextUrl

  const isProtectedRoute = protectedRoutes.some(route => pathname.startsWith(route))
  const isPublicRoute = publicRoutes.includes(pathname)

  if (isProtectedRoute) {
    const session = request.cookies.get('session')?.value
    if (!session) {
      const loginUrl = new URL('/login', request.url)
      loginUrl.searchParams.set('redirect', pathname)
      return NextResponse.redirect(loginUrl)
    }
  }

  if (isPublicRoute && pathname === '/') {
    const session = request.cookies.get('session')?.value
    if (session) {
      return NextResponse.redirect(new URL('/dashboard', request.url))
    }
  }

  return null // No redirect needed
}
