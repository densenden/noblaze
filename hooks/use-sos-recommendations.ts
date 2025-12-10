/**
 * useSosRecommendations Hook
 * Fetches and filters SOS session recommendations based on mood and time
 *
 * Algorithm:
 * 1. Query sessions where is_sos = true
 * 2. Filter by duration matching time selection
 * 3. Weight by mood-tag correlation
 * 4. Return top 3 matches
 */

import { useQuery } from '@tanstack/react-query'
import { supabase, SessionTypeKey } from '@/lib/supabase'
import { SosMood, SosTime, TIME_RANGES, MOOD_TAG_MAP } from '@/contexts/sos-context'
import { useLanguage } from '@/hooks/use-language'

export interface SosSession {
  id: string
  type_id: string
  type_key: SessionTypeKey
  duration_minutes: number
  difficulty: number
  media_type: 'VIDEO' | 'AUDIO' | 'TEXT'
  media_url: string
  thumbnail_url: string | null
  is_sos: boolean
  tags: string[]
  // Translation fields
  title: string
  short_description: string
  why_it_helps: string[]
}

interface UseRecommendationsOptions {
  mood: SosMood | null
  time: SosTime | null
  enabled?: boolean
}

// Type for language query result
interface LanguageResult {
  id: string
}

/**
 * Score a session based on mood-tag correlation
 * Higher score = better match for the mood
 */
function scoreSessionByMood(session: SosSession, mood: SosMood): number {
  const relevantTags = MOOD_TAG_MAP[mood] || []

  // Count matching tags
  const matchingTags = session.tags.filter(tag =>
    relevantTags.some(rt => tag.toLowerCase().includes(rt.toLowerCase()))
  )

  // Base score from tag matches
  let score = matchingTags.length * 2

  // Bonus for certain session types based on mood
  const typeBonus: Record<SosMood, SessionTypeKey[]> = {
    stressed: ['BREATH', 'YOGA'],
    empty: ['CREATE', 'YOGA'],
    sad: ['MIND', 'YOGA'],
    irritable: ['BREATH', 'YOGA'],
    bored: ['CREATE', 'YOGA'],
    anxious: ['BREATH', 'MIND'],
  }

  if (typeBonus[mood]?.includes(session.type_key)) {
    score += 1
  }

  return score
}

/**
 * Filter sessions by time range
 */
function filterByTime(sessions: SosSession[], time: SosTime): SosSession[] {
  const range = TIME_RANGES[time]

  return sessions.filter(session => {
    if (time === 'short') {
      return session.duration_minutes <= range.max
    } else if (time === 'medium') {
      return session.duration_minutes > range.min && session.duration_minutes <= range.max
    } else {
      return session.duration_minutes > range.min
    }
  })
}

/**
 * Get top 3 recommended sessions based on mood and time
 */
function getTopRecommendations(
  sessions: SosSession[],
  mood: SosMood,
  time: SosTime
): SosSession[] {
  // Filter by time first
  const timeFiltered = filterByTime(sessions, time)

  // Score and sort by mood correlation
  const scored = timeFiltered.map(session => ({
    session,
    score: scoreSessionByMood(session, mood),
  }))

  // Sort by score descending
  scored.sort((a, b) => b.score - a.score)

  // Return top 3
  return scored.slice(0, 3).map(item => item.session)
}

/**
 * Fetch SOS sessions from Supabase with translations
 */
async function fetchSosSessions(languageCode: string): Promise<SosSession[]> {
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
      return []
    }
    languageId = (fallbackLang as LanguageResult).id
  } else {
    languageId = (languageData as LanguageResult).id
  }

  // Fetch SOS sessions with their translations and type info
  const { data: sessions, error: sessionsError } = await supabase
    .from('sessions')
    .select(`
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
        why_it_helps,
        language_id
      )
    `)
    .eq('is_sos', true)

  if (sessionsError) {
    console.error('Error fetching SOS sessions:', sessionsError)
    return []
  }

  if (!sessions) {
    return []
  }

  // Transform the data
  const transformedSessions: SosSession[] = (sessions as any[])
    .map((session) => {
      // Find the translation for the current language, fallback to first available
      const translation = session.session_translations?.find(
        (t: any) => t.language_id === languageId
      ) || session.session_translations?.[0]

      if (!translation) {
        return null
      }

      return {
        id: session.id,
        type_id: session.type_id,
        type_key: session.session_types?.key as SessionTypeKey,
        duration_minutes: session.duration_minutes,
        difficulty: session.difficulty,
        media_type: session.media_type,
        media_url: session.media_url,
        thumbnail_url: session.thumbnail_url,
        is_sos: session.is_sos,
        tags: session.tags || [],
        title: translation.title,
        short_description: translation.short_description,
        why_it_helps: translation.why_it_helps || [],
      }
    })
    .filter(Boolean) as SosSession[]

  return transformedSessions
}

/**
 * Hook to get SOS session recommendations
 */
export function useSosRecommendations({
  mood,
  time,
  enabled = true,
}: UseRecommendationsOptions) {
  const { language } = useLanguage()

  const {
    data: allSosSessions,
    isLoading,
    error,
    refetch,
  } = useQuery({
    queryKey: ['sosSessions', language],
    queryFn: () => fetchSosSessions(language),
    enabled: enabled,
    staleTime: 1000 * 60 * 10, // 10 minutes
  })

  // Compute recommendations when mood and time are selected
  const recommendations: SosSession[] =
    mood && time && allSosSessions
      ? getTopRecommendations(allSosSessions, mood, time)
      : []

  return {
    recommendations,
    allSosSessions: allSosSessions || [],
    isLoading,
    error: error as Error | null,
    refetch,
  }
}

export default useSosRecommendations
