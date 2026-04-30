import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

// Add your broken URLs and their redirect targets here
const redirects: Record<string, string> = {
  // Example: '/old-page': '/',
  // Example: '/blog/old-post': '/blog/new-post',
  // Add more redirects as needed
}

export function middleware(request: NextRequest) {
  const pathname = request.nextUrl.pathname

  // Check if the current path needs a redirect
  if (redirects[pathname]) {
    return NextResponse.redirect(new URL(redirects[pathname], request.url), 301)
  }

  return NextResponse.next()
}

// Configure which routes to run middleware on
export const config = {
  matcher: [
    /*
     * Match all request paths except:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - public files (public folder)
     */
    '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)',
  ],
}
