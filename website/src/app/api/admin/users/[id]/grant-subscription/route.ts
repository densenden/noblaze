/**
 * Admin User Grant Subscription API Route
 * POST /api/admin/users/[id]/grant-subscription - Grant free subscription
 */

import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@clerk/nextjs/server'

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { userId: adminId, orgRole } = await auth()

    if (!adminId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const isAdmin = orgRole === 'admin' || orgRole === 'org:admin'
    const isDev = process.env.NODE_ENV === 'development'

    if (!isAdmin && !isDev) {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 })
    }

    const { id: targetUserId } = await params
    const body = await request.json()
    const { plan, months } = body

    // Validate input
    if (!plan || !['monthly', 'annual'].includes(plan)) {
      return NextResponse.json(
        { error: 'Plan must be monthly or annual' },
        { status: 400 }
      )
    }

    if (!months || months < 1 || months > 24) {
      return NextResponse.json(
        { error: 'Months must be between 1 and 24' },
        { status: 400 }
      )
    }

    // In production:
    // 1. Create subscription record in database
    // 2. Optionally create Stripe subscription with 100% coupon
    // 3. Update user status
    // 4. Send confirmation email
    // 5. Log admin action

    // Calculate subscription end date
    const startDate = new Date()
    const endDate = new Date(startDate.getTime() + months * 30 * 24 * 60 * 60 * 1000)

    // Log admin action
    const adminAction = {
      adminId,
      action: 'grant_subscription',
      targetType: 'user',
      targetId: targetUserId,
      details: { plan, months },
      createdAt: new Date().toISOString(),
    }

    console.log('Admin action:', adminAction)

    return NextResponse.json({
      success: true,
      message: 'Subscription granted',
      subscription: {
        plan,
        startDate: startDate.toISOString(),
        endDate: endDate.toISOString(),
        grantedBy: adminId,
        months,
      },
      logged: adminAction,
    })
  } catch (error) {
    console.error('Failed to grant subscription:', error)
    return NextResponse.json(
      { error: 'Failed to grant subscription' },
      { status: 500 }
    )
  }
}
