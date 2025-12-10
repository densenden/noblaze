/**
 * Admin User Extend Trial API Route
 * POST /api/admin/users/[id]/extend-trial - Extend user trial period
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
    const { days } = body

    // Validate days
    if (!days || days < 1 || days > 90) {
      return NextResponse.json(
        { error: 'Days must be between 1 and 90' },
        { status: 400 }
      )
    }

    // In production:
    // 1. Look up user in database
    // 2. Update trial_end_date
    // 3. Update Stripe subscription trial end if applicable
    // 4. Log admin action

    // Calculate new trial end date
    const currentDate = new Date()
    const newTrialEndDate = new Date(currentDate.getTime() + days * 24 * 60 * 60 * 1000)

    // Log admin action
    const adminAction = {
      adminId,
      action: 'extend_trial',
      targetType: 'user',
      targetId: targetUserId,
      details: { days },
      createdAt: new Date().toISOString(),
    }

    console.log('Admin action:', adminAction)

    return NextResponse.json({
      success: true,
      message: `Trial extended by ${days} days`,
      newTrialEndDate: newTrialEndDate.toISOString(),
      logged: adminAction,
    })
  } catch (error) {
    console.error('Failed to extend trial:', error)
    return NextResponse.json(
      { error: 'Failed to extend trial' },
      { status: 500 }
    )
  }
}
