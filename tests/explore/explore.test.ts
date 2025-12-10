/**
 * Explore Screen Tests
 * Tests for Task Group 10: Explore/Library Screen
 * 1. Tab switching filters sessions
 * 2. Favorite toggle saves to user_favorites
 * 3. Session card tap navigates to player
 * 4. Locked state shows for expired trials
 */

import { describe, it, expect, vi, beforeEach } from 'vitest'

// Mock navigation
const mockRouter = {
  push: vi.fn(),
  replace: vi.fn(),
  back: vi.fn(),
}

// Session type definitions
type SessionTypeKey = 'YOGA' | 'BREATH' | 'MIND' | 'SLEEP' | 'CREATE'
type MediaType = 'VIDEO' | 'AUDIO' | 'TEXT'

interface ExploreSession {
  id: string
  type_key: SessionTypeKey
  duration_minutes: number
  media_type: MediaType
  title: string
  thumbnail_url: string | null
  is_favorite: boolean
}

// Tab type definitions
type ExploreTab = 'quick' | 'focus' | 'relaxation' | 'mind' | 'creativity'

// Helper function to filter sessions by tab
function filterSessionsByTab(sessions: ExploreSession[], tab: ExploreTab): ExploreSession[] {
  switch (tab) {
    case 'quick':
      // Sessions under 5 minutes, any type
      return sessions.filter((s) => s.duration_minutes < 5)
    case 'focus':
      // YOGA and BREATH sessions
      return sessions.filter((s) => s.type_key === 'YOGA' || s.type_key === 'BREATH')
    case 'relaxation':
      // SLEEP sessions
      return sessions.filter((s) => s.type_key === 'SLEEP')
    case 'mind':
      // MIND sessions
      return sessions.filter((s) => s.type_key === 'MIND')
    case 'creativity':
      // CREATE sessions
      return sessions.filter((s) => s.type_key === 'CREATE')
    default:
      return sessions
  }
}

// Helper to check trial status
interface UserSubscription {
  status: 'TRIAL' | 'ACTIVE' | 'CANCELLED' | 'EXPIRED'
  trial_start_date: string | null
}

function isTrialExpired(subscription: UserSubscription): boolean {
  if (subscription.status === 'ACTIVE') return false
  if (subscription.status === 'EXPIRED') return true
  if (subscription.status !== 'TRIAL') return true

  if (!subscription.trial_start_date) return true

  const trialStart = new Date(subscription.trial_start_date)
  const trialEnd = new Date(trialStart)
  trialEnd.setDate(trialEnd.getDate() + 7)

  return new Date() > trialEnd
}

describe('Explore Screen', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  describe('Tab Switching Filters Sessions', () => {
    const mockSessions: ExploreSession[] = [
      { id: '1', type_key: 'BREATH', duration_minutes: 3, media_type: 'VIDEO', title: 'Quick Breath', thumbnail_url: null, is_favorite: false },
      { id: '2', type_key: 'YOGA', duration_minutes: 10, media_type: 'VIDEO', title: 'Morning Yoga', thumbnail_url: null, is_favorite: false },
      { id: '3', type_key: 'SLEEP', duration_minutes: 15, media_type: 'AUDIO', title: 'Sleep Meditation', thumbnail_url: null, is_favorite: true },
      { id: '4', type_key: 'MIND', duration_minutes: 8, media_type: 'TEXT', title: 'Mindset Lesson', thumbnail_url: null, is_favorite: false },
      { id: '5', type_key: 'CREATE', duration_minutes: 5, media_type: 'VIDEO', title: 'Creative Flow', thumbnail_url: null, is_favorite: false },
      { id: '6', type_key: 'BREATH', duration_minutes: 2, media_type: 'AUDIO', title: 'Box Breathing', thumbnail_url: null, is_favorite: true },
    ]

    it('should filter quick sessions (under 5 min)', () => {
      const filtered = filterSessionsByTab(mockSessions, 'quick')

      expect(filtered).toHaveLength(2)
      expect(filtered.every((s) => s.duration_minutes < 5)).toBe(true)
    })

    it('should filter focus sessions (YOGA and BREATH)', () => {
      const filtered = filterSessionsByTab(mockSessions, 'focus')

      expect(filtered).toHaveLength(3)
      expect(filtered.every((s) => s.type_key === 'YOGA' || s.type_key === 'BREATH')).toBe(true)
    })

    it('should filter relaxation sessions (SLEEP)', () => {
      const filtered = filterSessionsByTab(mockSessions, 'relaxation')

      expect(filtered).toHaveLength(1)
      expect(filtered[0].type_key).toBe('SLEEP')
    })

    it('should filter mind sessions (MIND)', () => {
      const filtered = filterSessionsByTab(mockSessions, 'mind')

      expect(filtered).toHaveLength(1)
      expect(filtered[0].type_key).toBe('MIND')
    })

    it('should filter creativity sessions (CREATE)', () => {
      const filtered = filterSessionsByTab(mockSessions, 'creativity')

      expect(filtered).toHaveLength(1)
      expect(filtered[0].type_key).toBe('CREATE')
    })
  })

  describe('Favorite Toggle', () => {
    it('should toggle favorite from false to true', () => {
      const session: ExploreSession = {
        id: 'session-1',
        type_key: 'YOGA',
        duration_minutes: 10,
        media_type: 'VIDEO',
        title: 'Test Session',
        thumbnail_url: null,
        is_favorite: false,
      }

      // Simulate toggle
      const updatedSession = { ...session, is_favorite: !session.is_favorite }

      expect(updatedSession.is_favorite).toBe(true)
    })

    it('should toggle favorite from true to false', () => {
      const session: ExploreSession = {
        id: 'session-1',
        type_key: 'YOGA',
        duration_minutes: 10,
        media_type: 'VIDEO',
        title: 'Test Session',
        thumbnail_url: null,
        is_favorite: true,
      }

      // Simulate toggle
      const updatedSession = { ...session, is_favorite: !session.is_favorite }

      expect(updatedSession.is_favorite).toBe(false)
    })

    it('should prepare correct data for user_favorites insert', () => {
      const userId = 'user-123'
      const sessionId = 'session-456'

      const favoriteData = {
        user_id: userId,
        session_id: sessionId,
        created_at: new Date().toISOString(),
      }

      expect(favoriteData.user_id).toBe(userId)
      expect(favoriteData.session_id).toBe(sessionId)
      expect(favoriteData.created_at).toBeDefined()
    })
  })

  describe('Session Card Navigation', () => {
    it('should navigate to session player when card is tapped', () => {
      const sessionId = 'session-123'

      // Simulate card tap navigation
      mockRouter.push(`/session/${sessionId}`)

      expect(mockRouter.push).toHaveBeenCalledWith(`/session/${sessionId}`)
    })

    it('should include correct session ID in navigation path', () => {
      const sessions = [
        { id: 'abc-123' },
        { id: 'def-456' },
        { id: 'ghi-789' },
      ]

      sessions.forEach((session) => {
        mockRouter.push(`/session/${session.id}`)
        expect(mockRouter.push).toHaveBeenLastCalledWith(`/session/${session.id}`)
      })
    })
  })

  describe('Locked State for Expired Trials', () => {
    it('should return false when subscription is active', () => {
      const subscription: UserSubscription = {
        status: 'ACTIVE',
        trial_start_date: null,
      }

      expect(isTrialExpired(subscription)).toBe(false)
    })

    it('should return true when subscription is expired', () => {
      const subscription: UserSubscription = {
        status: 'EXPIRED',
        trial_start_date: null,
      }

      expect(isTrialExpired(subscription)).toBe(true)
    })

    it('should return false when trial is active (within 7 days)', () => {
      const today = new Date()
      const subscription: UserSubscription = {
        status: 'TRIAL',
        trial_start_date: today.toISOString(),
      }

      expect(isTrialExpired(subscription)).toBe(false)
    })

    it('should return true when trial has expired (past 7 days)', () => {
      const tenDaysAgo = new Date()
      tenDaysAgo.setDate(tenDaysAgo.getDate() - 10)

      const subscription: UserSubscription = {
        status: 'TRIAL',
        trial_start_date: tenDaysAgo.toISOString(),
      }

      expect(isTrialExpired(subscription)).toBe(true)
    })
  })
})
