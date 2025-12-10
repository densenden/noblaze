/**
 * Admin Stats API Route
 * GET /api/admin/stats - Dashboard statistics
 */

import { NextResponse } from 'next/server'
import { auth } from '@clerk/nextjs/server'

// Mock stats for MVP
const mockStats = {
  stats: {
    totalUsers: 247,
    totalUsersChange: 12.5,
    mrr: 892,
    mrrChange: 8.3,
    activeUsers: 184,
    activeUsersChange: -2.1,
    trialConversion: 34.2,
    trialConversionChange: 5.7,
  },
  signups: [
    { date: '2024-12-01', value: 12 },
    { date: '2024-12-02', value: 8 },
    { date: '2024-12-03', value: 15 },
    { date: '2024-12-04', value: 11 },
    { date: '2024-12-05', value: 18 },
    { date: '2024-12-06', value: 22 },
    { date: '2024-12-07', value: 16 },
  ],
  revenue: [
    { date: '2024-12-01', value: 680 },
    { date: '2024-12-02', value: 720 },
    { date: '2024-12-03', value: 750 },
    { date: '2024-12-04', value: 790 },
    { date: '2024-12-05', value: 830 },
    { date: '2024-12-06', value: 860 },
    { date: '2024-12-07', value: 892 },
  ],
  activity: [
    {
      id: '1',
      type: 'user_signup',
      description: 'New user signed up: max@example.com',
      timestamp: new Date(Date.now() - 1000 * 60 * 5).toISOString(),
    },
    {
      id: '2',
      type: 'subscription',
      description: 'User upgraded to NoBlaze Plus',
      timestamp: new Date(Date.now() - 1000 * 60 * 15).toISOString(),
    },
    {
      id: '3',
      type: 'session',
      description: 'User completed 10th session',
      timestamp: new Date(Date.now() - 1000 * 60 * 30).toISOString(),
    },
  ],
}

export async function GET() {
  try {
    // Verify authentication
    const { userId, orgRole } = await auth()

    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    // In production, verify admin role
    // const isAdmin = orgRole === 'admin' || orgRole === 'org:admin'
    // if (!isAdmin) {
    //   return NextResponse.json({ error: 'Forbidden' }, { status: 403 })
    // }

    // In production, fetch real stats from database
    // For MVP, return mock data
    return NextResponse.json(mockStats)
  } catch (error) {
    console.error('Failed to fetch admin stats:', error)
    return NextResponse.json(
      { error: 'Failed to fetch statistics' },
      { status: 500 }
    )
  }
}
