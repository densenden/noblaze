/**
 * Admin Email Stats API Route
 * GET /api/admin/emails/stats - Email statistics
 */

import { NextResponse } from 'next/server'
import { auth } from '@clerk/nextjs/server'

// Mock email statistics for MVP
const mockStats = {
  sent: 1247,
  opens: 892,
  clicks: 234,
  bounces: 12,
  openRate: 71.5,
  clickRate: 18.8,
  // Additional stats
  sentToday: 45,
  sentThisWeek: 312,
  sentThisMonth: 1247,
  topTemplates: [
    { name: 'weekly-summary', sent: 456, openRate: 74.2 },
    { name: 'welcome', sent: 247, openRate: 85.1 },
    { name: 'trial-ending', sent: 189, openRate: 68.9 },
    { name: 'session-milestone', sent: 78, openRate: 71.4 },
  ],
}

export async function GET() {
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

    // In production, calculate from database
    return NextResponse.json(mockStats)
  } catch (error) {
    console.error('Failed to fetch email stats:', error)
    return NextResponse.json(
      { error: 'Failed to fetch email statistics' },
      { status: 500 }
    )
  }
}
