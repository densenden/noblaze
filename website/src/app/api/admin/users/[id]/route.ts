/**
 * Admin User Detail API Routes
 * GET    /api/admin/users/[id] - Single user detail
 * PATCH  /api/admin/users/[id] - Update user
 * DELETE /api/admin/users/[id] - Delete user (GDPR)
 */

import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@clerk/nextjs/server'

// Mock user data for MVP
const mockUser = {
  id: '1',
  email: 'max@example.com',
  name: 'Max Mustermann',
  avatar: null,
  status: 'active',
  plan: 'monthly',
  language: 'de',
  trialStartDate: '2024-11-08T00:00:00Z',
  trialEndDate: '2024-11-15T00:00:00Z',
  subscriptionStartDate: '2024-11-15T00:00:00Z',
  subscriptionEndDate: null,
  joinedAt: '2024-11-08T10:00:00Z',
  lastActiveAt: '2024-12-08T14:30:00Z',
  totalSessions: 24,
  favoriteCategory: 'Breath',
  stripeCustomerId: 'cus_Abc123',
}

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { userId } = await auth()
    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { id } = await params

    // In production, fetch from database
    // For MVP, return mock data
    if (id === '1') {
      return NextResponse.json({ user: mockUser })
    }

    return NextResponse.json({ error: 'User not found' }, { status: 404 })
  } catch (error) {
    console.error('Failed to fetch user:', error)
    return NextResponse.json(
      { error: 'Failed to fetch user' },
      { status: 500 }
    )
  }
}

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { userId } = await auth()
    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { id } = await params
    const body = await request.json()

    // In production, update in database
    console.log(`Updating user ${id}:`, body)

    return NextResponse.json({
      success: true,
      message: 'User updated successfully',
    })
  } catch (error) {
    console.error('Failed to update user:', error)
    return NextResponse.json(
      { error: 'Failed to update user' },
      { status: 500 }
    )
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { userId } = await auth()
    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { id } = await params

    // In production:
    // 1. Cancel Stripe subscription
    // 2. Delete from Clerk
    // 3. Delete all user data from database
    // 4. Log the deletion for GDPR compliance
    console.log(`Deleting user ${id} (GDPR request)`)

    return NextResponse.json({
      success: true,
      message: 'User deleted successfully',
    })
  } catch (error) {
    console.error('Failed to delete user:', error)
    return NextResponse.json(
      { error: 'Failed to delete user' },
      { status: 500 }
    )
  }
}
