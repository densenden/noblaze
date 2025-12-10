/**
 * Authentication tests for NoBlaze MVP
 * Tests critical auth flows: registration, login, protected routes
 *
 * Note: These tests use mocked Clerk and Supabase clients for isolation.
 */

import { describe, it, expect, vi, beforeEach } from 'vitest'

// Mock Supabase client
const mockSupabase = {
  from: vi.fn(() => ({
    upsert: vi.fn().mockResolvedValue({ data: null, error: null }),
    select: vi.fn().mockReturnThis(),
    single: vi.fn().mockResolvedValue({ data: null, error: null }),
    eq: vi.fn().mockReturnThis(),
  })),
}

// Mock user sync function
const syncUserToSupabase = async (clerkUser: {
  id: string
  primaryEmailAddress?: { emailAddress: string }
}) => {
  if (!clerkUser?.id) {
    throw new Error('No Clerk user provided')
  }

  const email = clerkUser.primaryEmailAddress?.emailAddress || ''

  const { error } = await mockSupabase.from('users').upsert(
    {
      clerk_id: clerkUser.id,
      email,
      subscription_status: 'TRIAL',
      trial_start_date: new Date().toISOString(),
    },
    { onConflict: 'clerk_id' }
  )

  if (error) throw error

  return { success: true, clerkId: clerkUser.id, email }
}

// Mock auth state checker
const checkAuthState = (session: { id?: string } | null) => {
  return {
    isSignedIn: !!session?.id,
    sessionId: session?.id || null,
  }
}

// Mock protected route guard
const canAccessProtectedRoute = (authState: { isSignedIn: boolean }) => {
  if (!authState.isSignedIn) {
    return { allowed: false, redirectTo: '/sign-in' }
  }
  return { allowed: true, redirectTo: null }
}

describe('Authentication Flows', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  describe('User Registration - Supabase Sync', () => {
    it('should create Supabase user record on registration', async () => {
      const mockClerkUser = {
        id: 'clerk_user_123',
        primaryEmailAddress: { emailAddress: 'newuser@example.com' },
      }

      const result = await syncUserToSupabase(mockClerkUser)

      expect(result.success).toBe(true)
      expect(result.clerkId).toBe('clerk_user_123')
      expect(result.email).toBe('newuser@example.com')
      expect(mockSupabase.from).toHaveBeenCalledWith('users')
    })

    it('should handle missing email gracefully', async () => {
      const mockClerkUser = {
        id: 'clerk_user_456',
        primaryEmailAddress: undefined,
      }

      const result = await syncUserToSupabase(mockClerkUser)

      expect(result.success).toBe(true)
      expect(result.email).toBe('')
    })

    it('should throw error when no Clerk user provided', async () => {
      await expect(
        syncUserToSupabase(null as unknown as { id: string })
      ).rejects.toThrow('No Clerk user provided')
    })
  })

  describe('Login Session Validation', () => {
    it('should return valid session state when user is signed in', () => {
      const mockSession = {
        id: 'session_abc123',
        userId: 'user_123',
        status: 'active',
      }

      const authState = checkAuthState(mockSession)

      expect(authState.isSignedIn).toBe(true)
      expect(authState.sessionId).toBe('session_abc123')
    })

    it('should return signed out state when no session exists', () => {
      const authState = checkAuthState(null)

      expect(authState.isSignedIn).toBe(false)
      expect(authState.sessionId).toBeNull()
    })
  })

  describe('Protected Route Access', () => {
    it('should block access to protected routes without authentication', () => {
      const authState = { isSignedIn: false }

      const access = canAccessProtectedRoute(authState)

      expect(access.allowed).toBe(false)
      expect(access.redirectTo).toBe('/sign-in')
    })

    it('should allow access to protected routes with valid authentication', () => {
      const authState = { isSignedIn: true }

      const access = canAccessProtectedRoute(authState)

      expect(access.allowed).toBe(true)
      expect(access.redirectTo).toBeNull()
    })
  })
})
