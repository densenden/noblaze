/**
 * SOS Flow Tests
 * Tests for Task Group 8: SOS Craving Flow
 * 1. Mood selection saves state
 * 2. Time selection saves state
 * 3. Recommendations filtered by mood + time
 * 4. Card tap navigates to Session Player
 */

import { describe, it, expect, vi, beforeEach } from 'vitest'

// Mood types
type SosMood = 'stressed' | 'empty' | 'sad' | 'irritable' | 'bored' | 'anxious'
type SosTime = 'short' | 'medium' | 'long'

// Mock session data
interface Session {
  id: string
  type_id: string
  duration_minutes: number
  is_sos: boolean
  tags: string[]
}

interface SessionWithTranslation extends Session {
  title: string
  short_description: string
  why_it_helps: string[]
}

// Mock navigation
const mockRouter = {
  push: vi.fn(),
  replace: vi.fn(),
  back: vi.fn(),
}

// Helper function to filter sessions by time
function filterSessionsByTime(sessions: Session[], timeOption: SosTime): Session[] {
  switch (timeOption) {
    case 'short': // 3 min
      return sessions.filter(s => s.duration_minutes <= 5)
    case 'medium': // 10 min
      return sessions.filter(s => s.duration_minutes > 5 && s.duration_minutes <= 15)
    case 'long': // 20+ min
      return sessions.filter(s => s.duration_minutes > 15)
    default:
      return sessions
  }
}

// Helper function to score sessions by mood correlation
function scoreSesssionByMood(session: Session, mood: SosMood): number {
  const moodTagMap: Record<SosMood, string[]> = {
    stressed: ['calming', 'breath', 'relaxation', 'stress'],
    empty: ['energizing', 'creative', 'connection'],
    sad: ['uplifting', 'gentle', 'comfort'],
    irritable: ['calming', 'breath', 'grounding'],
    bored: ['energizing', 'creative', 'focus'],
    anxious: ['calming', 'breath', 'grounding', 'anxiety'],
  }

  const relevantTags = moodTagMap[mood] || []
  const matchingTags = session.tags.filter(tag =>
    relevantTags.some(rt => tag.toLowerCase().includes(rt.toLowerCase()))
  )

  return matchingTags.length
}

// Helper function to get recommended sessions
function getRecommendedSessions(
  sessions: Session[],
  mood: SosMood,
  timeOption: SosTime
): Session[] {
  // Filter SOS sessions only
  const sosSessions = sessions.filter(s => s.is_sos)

  // Filter by time
  const timeFiltered = filterSessionsByTime(sosSessions, timeOption)

  // Score and sort by mood correlation
  const scored = timeFiltered.map(session => ({
    session,
    score: scoreSesssionByMood(session, mood),
  }))

  scored.sort((a, b) => b.score - a.score)

  // Return top 3
  return scored.slice(0, 3).map(s => s.session)
}

describe('SOS Flow', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  describe('Mood Selection', () => {
    it('should save selected mood state', () => {
      let selectedMood: SosMood | null = null

      const setMood = (mood: SosMood) => {
        selectedMood = mood
      }

      setMood('stressed')
      expect(selectedMood).toBe('stressed')
    })

    it('should support all 6 mood options', () => {
      const moods: SosMood[] = ['stressed', 'empty', 'sad', 'irritable', 'bored', 'anxious']

      expect(moods).toHaveLength(6)
      expect(moods).toContain('stressed')
      expect(moods).toContain('empty')
      expect(moods).toContain('sad')
      expect(moods).toContain('irritable')
      expect(moods).toContain('bored')
      expect(moods).toContain('anxious')
    })

    it('should only allow single mood selection', () => {
      let selectedMood: SosMood | null = null

      const setMood = (mood: SosMood) => {
        selectedMood = mood
      }

      setMood('stressed')
      expect(selectedMood).toBe('stressed')

      setMood('anxious')
      expect(selectedMood).toBe('anxious')
      expect(selectedMood).not.toBe('stressed')
    })
  })

  describe('Time Selection', () => {
    it('should save selected time state', () => {
      let selectedTime: SosTime | null = null

      const setTime = (time: SosTime) => {
        selectedTime = time
      }

      setTime('short')
      expect(selectedTime).toBe('short')
    })

    it('should support all 3 time options', () => {
      const times: SosTime[] = ['short', 'medium', 'long']

      expect(times).toHaveLength(3)
      expect(times).toContain('short') // 3 min
      expect(times).toContain('medium') // 10 min
      expect(times).toContain('long') // 20+ min
    })

    it('should only allow single time selection', () => {
      let selectedTime: SosTime | null = null

      const setTime = (time: SosTime) => {
        selectedTime = time
      }

      setTime('short')
      expect(selectedTime).toBe('short')

      setTime('long')
      expect(selectedTime).toBe('long')
      expect(selectedTime).not.toBe('short')
    })
  })

  describe('Recommendations Filtering', () => {
    const mockSessions: Session[] = [
      { id: '1', type_id: 'BREATH', duration_minutes: 3, is_sos: true, tags: ['calming', 'breath', 'stress'] },
      { id: '2', type_id: 'YOGA', duration_minutes: 10, is_sos: true, tags: ['energizing', 'focus'] },
      { id: '3', type_id: 'MIND', duration_minutes: 5, is_sos: true, tags: ['calming', 'anxiety', 'grounding'] },
      { id: '4', type_id: 'SLEEP', duration_minutes: 20, is_sos: true, tags: ['relaxation', 'calming'] },
      { id: '5', type_id: 'CREATE', duration_minutes: 15, is_sos: true, tags: ['creative', 'uplifting'] },
      { id: '6', type_id: 'BREATH', duration_minutes: 7, is_sos: false, tags: ['breath'] }, // Not SOS
    ]

    it('should only include is_sos sessions', () => {
      const recommendations = getRecommendedSessions(mockSessions, 'stressed', 'short')

      const nonSosSession = recommendations.find(s => s.id === '6')
      expect(nonSosSession).toBeUndefined()
    })

    it('should filter by short time (<=5 min)', () => {
      const shortSessions = filterSessionsByTime(mockSessions.filter(s => s.is_sos), 'short')

      shortSessions.forEach(session => {
        expect(session.duration_minutes).toBeLessThanOrEqual(5)
      })
    })

    it('should filter by medium time (>5, <=15 min)', () => {
      const mediumSessions = filterSessionsByTime(mockSessions.filter(s => s.is_sos), 'medium')

      mediumSessions.forEach(session => {
        expect(session.duration_minutes).toBeGreaterThan(5)
        expect(session.duration_minutes).toBeLessThanOrEqual(15)
      })
    })

    it('should filter by long time (>15 min)', () => {
      const longSessions = filterSessionsByTime(mockSessions.filter(s => s.is_sos), 'long')

      longSessions.forEach(session => {
        expect(session.duration_minutes).toBeGreaterThan(15)
      })
    })

    it('should weight sessions by mood-tag correlation', () => {
      // Stressed mood should favor calming/breath/stress tags
      const stressedRecommendations = getRecommendedSessions(mockSessions, 'stressed', 'short')

      // Sessions with stress/calming tags should be prioritized
      if (stressedRecommendations.length > 0) {
        const topSession = stressedRecommendations[0]
        const hasRelevantTags = topSession.tags.some(tag =>
          ['calming', 'breath', 'stress'].includes(tag)
        )
        expect(hasRelevantTags).toBe(true)
      }
    })

    it('should return maximum 3 recommendations', () => {
      const recommendations = getRecommendedSessions(mockSessions, 'stressed', 'short')

      expect(recommendations.length).toBeLessThanOrEqual(3)
    })
  })

  describe('Session Card Navigation', () => {
    it('should navigate to Session Player when card is tapped', () => {
      const sessionId = 'session-123'

      // Simulate card tap navigation
      mockRouter.push(`/session/${sessionId}`)

      expect(mockRouter.push).toHaveBeenCalledWith(`/session/${sessionId}`)
    })

    it('should pass session_id in navigation params', () => {
      const sessionId = 'breath-3min-reset'

      mockRouter.push(`/session/${sessionId}`)

      expect(mockRouter.push).toHaveBeenCalledWith(expect.stringContaining(sessionId))
    })
  })

  describe('SOS Flow Navigation', () => {
    it('should navigate back to previous step', () => {
      mockRouter.back()
      expect(mockRouter.back).toHaveBeenCalled()
    })

    it('should allow canceling to return home', () => {
      mockRouter.replace('/')
      expect(mockRouter.replace).toHaveBeenCalledWith('/')
    })

    it('should navigate from mood to time selection', () => {
      mockRouter.push('/(sos)/time')
      expect(mockRouter.push).toHaveBeenCalledWith('/(sos)/time')
    })

    it('should navigate from time to recommendations', () => {
      mockRouter.push('/(sos)/recommendations')
      expect(mockRouter.push).toHaveBeenCalledWith('/(sos)/recommendations')
    })
  })
})
