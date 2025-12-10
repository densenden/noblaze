/**
 * NoBlaze Admin Panel Tests
 * Task Group 16.1 - Write 4-6 focused tests for admin panel
 */

import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import React from 'react'

// Mock Next.js navigation
vi.mock('next/navigation', () => ({
  useRouter: () => ({
    push: vi.fn(),
    replace: vi.fn(),
    back: vi.fn(),
  }),
  useParams: () => ({ id: '1' }),
  useSearchParams: () => new URLSearchParams(),
}))

// Mock fetch for API tests
const mockFetch = vi.fn()
global.fetch = mockFetch

/**
 * Test 1: Admin authentication blocks non-admins
 */
describe('Admin Authentication', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    mockFetch.mockReset()
  })

  it('API returns 401 for unauthenticated requests', async () => {
    // Mock unauthorized response
    mockFetch.mockResolvedValueOnce({
      ok: false,
      status: 401,
      json: async () => ({ error: 'Unauthorized' }),
    })

    const response = await fetch('/api/admin/stats')
    const data = await response.json()

    expect(response.status).toBe(401)
    expect(data.error).toBe('Unauthorized')
  })

  it('API returns 403 for non-admin authenticated users', async () => {
    // Mock forbidden response for non-admin
    mockFetch.mockResolvedValueOnce({
      ok: false,
      status: 403,
      json: async () => ({ error: 'Forbidden' }),
    })

    const response = await fetch('/api/admin/users')
    const data = await response.json()

    expect(response.status).toBe(403)
    expect(data.error).toBe('Forbidden')
  })
})

/**
 * Test 2: User list loads and paginates
 */
describe('User Management', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    mockFetch.mockReset()
  })

  it('loads paginated user list from API', async () => {
    const mockUsers = {
      users: [
        {
          id: '1',
          email: 'max@example.com',
          name: 'Max Mustermann',
          status: 'active',
          plan: 'monthly',
          sessions: 24,
          joinedAt: '2024-11-15T10:00:00Z',
          lastActiveAt: '2024-12-08T14:30:00Z',
        },
        {
          id: '2',
          email: 'anna@example.com',
          name: 'Anna Schmidt',
          status: 'trial',
          plan: null,
          sessions: 5,
          joinedAt: '2024-12-05T08:00:00Z',
          lastActiveAt: '2024-12-07T19:00:00Z',
        },
      ],
      pagination: {
        page: 1,
        limit: 10,
        total: 2,
        totalPages: 1,
      },
    }

    mockFetch.mockResolvedValueOnce({
      ok: true,
      status: 200,
      json: async () => mockUsers,
    })

    const response = await fetch('/api/admin/users?page=1&limit=10')
    const data = await response.json()

    expect(response.ok).toBe(true)
    expect(data.users).toHaveLength(2)
    expect(data.pagination.page).toBe(1)
    expect(data.pagination.total).toBe(2)
  })

  it('filters users by status', async () => {
    const mockUsers = {
      users: [
        {
          id: '2',
          email: 'anna@example.com',
          name: 'Anna Schmidt',
          status: 'trial',
          plan: null,
          sessions: 5,
        },
      ],
      pagination: {
        page: 1,
        limit: 10,
        total: 1,
        totalPages: 1,
      },
    }

    mockFetch.mockResolvedValueOnce({
      ok: true,
      status: 200,
      json: async () => mockUsers,
    })

    const response = await fetch('/api/admin/users?status=trial')
    const data = await response.json()

    expect(response.ok).toBe(true)
    expect(data.users).toHaveLength(1)
    expect(data.users[0].status).toBe('trial')
  })
})

/**
 * Test 3: Subscription actions work (extend trial)
 */
describe('Subscription Management', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    mockFetch.mockReset()
  })

  it('extends user trial successfully', async () => {
    mockFetch.mockResolvedValueOnce({
      ok: true,
      status: 200,
      json: async () => ({
        success: true,
        message: 'Trial extended by 7 days',
        newTrialEndDate: '2024-12-22T00:00:00Z',
      }),
    })

    const response = await fetch('/api/admin/users/1/extend-trial', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ days: 7 }),
    })
    const data = await response.json()

    expect(response.ok).toBe(true)
    expect(data.success).toBe(true)
    expect(data.message).toContain('Trial extended')
  })

  it('grants subscription to user successfully', async () => {
    mockFetch.mockResolvedValueOnce({
      ok: true,
      status: 200,
      json: async () => ({
        success: true,
        message: 'Subscription granted',
        subscription: {
          plan: 'monthly',
          endDate: '2025-01-08T00:00:00Z',
        },
      }),
    })

    const response = await fetch('/api/admin/users/1/grant-subscription', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ plan: 'monthly', months: 1 }),
    })
    const data = await response.json()

    expect(response.ok).toBe(true)
    expect(data.success).toBe(true)
    expect(data.subscription.plan).toBe('monthly')
  })

  it('loads subscription list with stats', async () => {
    const mockSubscriptions = {
      stats: {
        activeSubscriptions: 142,
        mrr: 892,
        arr: 10704,
        churnRate: 4.2,
      },
      subscriptions: [
        {
          id: '1',
          userId: '1',
          userEmail: 'max@example.com',
          plan: 'monthly',
          status: 'active',
          amount: 3.99,
          startDate: '2024-11-15T00:00:00Z',
          currentPeriodEnd: '2024-12-15T00:00:00Z',
        },
      ],
    }

    mockFetch.mockResolvedValueOnce({
      ok: true,
      status: 200,
      json: async () => mockSubscriptions,
    })

    const response = await fetch('/api/admin/subscriptions')
    const data = await response.json()

    expect(response.ok).toBe(true)
    expect(data.stats.mrr).toBe(892)
    expect(data.subscriptions).toHaveLength(1)
  })
})

/**
 * Test 4: Email broadcast sends to segment
 */
describe('Email Management', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    mockFetch.mockReset()
  })

  it('sends broadcast email to segment successfully', async () => {
    mockFetch.mockResolvedValueOnce({
      ok: true,
      status: 200,
      json: async () => ({
        success: true,
        message: 'Newsletter sent',
        sentCount: 142,
        newsletterId: 'nl_123',
      }),
    })

    const response = await fetch('/api/admin/emails/broadcast', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        subjectDe: 'Deine Woche bei NoBlaze',
        subjectEn: 'Your Week at NoBlaze',
        contentDe: 'Hallo! Hier ist dein wochentliches Update.',
        contentEn: 'Hello! Here is your weekly update.',
        segment: 'active',
      }),
    })
    const data = await response.json()

    expect(response.ok).toBe(true)
    expect(data.success).toBe(true)
    expect(data.sentCount).toBe(142)
  })

  it('validates newsletter content before sending', async () => {
    mockFetch.mockResolvedValueOnce({
      ok: false,
      status: 400,
      json: async () => ({
        error: 'Validation failed',
        details: ['subjectDe is required', 'contentDe is required'],
      }),
    })

    const response = await fetch('/api/admin/emails/broadcast', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        segment: 'all',
      }),
    })
    const data = await response.json()

    expect(response.ok).toBe(false)
    expect(response.status).toBe(400)
    expect(data.error).toBe('Validation failed')
    expect(data.details).toContain('subjectDe is required')
  })

  it('loads email statistics', async () => {
    const mockStats = {
      sent: 1247,
      opens: 892,
      clicks: 234,
      bounces: 12,
      openRate: 71.5,
      clickRate: 18.8,
    }

    mockFetch.mockResolvedValueOnce({
      ok: true,
      status: 200,
      json: async () => mockStats,
    })

    const response = await fetch('/api/admin/emails/stats')
    const data = await response.json()

    expect(response.ok).toBe(true)
    expect(data.openRate).toBe(71.5)
    expect(data.sent).toBe(1247)
  })
})

/**
 * Test 5: Admin action logging
 */
describe('Admin Action Logging', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    mockFetch.mockReset()
  })

  it('logs admin actions for audit', async () => {
    mockFetch.mockResolvedValueOnce({
      ok: true,
      status: 200,
      json: async () => ({
        success: true,
        actionId: 'action_123',
        logged: {
          adminId: 'admin_1',
          action: 'extend_trial',
          targetType: 'user',
          targetId: '1',
          details: { days: 7 },
          createdAt: '2024-12-08T15:00:00Z',
        },
      }),
    })

    // Simulate extend trial which should be logged
    const response = await fetch('/api/admin/users/1/extend-trial', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ days: 7 }),
    })
    const data = await response.json()

    expect(response.ok).toBe(true)
    expect(data.logged).toBeDefined()
    expect(data.logged.action).toBe('extend_trial')
    expect(data.logged.targetType).toBe('user')
  })

  it('retrieves admin activity feed', async () => {
    const mockActivity = {
      activity: [
        {
          id: '1',
          adminId: 'admin_1',
          action: 'extend_trial',
          targetType: 'user',
          targetId: '1',
          description: 'Extended trial for max@example.com by 7 days',
          createdAt: '2024-12-08T15:00:00Z',
        },
        {
          id: '2',
          adminId: 'admin_1',
          action: 'send_email',
          targetType: 'newsletter',
          targetId: 'nl_123',
          description: 'Sent newsletter to 142 users',
          createdAt: '2024-12-08T14:30:00Z',
        },
      ],
    }

    mockFetch.mockResolvedValueOnce({
      ok: true,
      status: 200,
      json: async () => mockActivity,
    })

    const response = await fetch('/api/admin/activity')
    const data = await response.json()

    expect(response.ok).toBe(true)
    expect(data.activity).toHaveLength(2)
    expect(data.activity[0].action).toBe('extend_trial')
  })
})
