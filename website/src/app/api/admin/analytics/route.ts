/**
 * Admin Analytics API Route
 * GET /api/admin/analytics - Analytics data for dashboard
 */

import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@clerk/nextjs/server'

// Mock analytics data for MVP
const mockUserGrowth = [
  { date: '2024-11-01', value: 150 },
  { date: '2024-11-08', value: 168 },
  { date: '2024-11-15', value: 185 },
  { date: '2024-11-22', value: 198 },
  { date: '2024-11-29', value: 215 },
  { date: '2024-12-06', value: 235 },
  { date: '2024-12-08', value: 247 },
]

const mockRevenueGrowth = [
  { date: '2024-11-01', value: 520 },
  { date: '2024-11-08', value: 580 },
  { date: '2024-11-15', value: 650 },
  { date: '2024-11-22', value: 720 },
  { date: '2024-11-29', value: 790 },
  { date: '2024-12-06', value: 850 },
  { date: '2024-12-08', value: 892 },
]

const mockSessionAnalytics = {
  categories: [
    { name: 'Breath', sessions: 1245, completionRate: 87, avgMoodChange: 2.3 },
    { name: 'Yoga', sessions: 892, completionRate: 78, avgMoodChange: 2.1 },
    { name: 'Mind', sessions: 567, completionRate: 82, avgMoodChange: 1.8 },
    { name: 'Sleep', sessions: 423, completionRate: 91, avgMoodChange: 2.5 },
    { name: 'Create', sessions: 234, completionRate: 74, avgMoodChange: 1.5 },
  ],
  totalSessions: 3361,
  avgCompletionRate: 82.4,
  avgSessionDuration: 8.5,
  peakHours: [19, 20, 21], // 7-9 PM
}

const mockConversionFunnel = [
  { name: 'Website Visit', count: 5420, percentage: 100 },
  { name: 'Sign Up', count: 892, percentage: 16.5 },
  { name: 'Complete Onboarding', count: 654, percentage: 73.3 },
  { name: 'First Session', count: 512, percentage: 78.3 },
  { name: 'Trial Completion', count: 298, percentage: 58.2 },
  { name: 'Subscription', count: 142, percentage: 47.7 },
]

const mockKeyMetrics = {
  totalUsers: 247,
  activeUsers: 184,
  mrr: 892,
  arr: 10704,
  sessionsPerDay: 124,
  trialConversion: 34.2,
  churnRate: 4.2,
  avgSessionsPerUser: 13.6,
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
    const timeRange = searchParams.get('timeRange') || '30d'
    const type = searchParams.get('type') || 'all'

    // Return specific data type if requested
    if (type === 'users') {
      return NextResponse.json({
        growth: mockUserGrowth,
        metrics: {
          total: mockKeyMetrics.totalUsers,
          active: mockKeyMetrics.activeUsers,
        },
      })
    }

    if (type === 'revenue') {
      return NextResponse.json({
        growth: mockRevenueGrowth,
        metrics: {
          mrr: mockKeyMetrics.mrr,
          arr: mockKeyMetrics.arr,
        },
      })
    }

    if (type === 'sessions') {
      return NextResponse.json(mockSessionAnalytics)
    }

    if (type === 'funnel') {
      return NextResponse.json({
        funnel: mockConversionFunnel,
        conversionRate: mockKeyMetrics.trialConversion,
      })
    }

    // Return all analytics data
    return NextResponse.json({
      metrics: mockKeyMetrics,
      userGrowth: mockUserGrowth,
      revenueGrowth: mockRevenueGrowth,
      sessionAnalytics: mockSessionAnalytics,
      conversionFunnel: mockConversionFunnel,
      timeRange,
    })
  } catch (error) {
    console.error('Failed to fetch analytics:', error)
    return NextResponse.json(
      { error: 'Failed to fetch analytics' },
      { status: 500 }
    )
  }
}
