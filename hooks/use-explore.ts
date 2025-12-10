/**
 * useExplore Hook
 * Fetches sessions for the Explore/Library screen with tab filtering
 * Handles favorites functionality with optimistic updates
 */

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { supabase, SessionTypeKey, MediaType, SubscriptionStatus } from '@/lib/supabase'
import { useLanguage } from '@/hooks/use-language'
import { useAuth } from '@/lib/auth'

// Tab types for explore screen
export type ExploreTab = 'quick' | 'focus' | 'relaxation' | 'mind' | 'creativity'

// Session data for explore screen
export interface ExploreSession {
  id: string
  type_id: string
  type_key: SessionTypeKey
  duration_minutes: number
  difficulty: number
  media_type: MediaType
  media_url: string
  thumbnail_url: string | null
  is_sos: boolean
  tags: string[]
  title: string
  short_description: string
  is_favorite: boolean
}

// Subscription data for locked state
export interface SubscriptionData {
  status: SubscriptionStatus
  trial_start_date: string | null
  subscription_end_date: string | null
}

// Type for language query result
interface LanguageResult {
  id: string
}

// Type for user query result
interface UserResult {
  id: string
  subscription_status: SubscriptionStatus
  trial_start_date: string | null
  subscription_end_date: string | null
}

// Type for session query result with joins
interface SessionQueryResult {
  id: string
  type_id: string
  duration_minutes: number
  difficulty: number
  media_type: string
  media_url: string
  thumbnail_url: string | null
  is_sos: boolean
  tags: string[]
  session_types: {
    key: string
  }
  session_translations: {
    title: string
    short_description: string
    language_id: string
  }[]
}

// Type for favorites query result
interface FavoriteResult {
  session_id: string
}

/**
 * Filter sessions by explore tab
 */
export function filterSessionsByTab(
  sessions: ExploreSession[],
  tab: ExploreTab
): ExploreSession[] {
  switch (tab) {
    case 'quick':
      // Sessions under 5 minutes, any type
      return sessions.filter((s) => s.duration_minutes < 5)
    case 'focus':
      // YOGA and BREATH sessions (Focus & Energy)
      return sessions.filter(
        (s) => s.type_key === 'YOGA' || s.type_key === 'BREATH'
      )
    case 'relaxation':
      // SLEEP sessions (Relaxation & Sleep)
      return sessions.filter((s) => s.type_key === 'SLEEP')
    case 'mind':
      // MIND sessions (Mind & Learning)
      return sessions.filter((s) => s.type_key === 'MIND')
    case 'creativity':
      // CREATE sessions (Creativity)
      return sessions.filter((s) => s.type_key === 'CREATE')
    default:
      return sessions
  }
}

/**
 * Check if trial has expired
 */
export function isTrialExpired(subscription: SubscriptionData): boolean {
  if (subscription.status === 'ACTIVE') return false
  if (subscription.status === 'EXPIRED') return true
  if (subscription.status === 'CANCELLED') return true

  if (subscription.status !== 'TRIAL') return true

  if (!subscription.trial_start_date) return true

  const trialStart = new Date(subscription.trial_start_date)
  const trialEnd = new Date(trialStart)
  trialEnd.setDate(trialEnd.getDate() + 7)

  return new Date() > trialEnd
}

/**
 * Fetch all sessions with translations and favorite status
 */
async function fetchExploreSessions(
  languageCode: string,
  clerkId: string | null
): Promise<{ sessions: ExploreSession[]; subscription: SubscriptionData }> {
  // Get the language ID
  const { data: languageData, error: languageError } = await supabase
    .from('languages')
    .select('id')
    .eq('code', languageCode)
    .single()

  let languageId: string | undefined

  if (languageError || !languageData) {
    // Fallback to English
    const { data: fallbackLang } = await supabase
      .from('languages')
      .select('id')
      .eq('code', 'en')
      .single()

    if (!fallbackLang) {
      return { sessions: [], subscription: { status: 'TRIAL', trial_start_date: null, subscription_end_date: null } }
    }
    languageId = (fallbackLang as LanguageResult).id
  } else {
    languageId = (languageData as LanguageResult).id
  }

  // Get user data and favorites
  let favoriteSessionIds: string[] = []
  let subscription: SubscriptionData = {
    status: 'TRIAL',
    trial_start_date: null,
    subscription_end_date: null,
  }

  if (clerkId) {
    // Get user from Supabase by clerk_id
    const { data: userData, error: userError } = await supabase
      .from('users')
      .select('id, subscription_status, trial_start_date, subscription_end_date')
      .eq('clerk_id', clerkId)
      .single()

    if (!userError && userData) {
      const typedUserData = userData as unknown as UserResult
      subscription = {
        status: typedUserData.subscription_status,
        trial_start_date: typedUserData.trial_start_date,
        subscription_end_date: typedUserData.subscription_end_date,
      }

      // Get user's favorites
      const { data: favorites } = await supabase
        .from('user_favorites')
        .select('session_id')
        .eq('user_id', typedUserData.id)

      if (favorites) {
        favoriteSessionIds = (favorites as unknown as FavoriteResult[]).map((f) => f.session_id)
      }
    }
  }

  // Fetch all sessions with translations
  const { data: sessions, error: sessionsError } = await supabase
    .from('sessions')
    .select(
      `
      id,
      type_id,
      duration_minutes,
      difficulty,
      media_type,
      media_url,
      thumbnail_url,
      is_sos,
      tags,
      session_types!inner (
        key
      ),
      session_translations!inner (
        title,
        short_description,
        language_id
      )
    `
    )
    .order('duration_minutes', { ascending: true })

  if (sessionsError) {
    console.error('Error fetching sessions:', sessionsError)
    return { sessions: [], subscription }
  }

  if (!sessions) {
    return { sessions: [], subscription }
  }

  // Transform and filter sessions
  const exploreSessions: ExploreSession[] = (sessions as unknown as SessionQueryResult[])
    .map((session) => {
      // Find translation for current language, fallback to first
      const translation = session.session_translations?.find(
        (t) => t.language_id === languageId
      ) || session.session_translations?.[0]

      if (!translation) return null

      return {
        id: session.id,
        type_id: session.type_id,
        type_key: session.session_types?.key as SessionTypeKey,
        duration_minutes: session.duration_minutes,
        difficulty: session.difficulty,
        media_type: session.media_type as MediaType,
        media_url: session.media_url,
        thumbnail_url: session.thumbnail_url,
        is_sos: session.is_sos,
        tags: session.tags || [],
        title: translation.title,
        short_description: translation.short_description,
        is_favorite: favoriteSessionIds.includes(session.id),
      }
    })
    .filter((s): s is ExploreSession => s !== null)

  return { sessions: exploreSessions, subscription }
}

/**
 * Add session to favorites
 */
async function addFavorite(
  clerkId: string,
  sessionId: string
): Promise<void> {
  // Get user ID from clerk_id
  const { data: userData, error: userError } = await supabase
    .from('users')
    .select('id')
    .eq('clerk_id', clerkId)
    .single()

  if (userError || !userData) {
    throw new Error('User not found')
  }

  const typedUserData = userData as unknown as { id: string }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const { error } = await (supabase.from('user_favorites') as any).insert({
    user_id: typedUserData.id,
    session_id: sessionId,
  })

  if (error) {
    // Ignore duplicate errors (already favorited)
    if (error.code !== '23505') {
      console.error('Error adding favorite:', error)
      throw error
    }
  }
}

/**
 * Remove session from favorites
 */
async function removeFavorite(
  clerkId: string,
  sessionId: string
): Promise<void> {
  // Get user ID from clerk_id
  const { data: userData, error: userError } = await supabase
    .from('users')
    .select('id')
    .eq('clerk_id', clerkId)
    .single()

  if (userError || !userData) {
    throw new Error('User not found')
  }

  const typedUserData = userData as unknown as { id: string }

  const { error } = await supabase
    .from('user_favorites')
    .delete()
    .eq('user_id', typedUserData.id)
    .eq('session_id', sessionId)

  if (error) {
    console.error('Error removing favorite:', error)
    throw error
  }
}

/**
 * Hook to fetch explore sessions
 */
export function useExploreSessions() {
  const { language } = useLanguage()
  const { user } = useAuth()

  return useQuery({
    queryKey: ['exploreSessions', language, user?.id],
    queryFn: () => fetchExploreSessions(language, user?.id || null),
    staleTime: 1000 * 60 * 5, // 5 minutes
  })
}

/**
 * Hook to toggle favorite status with optimistic update
 */
export function useToggleFavorite() {
  const queryClient = useQueryClient()
  const { user } = useAuth()
  const { language } = useLanguage()

  return useMutation({
    mutationFn: async ({ sessionId, isFavorite }: { sessionId: string; isFavorite: boolean }) => {
      if (!user?.id) {
        throw new Error('User not authenticated')
      }

      if (isFavorite) {
        await removeFavorite(user.id, sessionId)
      } else {
        await addFavorite(user.id, sessionId)
      }
    },
    // Optimistic update
    onMutate: async ({ sessionId, isFavorite }) => {
      // Cancel outgoing refetches
      await queryClient.cancelQueries({ queryKey: ['exploreSessions', language, user?.id] })

      // Snapshot previous value
      const previousData = queryClient.getQueryData(['exploreSessions', language, user?.id])

      // Optimistically update
      queryClient.setQueryData(
        ['exploreSessions', language, user?.id],
        (old: { sessions: ExploreSession[]; subscription: SubscriptionData } | undefined) => {
          if (!old) return old
          return {
            ...old,
            sessions: old.sessions.map((s) =>
              s.id === sessionId ? { ...s, is_favorite: !isFavorite } : s
            ),
          }
        }
      )

      return { previousData }
    },
    // Rollback on error
    onError: (err, variables, context) => {
      if (context?.previousData) {
        queryClient.setQueryData(
          ['exploreSessions', language, user?.id],
          context.previousData
        )
      }
      console.error('Failed to toggle favorite:', err)
    },
    // Refetch after mutation
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ['exploreSessions'] })
    },
  })
}

export default useExploreSessions
