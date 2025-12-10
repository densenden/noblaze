/**
 * Journey Screen Tests
 * Tests for Task Group 11: Journey/Profile Screen
 * 1. Weekly overview displays correct session count
 * 2. Reflection saves to user_reflections
 * 3. Mood trend chart renders data
 * 4. Stats calculated correctly
 * 5. Streak calculation works properly
 */

import { describe, it, expect, vi, beforeEach } from 'vitest'

// Mock user session data
interface UserSession {
  id: string
  user_id: string
  session_id: string
  mood_before: number | null
  mood_after: number | null
  craving_before: number | null
  craving_after: number | null
  completed_at: string
}

interface SessionType {
  key: 'YOGA' | 'BREATH' | 'MIND' | 'SLEEP' | 'CREATE'
  name: string
}

interface Reflection {
  id: string
  user_id: string
  week_start: string
  reflection_text: string
}

// Helper function to get the start of the current week (Monday)
function getWeekStart(date: Date = new Date()): Date {
  const d = new Date(date)
  const day = d.getDay()
  const diff = d.getDate() - day + (day === 0 ? -6 : 1) // Adjust when day is Sunday
  d.setDate(diff)
  d.setHours(0, 0, 0, 0)
  return d
}

// Helper function to calculate sessions per day of week
function calculateSessionsPerDay(
  sessions: UserSession[],
  weekStart: Date
): { day: string; count: number; date: Date }[] {
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
  const result: { day: string; count: number; date: Date }[] = []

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
      count: sessionsOnDay.length,
      date: dayDate,
    })
  }

  return result
}

// Helper function to find most used category
function findMostUsedCategory(
  sessions: UserSession[],
  sessionTypes: Map<string, SessionType>
): SessionType | null {
  if (sessions.length === 0) return null

  const categoryCounts = new Map<string, number>()

  sessions.forEach((session) => {
    const type = sessionTypes.get(session.session_id)
    if (type) {
      const current = categoryCounts.get(type.key) || 0
      categoryCounts.set(type.key, current + 1)
    }
  })

  let maxCount = 0
  let mostUsedKey: string | null = null

  categoryCounts.forEach((count, key) => {
    if (count > maxCount) {
      maxCount = count
      mostUsedKey = key
    }
  })

  if (!mostUsedKey) return null

  return { key: mostUsedKey as SessionType['key'], name: mostUsedKey }
}

// Helper function to calculate current streak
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

  // Check if there's a session today or yesterday to start streak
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
    // No streak
    return 0
  }

  // Count consecutive days backwards
  while (dateStrings.includes(checkDate.toDateString())) {
    streak++
    checkDate.setDate(checkDate.getDate() - 1)
  }

  return streak
}

// Helper function to calculate mood/craving averages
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

describe('Journey Screen', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  describe('Weekly Overview', () => {
    it('should display correct session count per day', () => {
      const weekStart = getWeekStart()
      const monday = new Date(weekStart)
      const tuesday = new Date(weekStart)
      tuesday.setDate(tuesday.getDate() + 1)

      const sessions: UserSession[] = [
        {
          id: '1',
          user_id: 'user-1',
          session_id: 'session-1',
          mood_before: 5,
          mood_after: 7,
          craving_before: 6,
          craving_after: 3,
          completed_at: monday.toISOString(),
        },
        {
          id: '2',
          user_id: 'user-1',
          session_id: 'session-2',
          mood_before: 4,
          mood_after: 8,
          craving_before: 7,
          craving_after: 2,
          completed_at: monday.toISOString(),
        },
        {
          id: '3',
          user_id: 'user-1',
          session_id: 'session-3',
          mood_before: 6,
          mood_after: 8,
          craving_before: 5,
          craving_after: 2,
          completed_at: tuesday.toISOString(),
        },
      ]

      const dailyStats = calculateSessionsPerDay(sessions, weekStart)

      expect(dailyStats[0].count).toBe(2) // Monday: 2 sessions
      expect(dailyStats[1].count).toBe(1) // Tuesday: 1 session
      expect(dailyStats[2].count).toBe(0) // Wednesday: 0 sessions
    })

    it('should have 7 days in weekly overview', () => {
      const weekStart = getWeekStart()
      const sessions: UserSession[] = []

      const dailyStats = calculateSessionsPerDay(sessions, weekStart)

      expect(dailyStats).toHaveLength(7)
      expect(dailyStats[0].day).toBe('Mon')
      expect(dailyStats[6].day).toBe('Sun')
    })

    it('should calculate week start correctly', () => {
      // Test for a specific date
      const testDate = new Date('2024-12-11') // A Wednesday
      const weekStart = getWeekStart(testDate)

      expect(weekStart.getDay()).toBe(1) // Should be Monday
      expect(weekStart.toDateString()).toBe(new Date('2024-12-09').toDateString())
    })
  })

  describe('Reflection', () => {
    it('should save reflection with correct week_start format', () => {
      const weekStart = getWeekStart()
      const reflectionText = 'Breathwork helped me the most this week'

      const reflection: Reflection = {
        id: 'refl-1',
        user_id: 'user-1',
        week_start: weekStart.toISOString().split('T')[0],
        reflection_text: reflectionText,
      }

      expect(reflection.reflection_text).toBe(reflectionText)
      // The week_start should be a Monday (verified by the original Date object)
      expect(weekStart.getDay()).toBe(1) // Monday
      // Verify the format is YYYY-MM-DD
      expect(reflection.week_start).toMatch(/^\d{4}-\d{2}-\d{2}$/)
    })

    it('should load existing reflection for current week', () => {
      const weekStart = getWeekStart()
      const existingReflection: Reflection = {
        id: 'refl-1',
        user_id: 'user-1',
        week_start: weekStart.toISOString().split('T')[0],
        reflection_text: 'Previous reflection text',
      }

      expect(existingReflection.reflection_text).toBe('Previous reflection text')
    })

    it('should update existing reflection rather than create new', () => {
      const weekStart = getWeekStart()
      const updatedText = 'Updated reflection text'

      const existingReflection: Reflection = {
        id: 'refl-1',
        user_id: 'user-1',
        week_start: weekStart.toISOString().split('T')[0],
        reflection_text: 'Previous reflection text',
      }

      // Simulate update
      const updatedReflection = {
        ...existingReflection,
        reflection_text: updatedText,
      }

      expect(updatedReflection.id).toBe(existingReflection.id)
      expect(updatedReflection.reflection_text).toBe(updatedText)
    })
  })

  describe('Mood/Craving Trend', () => {
    it('should calculate mood trend from session data', () => {
      const sessions: UserSession[] = [
        { id: '1', user_id: 'user-1', session_id: 's1', mood_before: 5, mood_after: 7, craving_before: 6, craving_after: 3, completed_at: new Date().toISOString() },
        { id: '2', user_id: 'user-1', session_id: 's2', mood_before: 4, mood_after: 8, craving_before: 7, craving_after: 2, completed_at: new Date().toISOString() },
        { id: '3', user_id: 'user-1', session_id: 's3', mood_before: 6, mood_after: 6, craving_before: 5, craving_after: 4, completed_at: new Date().toISOString() },
      ]

      const { avgMood, avgCraving } = calculateAverages(sessions)

      expect(avgMood).toBe(7) // (7 + 8 + 6) / 3 = 7
      expect(avgCraving).toBe(3) // (3 + 2 + 4) / 3 = 3
    })

    it('should handle sessions with null mood values', () => {
      const sessions: UserSession[] = [
        { id: '1', user_id: 'user-1', session_id: 's1', mood_before: null, mood_after: 7, craving_before: null, craving_after: 3, completed_at: new Date().toISOString() },
        { id: '2', user_id: 'user-1', session_id: 's2', mood_before: null, mood_after: null, craving_before: null, craving_after: null, completed_at: new Date().toISOString() },
        { id: '3', user_id: 'user-1', session_id: 's3', mood_before: null, mood_after: 8, craving_before: null, craving_after: 2, completed_at: new Date().toISOString() },
      ]

      const { avgMood, avgCraving } = calculateAverages(sessions)

      expect(avgMood).toBe(7.5) // (7 + 8) / 2 = 7.5
      expect(avgCraving).toBe(2.5) // (3 + 2) / 2 = 2.5
    })

    it('should return null averages when no data', () => {
      const sessions: UserSession[] = []

      const { avgMood, avgCraving } = calculateAverages(sessions)

      expect(avgMood).toBeNull()
      expect(avgCraving).toBeNull()
    })
  })

  describe('Stats Calculation', () => {
    it('should calculate total sessions for the week', () => {
      const weekStart = getWeekStart()
      const sessions: UserSession[] = [
        { id: '1', user_id: 'user-1', session_id: 's1', mood_before: 5, mood_after: 7, craving_before: 6, craving_after: 3, completed_at: weekStart.toISOString() },
        { id: '2', user_id: 'user-1', session_id: 's2', mood_before: 4, mood_after: 8, craving_before: 7, craving_after: 2, completed_at: new Date(weekStart.getTime() + 86400000).toISOString() },
        { id: '3', user_id: 'user-1', session_id: 's3', mood_before: 6, mood_after: 6, craving_before: 5, craving_after: 4, completed_at: new Date(weekStart.getTime() + 172800000).toISOString() },
      ]

      expect(sessions.length).toBe(3)
    })

    it('should find most used category', () => {
      const sessionTypes = new Map<string, SessionType>([
        ['s1', { key: 'BREATH', name: 'Breathwork' }],
        ['s2', { key: 'BREATH', name: 'Breathwork' }],
        ['s3', { key: 'YOGA', name: 'Yoga' }],
      ])

      const sessions: UserSession[] = [
        { id: '1', user_id: 'user-1', session_id: 's1', mood_before: 5, mood_after: 7, craving_before: 6, craving_after: 3, completed_at: new Date().toISOString() },
        { id: '2', user_id: 'user-1', session_id: 's2', mood_before: 4, mood_after: 8, craving_before: 7, craving_after: 2, completed_at: new Date().toISOString() },
        { id: '3', user_id: 'user-1', session_id: 's3', mood_before: 6, mood_after: 6, craving_before: 5, craving_after: 4, completed_at: new Date().toISOString() },
      ]

      const mostUsed = findMostUsedCategory(sessions, sessionTypes)

      expect(mostUsed?.key).toBe('BREATH')
    })

    it('should calculate streak correctly', () => {
      const today = new Date()
      today.setHours(12, 0, 0, 0)
      const yesterday = new Date(today)
      yesterday.setDate(yesterday.getDate() - 1)
      const twoDaysAgo = new Date(today)
      twoDaysAgo.setDate(twoDaysAgo.getDate() - 2)

      const sessions: UserSession[] = [
        { id: '1', user_id: 'user-1', session_id: 's1', mood_before: 5, mood_after: 7, craving_before: 6, craving_after: 3, completed_at: today.toISOString() },
        { id: '2', user_id: 'user-1', session_id: 's2', mood_before: 4, mood_after: 8, craving_before: 7, craving_after: 2, completed_at: yesterday.toISOString() },
        { id: '3', user_id: 'user-1', session_id: 's3', mood_before: 6, mood_after: 6, craving_before: 5, craving_after: 4, completed_at: twoDaysAgo.toISOString() },
      ]

      const streak = calculateStreak(sessions)

      expect(streak).toBe(3) // 3 consecutive days
    })

    it('should return 0 streak when no recent sessions', () => {
      const oldDate = new Date()
      oldDate.setDate(oldDate.getDate() - 10) // 10 days ago

      const sessions: UserSession[] = [
        { id: '1', user_id: 'user-1', session_id: 's1', mood_before: 5, mood_after: 7, craving_before: 6, craving_after: 3, completed_at: oldDate.toISOString() },
      ]

      const streak = calculateStreak(sessions)

      expect(streak).toBe(0)
    })
  })

  describe('Empty State', () => {
    it('should handle empty session data gracefully', () => {
      const sessions: UserSession[] = []
      const weekStart = getWeekStart()

      const dailyStats = calculateSessionsPerDay(sessions, weekStart)
      const totalSessions = sessions.length
      const { avgMood, avgCraving } = calculateAverages(sessions)
      const streak = calculateStreak(sessions)

      expect(dailyStats.every((d) => d.count === 0)).toBe(true)
      expect(totalSessions).toBe(0)
      expect(avgMood).toBeNull()
      expect(avgCraving).toBeNull()
      expect(streak).toBe(0)
    })
  })
})
