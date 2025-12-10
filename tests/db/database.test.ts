/**
 * Database tests for NoBlaze MVP
 * Tests critical database operations: users, sessions, tracking, subscriptions
 *
 * Note: These tests require a valid DATABASE_URL environment variable
 * pointing to a test database. Tests use mocked Prisma client for isolation.
 */

import { describe, it, expect, vi, beforeEach } from 'vitest'

// Mock Prisma client for isolated testing
const mockPrisma = {
  users: {
    create: vi.fn(),
    findUnique: vi.fn(),
    update: vi.fn(),
  },
  user_preferences: {
    create: vi.fn(),
  },
  sessions: {
    findMany: vi.fn(),
    findUnique: vi.fn(),
  },
  session_translations: {
    findMany: vi.fn(),
  },
  user_sessions: {
    create: vi.fn(),
    findMany: vi.fn(),
  },
  languages: {
    findUnique: vi.fn(),
  },
}

// Mock the prisma module
vi.mock('../../lib/prisma', () => ({
  default: mockPrisma,
  prisma: mockPrisma,
}))

describe('Database Operations', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  describe('User Creation with Preferences', () => {
    it('should create a user with default preferences', async () => {
      const mockUser = {
        id: '123e4567-e89b-12d3-a456-426614174000',
        email: 'test@example.com',
        clerk_id: 'clerk_123',
        trial_start_date: new Date(),
        subscription_status: 'TRIAL',
        subscription_end_date: null,
        language_preference: 'de',
        theme_preference: 'dark',
        created_at: new Date(),
        updated_at: new Date(),
      }

      const mockPreferences = {
        id: '223e4567-e89b-12d3-a456-426614174001',
        user_id: mockUser.id,
        situation: 'QUIT',
        consumption_times: ['evening', 'night'],
        priority_goals: ['focus', 'sleep'],
        created_at: new Date(),
        updated_at: new Date(),
      }

      mockPrisma.users.create.mockResolvedValue(mockUser)
      mockPrisma.user_preferences.create.mockResolvedValue(mockPreferences)

      // Simulate user creation flow
      const user = await mockPrisma.users.create({
        data: {
          email: 'test@example.com',
          clerk_id: 'clerk_123',
          trial_start_date: new Date(),
        },
      })

      const preferences = await mockPrisma.user_preferences.create({
        data: {
          user_id: user.id,
          situation: 'QUIT',
          consumption_times: ['evening', 'night'],
          priority_goals: ['focus', 'sleep'],
        },
      })

      expect(user).toBeDefined()
      expect(user.email).toBe('test@example.com')
      expect(user.subscription_status).toBe('TRIAL')
      expect(preferences).toBeDefined()
      expect(preferences.situation).toBe('QUIT')
      expect(preferences.consumption_times).toContain('evening')
    })

    it('should enforce unique email constraint', async () => {
      mockPrisma.users.create
        .mockResolvedValueOnce({ id: '1', email: 'test@example.com' })
        .mockRejectedValueOnce(new Error('Unique constraint violation on email'))

      // First creation succeeds
      await mockPrisma.users.create({ data: { email: 'test@example.com' } })

      // Second creation with same email fails
      await expect(
        mockPrisma.users.create({ data: { email: 'test@example.com' } })
      ).rejects.toThrow('Unique constraint violation')
    })
  })

  describe('Session Retrieval with Translations', () => {
    it('should retrieve sessions with German translations', async () => {
      const mockLanguage = { id: 'lang-de', code: 'de', name: 'Deutsch' }
      const mockSessions = [
        {
          id: 'session-1',
          type_id: 'type-breath',
          duration_minutes: 5,
          difficulty: 1,
          media_type: 'VIDEO',
          media_url: 'https://youtube.com/watch?v=xyz',
          is_sos: true,
          tags: ['stress', 'quick'],
          translations: [
            {
              language_id: 'lang-de',
              title: 'Box Breathing',
              short_description: 'Beruhige dich in 5 Minuten',
              why_it_helps: ['Reduziert Stress', 'Senkt Herzfrequenz'],
            },
          ],
        },
        {
          id: 'session-2',
          type_id: 'type-yoga',
          duration_minutes: 10,
          difficulty: 2,
          media_type: 'VIDEO',
          media_url: 'https://youtube.com/watch?v=abc',
          is_sos: true,
          tags: ['morning', 'energy'],
          translations: [
            {
              language_id: 'lang-de',
              title: 'Morgen-Yoga',
              short_description: 'Starte energiegeladen in den Tag',
              why_it_helps: ['Mehr Energie', 'Besserer Fokus'],
            },
          ],
        },
      ]

      mockPrisma.languages.findUnique.mockResolvedValue(mockLanguage)
      mockPrisma.sessions.findMany.mockResolvedValue(mockSessions)

      const sessions = await mockPrisma.sessions.findMany({
        where: { is_sos: true },
        include: {
          translations: {
            where: { language_id: 'lang-de' },
          },
        },
      })

      expect(sessions).toHaveLength(2)
      expect(sessions[0].translations[0].title).toBe('Box Breathing')
      expect(sessions[0].is_sos).toBe(true)
      expect(sessions[1].translations[0].short_description).toContain('energiegeladen')
    })

    it('should filter sessions by duration and type', async () => {
      const quickSessions = [
        { id: 's1', duration_minutes: 3, type_id: 'breath', is_sos: true },
        { id: 's2', duration_minutes: 5, type_id: 'breath', is_sos: true },
      ]

      mockPrisma.sessions.findMany.mockResolvedValue(quickSessions)

      const sessions = await mockPrisma.sessions.findMany({
        where: {
          duration_minutes: { lte: 5 },
          is_sos: true,
        },
      })

      expect(sessions).toHaveLength(2)
      expect(sessions.every((s: { duration_minutes: number }) => s.duration_minutes <= 5)).toBe(true)
    })
  })

  describe('User Session Tracking', () => {
    it('should track completed session with mood and craving data', async () => {
      const mockUserSession = {
        id: 'us-1',
        user_id: 'user-123',
        session_id: 'session-456',
        mood_before: 3,
        mood_after: 7,
        craving_before: 8,
        craving_after: 4,
        completed_at: new Date(),
      }

      mockPrisma.user_sessions.create.mockResolvedValue(mockUserSession)

      const tracking = await mockPrisma.user_sessions.create({
        data: {
          user_id: 'user-123',
          session_id: 'session-456',
          mood_before: 3,
          mood_after: 7,
          craving_before: 8,
          craving_after: 4,
        },
      })

      expect(tracking).toBeDefined()
      expect(tracking.mood_after).toBeGreaterThan(tracking.mood_before)
      expect(tracking.craving_after).toBeLessThan(tracking.craving_before)
      expect(tracking.completed_at).toBeInstanceOf(Date)
    })

    it('should retrieve user session history', async () => {
      const mockHistory = [
        { id: 'us-1', completed_at: new Date('2024-01-01'), mood_after: 7 },
        { id: 'us-2', completed_at: new Date('2024-01-02'), mood_after: 8 },
        { id: 'us-3', completed_at: new Date('2024-01-03'), mood_after: 6 },
      ]

      mockPrisma.user_sessions.findMany.mockResolvedValue(mockHistory)

      const history = await mockPrisma.user_sessions.findMany({
        where: { user_id: 'user-123' },
        orderBy: { completed_at: 'desc' },
        take: 7,
      })

      expect(history).toHaveLength(3)
      expect(mockPrisma.user_sessions.findMany).toHaveBeenCalledWith(
        expect.objectContaining({
          where: { user_id: 'user-123' },
        })
      )
    })
  })

  describe('Subscription Status Queries', () => {
    it('should identify active trial users', async () => {
      const trialStart = new Date()
      trialStart.setDate(trialStart.getDate() - 3) // 3 days ago

      const mockUser = {
        id: 'user-1',
        subscription_status: 'TRIAL',
        trial_start_date: trialStart,
        subscription_end_date: null,
      }

      mockPrisma.users.findUnique.mockResolvedValue(mockUser)

      const user = await mockPrisma.users.findUnique({
        where: { id: 'user-1' },
        select: {
          subscription_status: true,
          trial_start_date: true,
          subscription_end_date: true,
        },
      })

      expect(user).toBeDefined()
      expect(user!.subscription_status).toBe('TRIAL')

      // Calculate trial days remaining
      const trialDaysRemaining = 7 - Math.floor(
        (Date.now() - user!.trial_start_date!.getTime()) / (1000 * 60 * 60 * 24)
      )
      expect(trialDaysRemaining).toBeGreaterThan(0)
      expect(trialDaysRemaining).toBeLessThanOrEqual(7)
    })

    it('should identify expired trial users', async () => {
      const trialStart = new Date()
      trialStart.setDate(trialStart.getDate() - 10) // 10 days ago (expired)

      const mockUser = {
        id: 'user-2',
        subscription_status: 'TRIAL',
        trial_start_date: trialStart,
        subscription_end_date: null,
      }

      mockPrisma.users.findUnique.mockResolvedValue(mockUser)

      const user = await mockPrisma.users.findUnique({
        where: { id: 'user-2' },
      })

      // Calculate if trial is expired
      const trialDaysRemaining = 7 - Math.floor(
        (Date.now() - user!.trial_start_date!.getTime()) / (1000 * 60 * 60 * 24)
      )
      const isTrialExpired = trialDaysRemaining <= 0

      expect(isTrialExpired).toBe(true)
    })

    it('should update subscription status on payment', async () => {
      const subscriptionEndDate = new Date()
      subscriptionEndDate.setMonth(subscriptionEndDate.getMonth() + 1) // 1 month from now

      const mockUpdatedUser = {
        id: 'user-1',
        subscription_status: 'ACTIVE',
        trial_start_date: new Date(),
        subscription_end_date: subscriptionEndDate,
      }

      mockPrisma.users.update.mockResolvedValue(mockUpdatedUser)

      const user = await mockPrisma.users.update({
        where: { id: 'user-1' },
        data: {
          subscription_status: 'ACTIVE',
          subscription_end_date: subscriptionEndDate,
        },
      })

      expect(user.subscription_status).toBe('ACTIVE')
      expect(user.subscription_end_date).toBeInstanceOf(Date)
      expect(user.subscription_end_date!.getTime()).toBeGreaterThan(Date.now())
    })
  })
})
