/**
 * Admin Emails API Route
 * GET  /api/admin/emails - Email log with filters
 * POST /api/admin/emails - Send single email
 */

import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@clerk/nextjs/server'

// Mock email log data for MVP
const mockEmailLog = [
  {
    id: '1',
    userId: '1',
    userEmail: 'max@example.com',
    template: 'weekly-summary',
    subject: 'Deine Woche bei NoBlaze',
    status: 'opened',
    sentAt: '2024-12-08T09:00:00Z',
    openedAt: '2024-12-08T10:15:00Z',
    clickedAt: null,
  },
  {
    id: '2',
    userId: '2',
    userEmail: 'anna@example.com',
    template: 'trial-ending',
    subject: 'Deine Testphase endet bald',
    status: 'clicked',
    sentAt: '2024-12-07T14:00:00Z',
    openedAt: '2024-12-07T14:30:00Z',
    clickedAt: '2024-12-07T14:32:00Z',
  },
  {
    id: '3',
    userId: '3',
    userEmail: 'tom@example.com',
    template: 'session-milestone',
    subject: 'Meilenstein erreicht: 50 Sessions',
    status: 'delivered',
    sentAt: '2024-12-07T12:00:00Z',
    openedAt: null,
    clickedAt: null,
  },
  {
    id: '4',
    userId: '4',
    userEmail: 'invalid@test.com',
    template: 'welcome',
    subject: 'Willkommen bei NoBlaze',
    status: 'bounced',
    sentAt: '2024-12-06T10:00:00Z',
    openedAt: null,
    clickedAt: null,
  },
]

const mockStats = {
  sent: 1247,
  opens: 892,
  clicks: 234,
  bounces: 12,
  openRate: 71.5,
  clickRate: 18.8,
}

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
    const status = searchParams.get('status') || ''
    const template = searchParams.get('template') || ''
    const search = searchParams.get('search') || ''
    const statsOnly = searchParams.get('statsOnly') === 'true'

    // Return only stats if requested
    if (statsOnly) {
      return NextResponse.json(mockStats)
    }

    // Filter email log
    let filteredLog = [...mockEmailLog]

    if (search) {
      const searchLower = search.toLowerCase()
      filteredLog = filteredLog.filter(
        (entry) =>
          entry.userEmail.toLowerCase().includes(searchLower) ||
          entry.subject.toLowerCase().includes(searchLower)
      )
    }

    if (status && status !== 'all') {
      filteredLog = filteredLog.filter((entry) => entry.status === status)
    }

    if (template && template !== 'all') {
      filteredLog = filteredLog.filter((entry) => entry.template === template)
    }

    return NextResponse.json({
      stats: mockStats,
      emails: filteredLog,
    })
  } catch (error) {
    console.error('Failed to fetch email log:', error)
    return NextResponse.json(
      { error: 'Failed to fetch email log' },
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

    const body = await request.json()
    const { to, subject, content, template } = body

    // Validate required fields
    if (!to || !subject) {
      return NextResponse.json(
        {
          error: 'Validation failed',
          details: [
            !to ? 'to is required' : null,
            !subject ? 'subject is required' : null,
          ].filter(Boolean),
        },
        { status: 400 }
      )
    }

    // In production, send via Resend
    // For MVP, simulate email send
    console.log(`Sending email to ${to}: ${subject}`)

    return NextResponse.json({
      success: true,
      message: 'Email sent successfully',
      emailId: `email_${Date.now()}`,
      sentAt: new Date().toISOString(),
    })
  } catch (error) {
    console.error('Failed to send email:', error)
    return NextResponse.json(
      { error: 'Failed to send email' },
      { status: 500 }
    )
  }
}
