/**
 * Admin Email Broadcast API Route
 * POST /api/admin/emails/broadcast - Send newsletter to segment
 */

import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@clerk/nextjs/server'

// Mock segment counts for MVP
const segmentCounts: Record<string, number> = {
  all: 247,
  active: 142,
  trial: 45,
  expired: 60,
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

    const body = await request.json()
    const { subjectDe, subjectEn, contentDe, contentEn, segment, scheduleAt } = body

    // Validate required fields
    const validationErrors: string[] = []
    if (!subjectDe) validationErrors.push('subjectDe is required')
    if (!contentDe) validationErrors.push('contentDe is required')
    if (!segment) validationErrors.push('segment is required')

    if (validationErrors.length > 0) {
      return NextResponse.json(
        {
          error: 'Validation failed',
          details: validationErrors,
        },
        { status: 400 }
      )
    }

    // Get recipient count for segment
    const recipientCount = segmentCounts[segment] || 0

    if (recipientCount === 0) {
      return NextResponse.json(
        { error: 'No recipients found for segment' },
        { status: 400 }
      )
    }

    // In production:
    // 1. Create Newsletter record in database
    // 2. Queue emails for sending via Resend
    // 3. Track opens/clicks via webhooks

    const newsletterId = `nl_${Date.now()}`

    if (scheduleAt) {
      // Schedule for later
      console.log(
        `Scheduling newsletter ${newsletterId} for ${scheduleAt} to ${recipientCount} recipients`
      )

      return NextResponse.json({
        success: true,
        message: 'Newsletter scheduled',
        newsletterId,
        segment,
        recipientCount,
        scheduledAt: scheduleAt,
      })
    }

    // Send immediately
    console.log(
      `Sending newsletter ${newsletterId} to ${recipientCount} recipients`
    )

    // Log admin action
    console.log('Admin action logged:', {
      adminId: userId,
      action: 'send_newsletter',
      targetType: 'newsletter',
      targetId: newsletterId,
      details: {
        segment,
        recipientCount,
        subjectDe,
        subjectEn: subjectEn || null,
      },
    })

    return NextResponse.json({
      success: true,
      message: 'Newsletter sent',
      newsletterId,
      segment,
      sentCount: recipientCount,
      sentAt: new Date().toISOString(),
    })
  } catch (error) {
    console.error('Failed to send broadcast:', error)
    return NextResponse.json(
      { error: 'Failed to send broadcast' },
      { status: 500 }
    )
  }
}
