/**
 * Admin Users API Route
 * GET /api/admin/users - List users (paginated)
 */

import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@clerk/nextjs/server'

// Mock users for MVP
const mockUsers = [
  {
    id: '1',
    email: 'max@example.com',
    name: 'Max Mustermann',
    avatar: null,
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
    avatar: null,
    status: 'trial',
    plan: null,
    sessions: 5,
    joinedAt: '2024-12-05T08:00:00Z',
    lastActiveAt: '2024-12-07T19:00:00Z',
  },
  {
    id: '3',
    email: 'tom@example.com',
    name: 'Tom Weber',
    avatar: null,
    status: 'active',
    plan: 'annual',
    sessions: 87,
    joinedAt: '2024-09-20T12:00:00Z',
    lastActiveAt: '2024-12-08T11:00:00Z',
  },
  {
    id: '4',
    email: 'lisa@example.com',
    name: 'Lisa Mueller',
    avatar: null,
    status: 'expired',
    plan: null,
    sessions: 12,
    joinedAt: '2024-10-10T14:00:00Z',
    lastActiveAt: '2024-11-15T16:00:00Z',
  },
  {
    id: '5',
    email: 'jan@example.com',
    name: 'Jan Fischer',
    avatar: null,
    status: 'trial',
    plan: null,
    sessions: 2,
    joinedAt: '2024-12-07T09:00:00Z',
    lastActiveAt: '2024-12-08T10:00:00Z',
  },
]

export async function GET(request: NextRequest) {
  try {
    // Verify authentication
    const { userId } = await auth()

    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    // Parse query parameters
    const { searchParams } = new URL(request.url)
    const page = parseInt(searchParams.get('page') || '1')
    const limit = parseInt(searchParams.get('limit') || '10')
    const search = searchParams.get('search') || ''
    const status = searchParams.get('status') || ''

    // Filter users
    let filteredUsers = mockUsers

    if (search) {
      const searchLower = search.toLowerCase()
      filteredUsers = filteredUsers.filter(
        (user) =>
          user.email.toLowerCase().includes(searchLower) ||
          user.name?.toLowerCase().includes(searchLower)
      )
    }

    if (status && status !== 'all') {
      filteredUsers = filteredUsers.filter((user) => user.status === status)
    }

    // Paginate
    const total = filteredUsers.length
    const totalPages = Math.ceil(total / limit)
    const startIndex = (page - 1) * limit
    const paginatedUsers = filteredUsers.slice(startIndex, startIndex + limit)

    return NextResponse.json({
      users: paginatedUsers,
      pagination: {
        page,
        limit,
        total,
        totalPages,
      },
    })
  } catch (error) {
    console.error('Failed to fetch users:', error)
    return NextResponse.json(
      { error: 'Failed to fetch users' },
      { status: 500 }
    )
  }
}
