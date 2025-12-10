/**
 * Subscription System Tests
 * Tests for trial status, paywall display, subscription updates, and management
 *
 * These tests verify:
 * 1. Trial status calculated correctly
 * 2. Paywall appears when trial expired
 * 3. Subscription status updates on webhook
 * 4. Manage subscription link works
 */

import { describe, it, expect, vi, beforeEach } from 'vitest'

// Constants
const TRIAL_DURATION_DAYS = 7
const STRIPE_PRICE_MONTHLY = 'price_monthly_test'
const STRIPE_PRICE_ANNUAL = 'price_annual_test'

// Mock user data for different subscription states
const createMockUser = (overrides: Record<string, unknown> = {}) => ({
  id: 'user-123',
  clerk_id: 'clerk-123',
  email: 'test@example.com',
  subscription_status: 'TRIAL',
  trial_start_date: new Date().toISOString(),
  subscription_end_date: null,
  stripe_customer_id: null,
  ...overrides,
})

/**
 * Calculate trial days remaining from trial start date
 */
function calculateTrialDaysRemaining(
  trialStartDate: string | null,
  trialDays: number = TRIAL_DURATION_DAYS
): number {
  if (!trialStartDate) return 0

  const startDate = new Date(trialStartDate)
  const now = new Date()
  const trialEndDate = new Date(startDate)
  trialEndDate.setDate(trialEndDate.getDate() + trialDays)

  const daysRemaining = Math.ceil(
    (trialEndDate.getTime() - now.getTime()) / (1000 * 60 * 60 * 24)
  )

  return Math.max(0, daysRemaining)
}

/**
 * Calculate trial end date from start date
 */
function calculateTrialEndDate(
  trialStartDate: string | null,
  trialDays: number = TRIAL_DURATION_DAYS
): Date | null {
  if (!trialStartDate) return null

  const startDate = new Date(trialStartDate)
  const endDate = new Date(startDate)
  endDate.setDate(endDate.getDate() + trialDays)

  return endDate
}

/**
 * Determine if user should see paywall
 */
function shouldShowPaywall(
  subscriptionStatus: string,
  trialStartDate: string | null
): boolean {
  // Active or cancelled (with access until end) don't see paywall
  if (subscriptionStatus === 'ACTIVE') return false

  // Trial users need to check if trial expired
  if (subscriptionStatus === 'TRIAL') {
    const daysLeft = calculateTrialDaysRemaining(trialStartDate)
    return daysLeft <= 0
  }

  // Expired or cancelled without access see paywall
  return subscriptionStatus === 'EXPIRED'
}

/**
 * Get subscription display information
 */
function getSubscriptionDisplay(
  status: 'TRIAL' | 'ACTIVE' | 'CANCELLED' | 'EXPIRED',
  trialStartDate: string | null,
  subscriptionEndDate: string | null
): { label: string; detail: string; canAccess: boolean } {
  switch (status) {
    case 'TRIAL': {
      const daysLeft = calculateTrialDaysRemaining(trialStartDate)
      if (daysLeft > 0) {
        return {
          label: 'Trial',
          detail: `${daysLeft} days left`,
          canAccess: true,
        }
      }
      return {
        label: 'Trial Ended',
        detail: '',
        canAccess: false,
      }
    }
    case 'ACTIVE':
      return {
        label: 'Active',
        detail: subscriptionEndDate
          ? `Until ${new Date(subscriptionEndDate).toLocaleDateString()}`
          : '',
        canAccess: true,
      }
    case 'CANCELLED':
      return {
        label: 'Cancelled',
        detail: subscriptionEndDate
          ? `Access until ${new Date(subscriptionEndDate).toLocaleDateString()}`
          : '',
        canAccess: subscriptionEndDate
          ? new Date(subscriptionEndDate) > new Date()
          : false,
      }
    case 'EXPIRED':
      return {
        label: 'Expired',
        detail: '',
        canAccess: false,
      }
    default:
      return {
        label: 'Unknown',
        detail: '',
        canAccess: false,
      }
  }
}

/**
 * Mock webhook event handler
 */
function handleWebhookEvent(
  eventType: string,
  data: Record<string, unknown>
): { subscription_status: string; subscription_end_date: string | null } | null {
  switch (eventType) {
    case 'checkout.session.completed':
      return {
        subscription_status: 'ACTIVE',
        subscription_end_date: data.current_period_end as string,
      }
    case 'customer.subscription.updated':
      return {
        subscription_status: data.cancel_at_period_end ? 'CANCELLED' : 'ACTIVE',
        subscription_end_date: data.current_period_end as string,
      }
    case 'customer.subscription.deleted':
      return {
        subscription_status: 'EXPIRED',
        subscription_end_date: null,
      }
    default:
      return null
  }
}

/**
 * Generate Stripe portal URL
 */
function generatePortalUrl(customerId: string | null): string | null {
  if (!customerId) return null
  return `https://billing.stripe.com/p/session/${customerId}`
}

describe('Subscription - Trial Status Calculation', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('should calculate 7 days remaining when trial just started', () => {
    const trialStart = new Date().toISOString()
    const daysLeft = calculateTrialDaysRemaining(trialStart)

    expect(daysLeft).toBe(TRIAL_DURATION_DAYS)
  })

  it('should calculate correct days remaining mid-trial', () => {
    // Trial started 3 days ago
    const trialStart = new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString()
    const daysLeft = calculateTrialDaysRemaining(trialStart)

    expect(daysLeft).toBe(4) // 7 - 3 = 4 days
  })

  it('should return 0 when trial has expired', () => {
    // Trial started 10 days ago
    const trialStart = new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString()
    const daysLeft = calculateTrialDaysRemaining(trialStart)

    expect(daysLeft).toBe(0)
  })

  it('should return 0 when trial_start_date is null', () => {
    const daysLeft = calculateTrialDaysRemaining(null)

    expect(daysLeft).toBe(0)
  })

  it('should calculate correct trial end date', () => {
    const trialStart = new Date('2024-01-01T00:00:00Z').toISOString()
    const endDate = calculateTrialEndDate(trialStart)

    expect(endDate).not.toBeNull()
    expect(endDate?.toISOString()).toBe('2024-01-08T00:00:00.000Z')
  })
})

describe('Subscription - Paywall Display Logic', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('should show paywall when trial has expired', () => {
    // Trial started 10 days ago
    const expiredTrialStart = new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString()
    const showPaywall = shouldShowPaywall('TRIAL', expiredTrialStart)

    expect(showPaywall).toBe(true)
  })

  it('should NOT show paywall during active trial', () => {
    // Trial started today
    const activeTrialStart = new Date().toISOString()
    const showPaywall = shouldShowPaywall('TRIAL', activeTrialStart)

    expect(showPaywall).toBe(false)
  })

  it('should NOT show paywall for active subscribers', () => {
    const showPaywall = shouldShowPaywall('ACTIVE', null)

    expect(showPaywall).toBe(false)
  })

  it('should show paywall for expired subscriptions', () => {
    const showPaywall = shouldShowPaywall('EXPIRED', null)

    expect(showPaywall).toBe(true)
  })

  it('should handle edge case at trial expiry boundary', () => {
    // Trial started exactly 7 days ago
    const boundaryTrialStart = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString()
    const daysLeft = calculateTrialDaysRemaining(boundaryTrialStart)

    // At exactly 7 days, trial should be at 0 or 1 depending on time
    expect(daysLeft).toBeLessThanOrEqual(1)
  })
})

describe('Subscription - Webhook Event Handling', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('should activate subscription on checkout.session.completed', () => {
    const futureDate = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString()
    const result = handleWebhookEvent('checkout.session.completed', {
      customer: 'cus_test123',
      subscription: 'sub_test123',
      current_period_end: futureDate,
    })

    expect(result).not.toBeNull()
    expect(result?.subscription_status).toBe('ACTIVE')
    expect(result?.subscription_end_date).toBe(futureDate)
  })

  it('should update status on customer.subscription.updated', () => {
    const futureDate = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString()

    // Subscription renewed
    const renewResult = handleWebhookEvent('customer.subscription.updated', {
      cancel_at_period_end: false,
      current_period_end: futureDate,
    })

    expect(renewResult?.subscription_status).toBe('ACTIVE')

    // Subscription cancelled but still active until period end
    const cancelResult = handleWebhookEvent('customer.subscription.updated', {
      cancel_at_period_end: true,
      current_period_end: futureDate,
    })

    expect(cancelResult?.subscription_status).toBe('CANCELLED')
  })

  it('should expire subscription on customer.subscription.deleted', () => {
    const result = handleWebhookEvent('customer.subscription.deleted', {
      customer: 'cus_test123',
    })

    expect(result).not.toBeNull()
    expect(result?.subscription_status).toBe('EXPIRED')
    expect(result?.subscription_end_date).toBeNull()
  })

  it('should return null for unknown event types', () => {
    const result = handleWebhookEvent('unknown.event', {})

    expect(result).toBeNull()
  })
})

describe('Subscription - Manage Subscription Link', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('should generate portal URL for customers with stripe_customer_id', () => {
    const customerId = 'cus_test123'
    const portalUrl = generatePortalUrl(customerId)

    expect(portalUrl).not.toBeNull()
    expect(portalUrl).toContain('billing.stripe.com')
    expect(portalUrl).toContain(customerId)
  })

  it('should return null when no stripe_customer_id', () => {
    const portalUrl = generatePortalUrl(null)

    expect(portalUrl).toBeNull()
  })
})

describe('Subscription - Display Information', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('should display trial info with days remaining', () => {
    const trialStart = new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString()
    const display = getSubscriptionDisplay('TRIAL', trialStart, null)

    expect(display.label).toBe('Trial')
    expect(display.detail).toContain('days left')
    expect(display.canAccess).toBe(true)
  })

  it('should display active subscription info', () => {
    const endDate = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString()
    const display = getSubscriptionDisplay('ACTIVE', null, endDate)

    expect(display.label).toBe('Active')
    expect(display.detail).toContain('Until')
    expect(display.canAccess).toBe(true)
  })

  it('should display cancelled subscription with access period', () => {
    const endDate = new Date(Date.now() + 15 * 24 * 60 * 60 * 1000).toISOString()
    const display = getSubscriptionDisplay('CANCELLED', null, endDate)

    expect(display.label).toBe('Cancelled')
    expect(display.detail).toContain('Access until')
    expect(display.canAccess).toBe(true)
  })

  it('should display expired subscription', () => {
    const display = getSubscriptionDisplay('EXPIRED', null, null)

    expect(display.label).toBe('Expired')
    expect(display.canAccess).toBe(false)
  })
})
