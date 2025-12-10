/**
 * Subscription product configuration for NoBlaze
 *
 * Product IDs must match those configured in:
 * - App Store Connect (iOS)
 * - Google Play Console (Android)
 * - Stripe Dashboard (Web)
 */

/**
 * App Store / Google Play product identifiers
 */
export const SUBSCRIPTION_PRODUCTS = {
  /** Monthly subscription - EUR 3.99/month */
  MONTHLY: 'noblaze.premium.monthly',
  /** Annual subscription - EUR 39/year (18% savings) */
  YEARLY: 'noblaze.premium.yearly',
} as const

export type SubscriptionProductId =
  (typeof SUBSCRIPTION_PRODUCTS)[keyof typeof SUBSCRIPTION_PRODUCTS]

/**
 * Subscription pricing information for display
 */
export const SUBSCRIPTION_PRICES = {
  MONTHLY: {
    amount: 3.99,
    currency: 'EUR',
    period: 'month',
    periodLabel: {
      de: 'pro Monat',
      en: 'per month',
    },
  },
  YEARLY: {
    amount: 39,
    currency: 'EUR',
    period: 'year',
    periodLabel: {
      de: 'pro Jahr',
      en: 'per year',
    },
    monthlyEquivalent: 3.25, // 39 / 12
    savingsPercent: 18,
  },
} as const

/**
 * Trial and grace period configuration
 */
export const SUBSCRIPTION_CONFIG = {
  /** Free trial duration in days */
  TRIAL_DURATION_DAYS: 7,
  /** Billing grace period in days (for failed payments) */
  GRACE_PERIOD_DAYS: 16,
} as const

/**
 * Subscription status enum matching database values
 */
export enum SubscriptionStatus {
  /** User is in free trial period */
  TRIAL = 'TRIAL',
  /** Active paid subscription */
  ACTIVE = 'ACTIVE',
  /** Payment failed, in grace period */
  PAST_DUE = 'PAST_DUE',
  /** User cancelled, access until period end */
  CANCELLED = 'CANCELLED',
  /** Subscription expired, no access */
  EXPIRED = 'EXPIRED',
  /** Initial purchase incomplete */
  INCOMPLETE = 'INCOMPLETE',
}

/**
 * Stripe price IDs for web checkout
 * These should match the prices created in Stripe Dashboard
 */
export const STRIPE_PRICE_IDS = {
  MONTHLY: process.env.EXPO_PUBLIC_STRIPE_PRICE_MONTHLY ?? '',
  YEARLY: process.env.EXPO_PUBLIC_STRIPE_PRICE_YEARLY ?? '',
} as const

/**
 * Feature flags for premium features
 * Used to gate content for non-subscribers
 */
export const PREMIUM_FEATURES = {
  /** Maximum SOS uses per day for free tier (0 = unlimited) */
  FREE_SOS_LIMIT: 0, // Currently unlimited during trial
  /** Session categories available for free tier */
  FREE_CATEGORIES: ['BREATH', 'YOGA', 'MIND', 'SLEEP', 'CREATE'],
  /** Whether breathwork is premium-only */
  BREATHWORK_PREMIUM_ONLY: false,
  /** Whether tracking is premium-only */
  TRACKING_PREMIUM_ONLY: false,
} as const

/**
 * Check if a user has active subscription access
 */
export function hasActiveSubscription(status: SubscriptionStatus): boolean {
  return [
    SubscriptionStatus.TRIAL,
    SubscriptionStatus.ACTIVE,
    SubscriptionStatus.PAST_DUE, // Still has access during grace period
    SubscriptionStatus.CANCELLED, // Still has access until period end
  ].includes(status)
}

/**
 * Check if a user's subscription has fully expired
 */
export function isSubscriptionExpired(status: SubscriptionStatus): boolean {
  return status === SubscriptionStatus.EXPIRED
}

/**
 * Get display text for subscription status
 */
export function getSubscriptionStatusText(
  status: SubscriptionStatus,
  language: 'de' | 'en' = 'en'
): string {
  const texts: Record<SubscriptionStatus, { de: string; en: string }> = {
    [SubscriptionStatus.TRIAL]: {
      de: 'Kostenlose Testphase',
      en: 'Free Trial',
    },
    [SubscriptionStatus.ACTIVE]: {
      de: 'Premium aktiv',
      en: 'Premium Active',
    },
    [SubscriptionStatus.PAST_DUE]: {
      de: 'Zahlung ausstehend',
      en: 'Payment Due',
    },
    [SubscriptionStatus.CANCELLED]: {
      de: 'Gekuendigt',
      en: 'Cancelled',
    },
    [SubscriptionStatus.EXPIRED]: {
      de: 'Abgelaufen',
      en: 'Expired',
    },
    [SubscriptionStatus.INCOMPLETE]: {
      de: 'Unvollstaendig',
      en: 'Incomplete',
    },
  }

  return texts[status][language]
}

/**
 * Calculate days remaining in trial
 */
export function getTrialDaysRemaining(trialStartDate: Date): number {
  const now = new Date()
  const trialEnd = new Date(trialStartDate)
  trialEnd.setDate(trialEnd.getDate() + SUBSCRIPTION_CONFIG.TRIAL_DURATION_DAYS)

  const diffTime = trialEnd.getTime() - now.getTime()
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))

  return Math.max(0, diffDays)
}

/**
 * Check if trial has expired
 */
export function isTrialExpired(trialStartDate: Date): boolean {
  return getTrialDaysRemaining(trialStartDate) <= 0
}
