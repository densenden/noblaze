/**
 * Admin Subscriptions API Route
 * GET  /api/admin/subscriptions - List subscriptions with stats
 * POST /api/admin/subscriptions/sync - Sync with Stripe
 */

import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@clerk/nextjs/server'

// Mock subscription data for MVP
const mockStats = {
  activeSubscriptions: 142,
  mrr: 892,
  arr: 10704,
  churnRate: 4.2,
}

const mockSubscriptions = [
  {
    id: '1',
    userId: '1',
    userEmail: 'max@example.com',
    userName: 'Max Mustermann',
    plan: 'monthly',
    status: 'active',
    amount: 3.99,
    startDate: '2024-11-15T00:00:00Z',
    currentPeriodEnd: '2024-12-15T00:00:00Z',
    cancelAtPeriodEnd: false,
    stripeSubscriptionId: 'sub_Abc123',
  },
  {
    id: '2',
    userId: '3',
    userEmail: 'tom@example.com',
    userName: 'Tom Weber',
    plan: 'annual',
    status: 'active',
    amount: 39.0,
    startDate: '2024-09-20T00:00:00Z',
    currentPeriodEnd: '2025-09-20T00:00:00Z',
    cancelAtPeriodEnd: false,
    stripeSubscriptionId: 'sub_Def456',
  },
  {
    id: '3',
    userId: '5',
    userEmail: 'jan@example.com',
    userName: 'Jan Fischer',
    plan: 'monthly',
    status: 'trialing',
    amount: 3.99,
    startDate: '2024-12-07T00:00:00Z',
    currentPeriodEnd: '2024-12-14T00:00:00Z',
    cancelAtPeriodEnd: false,
    stripeSubscriptionId: 'sub_Ghi789',
  },
  {
    id: '4',
    userId: '6',
    userEmail: 'sarah@example.com',
    userName: 'Sarah Klein',
    plan: 'monthly',
    status: 'cancelled',
    amount: 3.99,
    startDate: '2024-10-01T00:00:00Z',
    currentPeriodEnd: '2024-12-01T00:00:00Z',
    cancelAtPeriodEnd: true,
    stripeSubscriptionId: 'sub_Jkl012',
  },
]

export async function GET(request: NextRequest) {
  try {
    const { userId, orgRole } = await auth()

    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    // In production, verify admin role
    const isAdmin = orgRole === 'admin' || orgRole === 'org:admin'
    const isDev = process.env.NODE_ENV === 'development'

    if (!isAdmin && !isDev) {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 })
    }

    // Parse query parameters for filtering
    const { searchParams } = new URL(request.url)
    const status = searchParams.get('status') || ''
    const plan = searchParams.get('plan') || ''
    const search = searchParams.get('search') || ''

    // Filter subscriptions
    let filteredSubscriptions = [...mockSubscriptions]

    if (search) {
      const searchLower = search.toLowerCase()
      filteredSubscriptions = filteredSubscriptions.filter(
        (sub) =>
          sub.userEmail.toLowerCase().includes(searchLower) ||
          sub.userName?.toLowerCase().includes(searchLower)
      )
    }

    if (status && status !== 'all') {
      filteredSubscriptions = filteredSubscriptions.filter(
        (sub) => sub.status === status
      )
    }

    if (plan && plan !== 'all') {
      filteredSubscriptions = filteredSubscriptions.filter(
        (sub) => sub.plan === plan
      )
    }

    return NextResponse.json({
      stats: mockStats,
      subscriptions: filteredSubscriptions,
    })
  } catch (error) {
    console.error('Failed to fetch subscriptions:', error)
    return NextResponse.json(
      { error: 'Failed to fetch subscriptions' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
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

    // Handle sync action
    const body = await request.json().catch(() => ({}))
    const action = body.action || 'sync'

    if (action === 'sync') {
      // In production, sync with Stripe API
      // For MVP, simulate sync delay
      console.log('Syncing subscriptions with Stripe...')

      return NextResponse.json({
        success: true,
        message: 'Sync completed',
        syncedAt: new Date().toISOString(),
        syncedCount: mockSubscriptions.length,
      })
    }

    return NextResponse.json({ error: 'Invalid action' }, { status: 400 })
  } catch (error) {
    console.error('Failed to process subscription action:', error)
    return NextResponse.json(
      { error: 'Failed to process action' },
      { status: 500 }
    )
  }
}
