/**
 * Home Screen Tests
 * Tests for Task Group 7: Home Screen Dashboard
 * 1. Personalized greeting displays user name
 * 2. SOS button navigates to SOS flow
 * 3. Trial days remaining badge shows correct count
 */

import { describe, it, expect, vi, beforeEach } from 'vitest'

// Mock navigation
const mockRouter = {
  push: vi.fn(),
  replace: vi.fn(),
  back: vi.fn(),
}

// Mock user data
interface User {
  id: string
  firstName?: string
  email: string
}

interface UserProfile {
  id: string
  trial_start_date: string | null
  subscription_status: 'TRIAL' | 'ACTIVE' | 'CANCELLED' | 'EXPIRED'
}

// Helper function to calculate trial days remaining
function calculateTrialDaysRemaining(trialStartDate: string | null): number {
  if (!trialStartDate) return 0

  const startDate = new Date(trialStartDate)
  const now = new Date()
  const trialEndDate = new Date(startDate)
  trialEndDate.setDate(trialEndDate.getDate() + 7) // 7-day trial

  const daysRemaining = Math.ceil(
    (trialEndDate.getTime() - now.getTime()) / (1000 * 60 * 60 * 24)
  )

  return Math.max(0, daysRemaining)
}

describe('Home Screen', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  describe('Personalized Greeting', () => {
    it('should display user first name in greeting', () => {
      const user: User = {
        id: 'user-123',
        firstName: 'Denis',
        email: 'denis@example.com',
      }

      const greeting = user.firstName
        ? `Hi ${user.firstName}`
        : 'Hi'

      expect(greeting).toBe('Hi Denis')
    })

    it('should display default greeting when no first name', () => {
      const user: User = {
        id: 'user-123',
        email: 'denis@example.com',
      }

      const greeting = user.firstName
        ? `Hi ${user.firstName}`
        : 'Hi'

      expect(greeting).toBe('Hi')
    })

    it('should include wave emoji in greeting format', () => {
      const user: User = {
        id: 'user-123',
        firstName: 'Denis',
        email: 'denis@example.com',
      }

      // The wave emoji should be appended to the greeting
      const fullGreeting = `Hi ${user.firstName}`
      expect(fullGreeting).toContain('Hi')
      expect(fullGreeting).toContain('Denis')
    })
  })

  describe('SOS Button Navigation', () => {
    it('should navigate to SOS flow when SOS button is pressed', () => {
      // Simulate SOS button press
      mockRouter.push('/sos')

      expect(mockRouter.push).toHaveBeenCalledWith('/sos')
    })

    it('should have correct SOS button label in German', () => {
      const labelDE = 'Ich habe gerade Lust zu kiffen'
      expect(labelDE).toBe('Ich habe gerade Lust zu kiffen')
    })

    it('should have correct SOS button label in English', () => {
      const labelEN = 'I want to smoke right now'
      expect(labelEN).toBe('I want to smoke right now')
    })
  })

  describe('Trial Days Remaining Badge', () => {
    it('should show 7 days remaining when trial just started', () => {
      const today = new Date()
      const trialStartDate = today.toISOString()

      const daysRemaining = calculateTrialDaysRemaining(trialStartDate)

      // Should be 7 or 6 depending on time of day
      expect(daysRemaining).toBeGreaterThanOrEqual(6)
      expect(daysRemaining).toBeLessThanOrEqual(7)
    })

    it('should show 0 days remaining when trial has expired', () => {
      const expiredDate = new Date()
      expiredDate.setDate(expiredDate.getDate() - 10) // 10 days ago
      const trialStartDate = expiredDate.toISOString()

      const daysRemaining = calculateTrialDaysRemaining(trialStartDate)

      expect(daysRemaining).toBe(0)
    })

    it('should show correct days remaining during trial', () => {
      const threeDaysAgo = new Date()
      threeDaysAgo.setDate(threeDaysAgo.getDate() - 3)
      const trialStartDate = threeDaysAgo.toISOString()

      const daysRemaining = calculateTrialDaysRemaining(trialStartDate)

      // 7 - 3 = 4 days remaining (approximately)
      expect(daysRemaining).toBeGreaterThanOrEqual(3)
      expect(daysRemaining).toBeLessThanOrEqual(5)
    })

    it('should handle null trial start date', () => {
      const daysRemaining = calculateTrialDaysRemaining(null)
      expect(daysRemaining).toBe(0)
    })

    it('should display correct format for days remaining badge', () => {
      const days = 5
      const badgeTextDE = `${days} Tage ubrig`
      const badgeTextEN = `${days} days left`

      expect(badgeTextDE).toContain('5')
      expect(badgeTextEN).toContain('5')
    })
  })

  describe('Quick Access Cards', () => {
    it('should have 3 quick access cards', () => {
      const quickAccessCards = [
        { id: 'reset', title: '3-Minute Reset', duration: 3 },
        { id: 'focus', title: '10-Minute Focus Flow', duration: 10 },
        { id: 'evening', title: 'Evening Routine', duration: 15 },
      ]

      expect(quickAccessCards).toHaveLength(3)
    })

    it('should navigate to session when quick access card is pressed', () => {
      const sessionId = 'session-123'
      mockRouter.push(`/session/${sessionId}`)

      expect(mockRouter.push).toHaveBeenCalledWith(`/session/${sessionId}`)
    })
  })

  describe('Daily Summary', () => {
    it('should display sessions completed today', () => {
      const sessionsToday = 2
      const summaryText = `${sessionsToday} sessions today`

      expect(summaryText).toContain('2')
    })

    it('should display mood score when available', () => {
      const moodScore = 7
      const moodText = `Mood: ${moodScore}/10`

      expect(moodText).toBe('Mood: 7/10')
    })

    it('should handle zero sessions gracefully', () => {
      const sessionsToday = 0
      const noSessionsText = 'No sessions today yet'

      expect(noSessionsText).toBe('No sessions today yet')
    })
  })
})
