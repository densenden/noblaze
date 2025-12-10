/**
 * useJourneyData Hook
 * Fetches and manages journey screen data using TanStack Query
 *
 * Features:
 * - Fetch weekly session data
 * - Calculate sessions per day for visualization
 * - Calculate stats (total sessions, most used category, streak)
 * - Fetch and save weekly reflection
 * - Calculate mood/craving trends
 */

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { supabase, SessionTypeKey } from '@/lib/supabase'
import { useAuth } from '@/lib/auth'

// Types
export interface UserSession {
  id: string
  user_id: string
  session_id: string
  mood_before: number | null
  mood_after: number | null
  craving_before: number | null
  craving_after: number | null
  completed_at: string
  session?: {
    type_id: string
    type?: {
      key: SessionTypeKey
      name: string
    }
  }
}

export interface DailySessionCount {
  day: string
  dayShort: string
  count: number
  date: Date
  isToday: boolean
}

export interface JourneyStats {
  totalSessions: number
  mostUsedCategory: { key: SessionTypeKey; name: string } | null
  currentStreak: number
  avgMood: number | null
  avgCraving: number | null
}

export interface MoodDataPoint {
  date: Date
  mood: number | null
  craving: number | null
}

export interface Reflection {
  id: string
  user_id: string
  week_start: string
  reflection_text: string
}

export interface JourneyData {
  weeklyOverview: DailySessionCount[]
  stats: JourneyStats
  moodTrend: MoodDataPoint[]
  cravingTrend: MoodDataPoint[]
  reflection: Reflection | null
  weekStart: Date
}

/**
 * Get the start of the current week (Monday)
 */
export function getWeekStart(date: Date = new Date()): Date {
  const d = new Date(date)
  const day = d.getDay()
  const diff = d.getDate() - day + (day === 0 ? -6 : 1) // Adjust when day is Sunday
  d.setDate(diff)
  d.setHours(0, 0, 0, 0)
  return d
}

/**
 * Calculate sessions per day for the weekly overview
 */
function calculateSessionsPerDay(
  sessions: UserSession[],
  weekStart: Date
): DailySessionCount[] {
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
  const daysShort = ['M', 'T', 'W', 'T', 'F', 'S', 'S']
  const today = new Date()
  today.setHours(0, 0, 0, 0)

  const result: DailySessionCount[] = []

  for (let i = 0; i < 7; i++) {
    const dayDate = new Date(weekStart)
    dayDate.setDate(weekStart.getDate() + i)
    const dayStart = new Date(dayDate)
    dayStart.setHours(0, 0, 0, 0)
    const dayEnd = new Date(dayDate)
    dayEnd.setHours(23, 59, 59, 999)

    const sessionsOnDay = sessions.filter((s) => {
      const completedAt = new Date(s.completed_at)
      return completedAt >= dayStart && completedAt <= dayEnd
    })

    result.push({
      day: days[i],
      dayShort: daysShort[i],
      count: sessionsOnDay.length,
      date: dayDate,
      isToday: dayDate.toDateString() === today.toDateString(),
    })
  }

  return result
}

/**
 * Find the most used session category
 */
function findMostUsedCategory(
  sessions: UserSession[]
): { key: SessionTypeKey; name: string } | null {
  if (sessions.length === 0) return null

  const categoryCounts = new Map<string, { count: number; name: string }>()

  sessions.forEach((session) => {
    if (session.session?.type) {
      const key = session.session.type.key
      const current = categoryCounts.get(key)
      if (current) {
        categoryCounts.set(key, { count: current.count + 1, name: session.session.type.name })
      } else {
        categoryCounts.set(key, { count: 1, name: session.session.type.name })
      }
    }
  })

  let maxCount = 0
  let mostUsed: { key: SessionTypeKey; name: string } | null = null

  categoryCounts.forEach((value, key) => {
    if (value.count > maxCount) {
      maxCount = value.count
      mostUsed = { key: key as SessionTypeKey, name: value.name }
    }
  })

  return mostUsed
}

/**
 * Calculate current streak (consecutive days with sessions)
 */
function calculateStreak(sessions: UserSession[]): number {
  if (sessions.length === 0) return 0

  // Sort sessions by date descending
  const sortedSessions = [...sessions].sort(
    (a, b) => new Date(b.completed_at).getTime() - new Date(a.completed_at).getTime()
  )

  // Get unique dates
  const uniqueDates = new Set<string>()
  sortedSessions.forEach((s) => {
    const date = new Date(s.completed_at)
    uniqueDates.add(date.toDateString())
  })

  const dateStrings = Array.from(uniqueDates).sort(
    (a, b) => new Date(b).getTime() - new Date(a).getTime()
  )

  // Calculate streak starting from today or yesterday
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  const yesterday = new Date(today)
  yesterday.setDate(yesterday.getDate() - 1)

  let streak = 0
  let checkDate = new Date(today)

  const todayStr = today.toDateString()
  const yesterdayStr = yesterday.toDateString()

  if (dateStrings.includes(todayStr)) {
    // Start from today
    streak = 1
    checkDate = new Date(today)
    checkDate.setDate(checkDate.getDate() - 1)
  } else if (dateStrings.includes(yesterdayStr)) {
    // Start from yesterday
    streak = 1
    checkDate = new Date(yesterday)
    checkDate.setDate(checkDate.getDate() - 1)
  } else {
    return 0
  }

  // Count consecutive days backwards
  while (dateStrings.includes(checkDate.toDateString())) {
    streak++
    checkDate.setDate(checkDate.getDate() - 1)
  }

  return streak
}

/**
 * Calculate mood and craving averages
 */
function calculateAverages(sessions: UserSession[]): {
  avgMood: number | null
  avgCraving: number | null
} {
  const moodValues = sessions
    .map((s) => s.mood_after)
    .filter((m): m is number => m !== null)
  const cravingValues = sessions
    .map((s) => s.craving_after)
    .filter((c): c is number => c !== null)

  const avgMood =
    moodValues.length > 0
      ? Math.round((moodValues.reduce((a, b) => a + b, 0) / moodValues.length) * 10) / 10
      : null

  const avgCraving =
    cravingValues.length > 0
      ? Math.round((cravingValues.reduce((a, b) => a + b, 0) / cravingValues.length) * 10) / 10
      : null

  return { avgMood, avgCraving }
}

/**
 * Build mood/craving trend data for the last 14 days
 */
function buildTrendData(sessions: UserSession[]): MoodDataPoint[] {
  const today = new Date()
  today.setHours(0, 0, 0, 0)

  const trendData: MoodDataPoint[] = []

  // Go back 14 days
  for (let i = 13; i >= 0; i--) {
    const dayDate = new Date(today)
    dayDate.setDate(today.getDate() - i)
    const dayStart = new Date(dayDate)
    dayStart.setHours(0, 0, 0, 0)
    const dayEnd = new Date(dayDate)
    dayEnd.setHours(23, 59, 59, 999)

    const daySessions = sessions.filter((s) => {
      const completedAt = new Date(s.completed_at)
      return completedAt >= dayStart && completedAt <= dayEnd
    })

    // Average mood and craving for the day
    const { avgMood, avgCraving } = calculateAverages(daySessions)

    trendData.push({
      date: dayDate,
      mood: avgMood,
      craving: avgCraving,
    })
  }

  return trendData
}

/**
 * Fetch user's sessions for a date range
 */
async function fetchUserSessions(
  userId: string,
  startDate: Date,
  endDate: Date
): Promise<UserSession[]> {
  const { data, error } = await supabase
    .from('user_sessions')
    .select(`
      id,
      user_id,
      session_id,
      mood_before,
      mood_after,
      craving_before,
      craving_after,
      completed_at
    `)
    .eq('user_id', userId)
    .gte('completed_at', startDate.toISOString())
    .lte('completed_at', endDate.toISOString())
    .order('completed_at', { ascending: false })

  if (error) {
    console.error('Error fetching user sessions:', error)
    return []
  }

  return (data as UserSession[]) || []
}

/**
 * Fetch session types for category information
 */
async function fetchSessionWithTypes(sessionIds: string[]): Promise<Map<string, { type_id: string; type: { key: SessionTypeKey; name: string } }>> {
  if (sessionIds.length === 0) return new Map()

  const { data, error } = await supabase
    .from('sessions')
    .select(`
      id,
      type_id,
      type:session_types(key, name)
    `)
    .in('id', sessionIds)

  if (error) {
    console.error('Error fetching session types:', error)
    return new Map()
  }

  const result = new Map<string, { type_id: string; type: { key: SessionTypeKey; name: string } }>()

  data?.forEach((session: any) => {
    if (session.type) {
      result.set(session.id, {
        type_id: session.type_id,
        type: {
          key: session.type.key,
          name: session.type.name,
        },
      })
    }
  })

  return result
}

/**
 * Fetch current week's reflection
 */
async function fetchReflection(userId: string, weekStart: Date): Promise<Reflection | null> {
  const weekStartStr = weekStart.toISOString().split('T')[0]

  const { data, error } = await supabase
    .from('user_reflections')
    .select('*')
    .eq('user_id', userId)
    .eq('week_start', weekStartStr)
    .single()

  if (error && error.code !== 'PGRST116') {
    // PGRST116 is "no rows returned"
    console.error('Error fetching reflection:', error)
    return null
  }

  return data as Reflection | null
}

/**
 * Save or update weekly reflection
 */
async function saveReflection(
  userId: string,
  weekStart: Date,
  reflectionText: string,
  existingId?: string
): Promise<Reflection | null> {
  const weekStartStr = weekStart.toISOString().split('T')[0]

  if (existingId) {
    // Update existing
    const { data, error } = await supabase
      .from('user_reflections')
      .update({ reflection_text: reflectionText, updated_at: new Date().toISOString() })
      .eq('id', existingId)
      .select()
      .single()

    if (error) {
      console.error('Error updating reflection:', error)
      return null
    }

    return data as Reflection
  } else {
    // Insert new
    const { data, error } = await supabase
      .from('user_reflections')
      .insert({
        user_id: userId,
        week_start: weekStartStr,
        reflection_text: reflectionText,
      })
      .select()
      .single()

    if (error) {
      console.error('Error saving reflection:', error)
      return null
    }

    return data as Reflection
  }
}

/**
 * Custom hook for journey screen data
 */
export function useJourneyData(): {
  data: JourneyData | null
  isLoading: boolean
  error: Error | null
  refetch: () => void
} {
  const { user, isSignedIn } = useAuth()

  const { data, isLoading, error, refetch } = useQuery({
    queryKey: ['journeyData', user?.id],
    queryFn: async (): Promise<JourneyData> => {
      if (!user?.id) {
        throw new Error('User not authenticated')
      }

      const weekStart = getWeekStart()
      const weekEnd = new Date(weekStart)
      weekEnd.setDate(weekEnd.getDate() + 6)
      weekEnd.setHours(23, 59, 59, 999)

      // Fetch sessions for the week
      const sessions = await fetchUserSessions(user.id, weekStart, weekEnd)

      // Fetch session types
      const sessionIds = [...new Set(sessions.map((s) => s.session_id))]
      const sessionTypesMap = await fetchSessionWithTypes(sessionIds)

      // Attach type info to sessions
      const sessionsWithTypes = sessions.map((s) => ({
        ...s,
        session: sessionTypesMap.get(s.session_id),
      }))

      // Calculate weekly overview
      const weeklyOverview = calculateSessionsPerDay(sessionsWithTypes, weekStart)

      // Calculate stats
      const totalSessions = sessionsWithTypes.length
      const mostUsedCategory = findMostUsedCategory(sessionsWithTypes)

      // For streak, we need all sessions
      const allSessionsStart = new Date()
      allSessionsStart.setDate(allSessionsStart.getDate() - 30)
      const allSessions = await fetchUserSessions(user.id, allSessionsStart, new Date())
      const currentStreak = calculateStreak(allSessions)

      const { avgMood, avgCraving } = calculateAverages(sessionsWithTypes)

      // Fetch trend data (last 14 days)
      const trendStart = new Date()
      trendStart.setDate(trendStart.getDate() - 14)
      const trendSessions = await fetchUserSessions(user.id, trendStart, new Date())
      const trendData = buildTrendData(trendSessions)

      // Fetch reflection
      const reflection = await fetchReflection(user.id, weekStart)

      return {
        weeklyOverview,
        stats: {
          totalSessions,
          mostUsedCategory,
          currentStreak,
          avgMood,
          avgCraving,
        },
        moodTrend: trendData,
        cravingTrend: trendData, // Same data, just using craving values
        reflection,
        weekStart,
      }
    },
    enabled: isSignedIn && !!user?.id,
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

/**
 * Hook for saving weekly reflection
 */
export function useSaveReflection() {
  const { user } = useAuth()
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async ({
      weekStart,
      reflectionText,
      existingId,
    }: {
      weekStart: Date
      reflectionText: string
      existingId?: string
    }): Promise<Reflection | null> => {
      if (!user?.id) {
        throw new Error('User not authenticated')
      }
      return saveReflection(user.id, weekStart, reflectionText, existingId)
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['journeyData'] })
    },
  })
}

export default useJourneyData
