/**
 * Middleware for NoBlaze Admin Panel
 * Protects /admin/* routes with Clerk authentication
 * Requires admin role in organization for access
 */

import { clerkMiddleware, createRouteMatcher } from '@clerk/nextjs/server'
import { NextResponse } from 'next/server'

// Routes that require authentication
const isProtectedRoute = createRouteMatcher(['/admin(.*)'])

// Routes that are public
const isPublicRoute = createRouteMatcher(['/', '/impressum(.*)', '/privacy(.*)', '/terms(.*)'])

export default clerkMiddleware(async (auth, req) => {
  // Check if the route requires protection
  if (isProtectedRoute(req)) {
    const { userId, orgRole, redirectToSignIn } = await auth()

    // Redirect to sign in if not authenticated
    if (!userId) {
      return redirectToSignIn({ returnBackUrl: req.url })
    }

    // Check for admin role - allow 'admin' or 'org:admin' roles
    const isAdmin = orgRole === 'admin' || orgRole === 'org:admin'

    // For development/MVP, also allow if user is signed in
    // In production, enforce strict role checking
    const isDev = process.env.NODE_ENV === 'development'

    if (!isAdmin && !isDev) {
      // Redirect non-admins to home page
      return NextResponse.redirect(new URL('/', req.url))
    }
  }

  return NextResponse.next()
})

export const config = {
  matcher: [
    // Skip Next.js internals and all static files
    '/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)',
    // Always run for API routes
    '/(api|trpc)(.*)',
  ],
}
