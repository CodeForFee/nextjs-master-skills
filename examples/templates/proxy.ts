// proxy.ts — Global request/response middleware
import { type NextRequest, NextResponse } from 'next/server'

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl

  // Add your logic here:
  // - Auth guards
  // - Locale detection
  // - Security headers
  // - CSP nonce generation

  return NextResponse.next()
}

export const config = {
  matcher: [
    // Run on all paths except static files and API routes
    '/((?!api|_next/static|_next/image|favicon.ico).*)',
  ],
}
