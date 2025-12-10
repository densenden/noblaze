/**
 * AuthContext - Wrapper around Clerk authentication
 * Provides unified auth state management across the app
 */

import { createContext, useContext, useEffect, useCallback, type ReactNode } from 'react'
import { useAuth as useClerkAuth, useUser as useClerkUser } from '@clerk/clerk-expo'
import { supabase, type Database } from '../supabase'

type AuthUser = {
  id: string
  clerkId: string
  email: string
  firstName?: string
  lastName?: string
  imageUrl?: string
}

type AuthState = {
  isLoaded: boolean
  isSignedIn: boolean
  user: AuthUser | null
  sessionId: string | null
}

type AuthContextValue = AuthState & {
  signOut: () => Promise<void>
  syncUserToSupabase: () => Promise<void>
}

const AuthContext = createContext<AuthContextValue | null>(null)

type AuthProviderProps = {
  children: ReactNode
}

type UserInsert = Database['public']['Tables']['users']['Insert']

/**
 * AuthProvider - Wraps Clerk auth and provides app-specific auth state
 * Must be used within ClerkProvider
 */
export function AuthProvider({ children }: AuthProviderProps) {
  const { isLoaded, isSignedIn, sessionId, signOut: clerkSignOut } = useClerkAuth()
  const { user: clerkUser } = useClerkUser()

  // Convert Clerk user to app-specific user shape
  const user: AuthUser | null = clerkUser
    ? {
        id: clerkUser.id,
        clerkId: clerkUser.id,
        email: clerkUser.primaryEmailAddress?.emailAddress || '',
        firstName: clerkUser.firstName || undefined,
        lastName: clerkUser.lastName || undefined,
        imageUrl: clerkUser.imageUrl || undefined,
      }
    : null

  /**
   * Sync Clerk user data to Supabase users table
   * Creates or updates user record with clerk_id as reference
   */
  const syncUserToSupabase = useCallback(async () => {
    if (!clerkUser) {
      console.warn('No Clerk user to sync')
      return
    }

    const email = clerkUser.primaryEmailAddress?.emailAddress || ''

    try {
      const userData: UserInsert = {
        clerk_id: clerkUser.id,
        email,
        subscription_status: 'TRIAL',
        trial_start_date: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      }

      const { error } = await supabase.from('users').upsert(userData, {
        onConflict: 'clerk_id',
        ignoreDuplicates: false,
      })

      if (error) {
        console.error('Failed to sync user to Supabase:', error)
        throw error
      }

      console.log('User synced to Supabase successfully')
    } catch (err) {
      console.error('Error syncing user:', err)
      throw err
    }
  }, [clerkUser])

  // Auto-sync user to Supabase on sign in
  useEffect(() => {
    if (isSignedIn && clerkUser) {
      syncUserToSupabase().catch((err) => {
        console.error('Auto-sync failed:', err)
      })
    }
  }, [isSignedIn, clerkUser, syncUserToSupabase])

  /**
   * Sign out from Clerk
   */
  const signOut = useCallback(async () => {
    try {
      await clerkSignOut()
    } catch (err) {
      console.error('Sign out failed:', err)
      throw err
    }
  }, [clerkSignOut])

  const value: AuthContextValue = {
    isLoaded,
    isSignedIn: isSignedIn || false,
    user,
    sessionId: sessionId || null,
    signOut,
    syncUserToSupabase,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

/**
 * useAuth hook - Access auth state and methods
 * Must be used within AuthProvider
 */
export function useAuth(): AuthContextValue {
  const context = useContext(AuthContext)

  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }

  return context
}

export default AuthContext
