/**
 * Admin Activity API Route
 * GET /api/admin/activity - List admin actions for audit
 */

import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@clerk/nextjs/server'

// Mock admin activity data for MVP
const mockActivity = [
  {
    id: '1',
    adminId: 'admin_1',
    adminEmail: 'admin@noblaze.app',
    action: 'extend_trial',
    targetType: 'user',
    targetId: '1',
    description: 'Extended trial for max@example.com by 7 days',
    details: { days: 7 },
    createdAt: '2024-12-08T15:00:00Z',
  },
  {
    id: '2',
    adminId: 'admin_1',
    adminEmail: 'admin@noblaze.app',
    action: 'send_newsletter',
    targetType: 'newsletter',
    targetId: 'nl_123',
    description: 'Sent newsletter to 142 active users',
    details: { segment: 'active', recipientCount: 142 },
    createdAt: '2024-12-08T14:30:00Z',
  },
  {
    id: '3',
    adminId: 'admin_1',
    adminEmail: 'admin@noblaze.app',
    action: 'grant_subscription',
    targetType: 'user',
    targetId: '2',
    description: 'Granted monthly subscription to anna@example.com for 3 months',
    details: { plan: 'monthly', months: 3 },
    createdAt: '2024-12-08T13:15:00Z',
  },
  {
    id: '4',
    adminId: 'admin_1',
    adminEmail: 'admin@noblaze.app',
    action: 'sync_stripe',
    targetType: 'system',
    targetId: null,
    description: 'Synchronized subscriptions with Stripe',
    details: { syncedCount: 4 },
    createdAt: '2024-12-08T12:00:00Z',
  },
  {
    id: '5',
    adminId: 'admin_1',
    adminEmail: 'admin@noblaze.app',
    action: 'delete_user',
    targetType: 'user',
    targetId: '10',
    description: 'Deleted user deleted@example.com (GDPR request)',
    details: { reason: 'GDPR request' },
    createdAt: '2024-12-07T16:30:00Z',
  },
]

export async function GET(request: NextRequest) {
  try {
    const { userId, orgRole } = await auth()

    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const isAdmin = orgRole === 'admin' || orgRole === 'org:admin'
    const isDev = process.env.NODE_ENV === 'development'

    if (!isAdmin && !isDev) {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 })
    }

    // Parse query parameters
    const { searchParams } = new URL(request.url)
    const limit = parseInt(searchParams.get('limit') || '20')
    const action = searchParams.get('action') || ''
    const targetType = searchParams.get('targetType') || ''

    // Filter activity
    let filteredActivity = [...mockActivity]

    if (action) {
      filteredActivity = filteredActivity.filter((a) => a.action === action)
    }

    if (targetType) {
      filteredActivity = filteredActivity.filter((a) => a.targetType === targetType)
    }

    // Apply limit
    filteredActivity = filteredActivity.slice(0, limit)

    return NextResponse.json({
      activity: filteredActivity,
      total: mockActivity.length,
    })
  } catch (error) {
    console.error('Failed to fetch admin activity:', error)
    return NextResponse.json(
      { error: 'Failed to fetch activity' },
      { status: 500 }
    )
  }
}
