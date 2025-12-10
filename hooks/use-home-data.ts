/**
 * useHomeData Hook
 * Fetches and manages home screen data using TanStack Query
 *
 * Features:
 * - Fetch user profile data
 * - Calculate trial days remaining
 * - Fetch today's session count
 * - Fetch current mood score (if logged today)
 */

import { useQuery } from '@tanstack/react-query'
import { supabase } from '@/lib/supabase'
import { useAuth } from '@/lib/auth'

interface UserProfile {
  id: string
  email: string
  trial_start_date: string | null
  subscription_status: 'TRIAL' | 'ACTIVE' | 'CANCELLED' | 'EXPIRED'
  subscription_end_date: string | null
}

interface UserSession {
  id: string
  mood_after: number | null
}

interface TodayStats {
  sessionsCount: number
  latestMood: number | null
}

interface HomeData {
  userProfile: UserProfile | null
  trialDaysRemaining: number
  todayStats: TodayStats
  isSubscribed: boolean
  isTrialExpired: boolean
}

/**
 * Calculate the number of days remaining in the trial period
 * @param trialStartDate - ISO date string of when trial started
 * @param trialDays - Number of trial days (default 7)
 * @returns Number of days remaining, minimum 0
 */
export function calculateTrialDaysRemaining(
  trialStartDate: string | null,
  trialDays: number = 7
): number {
  if (!trialStartDate) return 0

  const startDate = new Date(trialStartDate)
  const now = new Date()
  const trialEndDate = new Date(startDate)
  trialEndDate.setDate(trialEndDate.getDate() + trialDays)

  const daysRemaining = Math.ceil(
    (trialEndDate.getTime() - now.getTime()) / (1000 * 60 * 60 * 24)
  )

  return Math.max(0, daysRemaining)
}

/**
 * Fetch user profile from Supabase
 */
async function fetchUserProfile(clerkId: string): Promise<UserProfile | null> {
  const { data, error } = await supabase
    .from('users')
    .select('id, email, trial_start_date, subscription_status, subscription_end_date')
    .eq('clerk_id', clerkId)
    .single()

  if (error) {
    console.error('Error fetching user profile:', error)
    return null
  }

  return data as UserProfile
}

/**
 * Fetch today's session statistics
 */
async function fetchTodayStats(userId: string): Promise<TodayStats> {
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  const todayISO = today.toISOString()

  // Fetch sessions completed today
  const { data: sessionsData, error: sessionsError } = await supabase
    .from('user_sessions')
    .select('id, mood_after')
    .eq('user_id', userId)
    .gte('completed_at', todayISO)

  if (sessionsError) {
    console.error('Error fetching today sessions:', sessionsError)
    return { sessionsCount: 0, latestMood: null }
  }

  // Type assertion for the sessions data
  const sessions = sessionsData as UserSession[] | null
  const sessionsCount = sessions?.length || 0

  // Get the latest mood score from today's sessions
  const latestMood = sessions && sessions.length > 0
    ? sessions[sessions.length - 1].mood_after
    : null

  return {
    sessionsCount,
    latestMood,
  }
}

/**
 * Custom hook for home screen data
 * Uses TanStack Query for caching and refetching
 */
export function useHomeData(): {
  data: HomeData | null
  isLoading: boolean
  error: Error | null
  refetch: () => void
} {
  const { user, isSignedIn } = useAuth()

  const {
    data,
    isLoading,
    error,
    refetch,
  } = useQuery({
    queryKey: ['homeData', user?.clerkId],
    queryFn: async (): Promise<HomeData> => {
      if (!user?.clerkId) {
        return {
          userProfile: null,
          trialDaysRemaining: 0,
          todayStats: { sessionsCount: 0, latestMood: null },
          isSubscribed: false,
          isTrialExpired: true,
        }
      }

      // Fetch user profile
      const userProfile = await fetchUserProfile(user.clerkId)

      if (!userProfile) {
        return {
          userProfile: null,
          trialDaysRemaining: 0,
          todayStats: { sessionsCount: 0, latestMood: null },
          isSubscribed: false,
          isTrialExpired: true,
        }
      }

      // Calculate trial status
      const trialDaysRemaining = calculateTrialDaysRemaining(
        userProfile.trial_start_date
      )
      const isSubscribed = userProfile.subscription_status === 'ACTIVE'
      const isTrialExpired =
        trialDaysRemaining <= 0 && userProfile.subscription_status === 'TRIAL'

      // Fetch today's stats
      const todayStats = await fetchTodayStats(userProfile.id)

      return {
        userProfile,
        trialDaysRemaining,
        todayStats,
        isSubscribed,
        isTrialExpired,
      }
    },
    enabled: isSignedIn && !!user?.clerkId,
    staleTime: 1000 * 60 * 2, // 2 minutes
    refetchOnWindowFocus: true,
  })

  return {
    data: data ?? null,
    isLoading,
    error: error as Error | null,
    refetch,
  }
}

export default useHomeData
