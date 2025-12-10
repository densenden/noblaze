/**
 * useSession Hook
 * Fetches session data and handles session completion
 * Used by the Session Player screen
 */

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { supabase, SessionTypeKey, MediaType, Database } from '@/lib/supabase'
import { useLanguage } from '@/hooks/use-language'
import { useAuth } from '@/lib/auth'

export interface SessionData {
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
  // Translation fields
  title: string
  short_description: string
  long_description: string | null
  why_it_helps: string[]
}

interface SessionCompletionData {
  session_id: string
  mood_after: number | null
  craving_after: number | null
}

// Type for language query result
interface LanguageResult {
  id: string
}

// Type for user query result
interface UserResult {
  id: string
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
    long_description: string | null
    why_it_helps: string[]
    language_id: string
  }[]
}

/**
 * Extract YouTube video ID from various URL formats
 */
export function extractYouTubeId(url: string): string | null {
  const patterns = [
    /(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([^&?\s]+)/,
    /youtube\.com\/watch\?.*v=([^&?\s]+)/,
  ]

  for (const pattern of patterns) {
    const match = url.match(pattern)
    if (match && match[1]) {
      return match[1]
    }
  }

  return null
}

/**
 * Check if a media URL is a YouTube video
 */
export function isYouTubeUrl(url: string): boolean {
  return url.includes('youtube.com') || url.includes('youtu.be')
}

/**
 * Fetch session by ID with translations
 */
async function fetchSession(
  sessionId: string,
  languageCode: string
): Promise<SessionData | null> {
  // First get the language ID
  const { data: languageData, error: languageError } = await supabase
    .from('languages')
    .select('id')
    .eq('code', languageCode)
    .single()

  let languageId: string | undefined

  if (languageError || !languageData) {
    console.error('Error fetching language:', languageError)
    // Fallback to English
    const { data: fallbackLang } = await supabase
      .from('languages')
      .select('id')
      .eq('code', 'en')
      .single()

    if (!fallbackLang) {
      return null
    }
    languageId = (fallbackLang as LanguageResult).id
  } else {
    languageId = (languageData as LanguageResult).id
  }

  // Fetch session with translations and type info
  const { data: session, error: sessionError } = await supabase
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
        long_description,
        why_it_helps,
        language_id
      )
    `
    )
    .eq('id', sessionId)
    .single()

  if (sessionError) {
    console.error('Error fetching session:', sessionError)
    return null
  }

  if (!session) {
    return null
  }

  // Cast to expected type for type-safe access
  const sessionData = session as unknown as SessionQueryResult

  // Find the translation for the current language, fallback to first available
  const translation = sessionData.session_translations?.find(
    (t) => t.language_id === languageId
  ) || sessionData.session_translations?.[0]

  if (!translation) {
    return null
  }

  return {
    id: sessionData.id,
    type_id: sessionData.type_id,
    type_key: sessionData.session_types?.key as SessionTypeKey,
    duration_minutes: sessionData.duration_minutes,
    difficulty: sessionData.difficulty,
    media_type: sessionData.media_type as MediaType,
    media_url: sessionData.media_url,
    thumbnail_url: sessionData.thumbnail_url,
    is_sos: sessionData.is_sos,
    tags: sessionData.tags || [],
    title: translation.title,
    short_description: translation.short_description,
    long_description: translation.long_description,
    why_it_helps: translation.why_it_helps || [],
  }
}

/**
 * Save session completion data to user_sessions table
 */
async function saveSessionCompletion(
  userId: string,
  data: SessionCompletionData
): Promise<void> {
  const insertData = {
    user_id: userId,
    session_id: data.session_id,
    mood_after: data.mood_after,
    craving_after: data.craving_after,
    completed_at: new Date().toISOString(),
  }

  // Use type assertion to bypass Supabase generic type inference issues
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const { error } = await (supabase.from('user_sessions') as any).insert(insertData)

  if (error) {
    console.error('Error saving session completion:', error)
    throw error
  }
}

/**
 * Hook to fetch session data
 */
export function useSession(sessionId: string | undefined) {
  const { language } = useLanguage()

  return useQuery({
    queryKey: ['session', sessionId, language],
    queryFn: () => {
      if (!sessionId) return null
      return fetchSession(sessionId, language)
    },
    enabled: !!sessionId,
    staleTime: 1000 * 60 * 5, // 5 minutes
  })
}

/**
 * Hook to save session completion
 */
export function useSessionCompletion() {
  const queryClient = useQueryClient()
  const { user } = useAuth()

  return useMutation({
    mutationFn: async (data: SessionCompletionData) => {
      if (!user?.id) {
        throw new Error('User not authenticated')
      }

      // Get the user's Supabase ID from clerk_id
      const { data: userData, error: userError } = await supabase
        .from('users')
        .select('id')
        .eq('clerk_id', user.id)
        .single()

      if (userError || !userData) {
        throw new Error('User not found in database')
      }

      const typedUserData = userData as unknown as UserResult
      await saveSessionCompletion(typedUserData.id, data)
    },
    onSuccess: () => {
      // Invalidate related queries to refresh data
      queryClient.invalidateQueries({ queryKey: ['userSessions'] })
      queryClient.invalidateQueries({ queryKey: ['homeData'] })
      queryClient.invalidateQueries({ queryKey: ['journeyStats'] })
    },
    onError: (error) => {
      console.error('Failed to save session completion:', error)
    },
  })
}

export default useSession
