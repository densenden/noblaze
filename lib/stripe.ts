/**
 * Stripe Configuration & Constants
 * Shared between native and web implementations
 */

// Environment variables
export const STRIPE_PUBLISHABLE_KEY =
  process.env.EXPO_PUBLIC_STRIPE_PUBLISHABLE_KEY || ''

// Product IDs
export type ProductId = 'monthly' | 'annual'

export interface Product {
  id: ProductId
  name: string
  priceId: string
  amount: number // in cents
  currency: 'eur'
  interval: 'month' | 'year'
  trialDays: number
}

// Product configuration - update priceIds with your Stripe dashboard values
export const PRODUCTS: Record<ProductId, Product> = {
  monthly: {
    id: 'monthly',
    name: 'NoBlaze Monthly',
    priceId: process.env.EXPO_PUBLIC_STRIPE_MONTHLY_PRICE_ID || 'price_monthly',
    amount: 399, // €3.99
    currency: 'eur',
    interval: 'month',
    trialDays: 7,
  },
  annual: {
    id: 'annual',
    name: 'NoBlaze Annual',
    priceId: process.env.EXPO_PUBLIC_STRIPE_ANNUAL_PRICE_ID || 'price_annual',
    amount: 3900, // €39.00
    currency: 'eur',
    interval: 'year',
    trialDays: 7,
  },
}

// Subscription statuses
export type SubscriptionStatus =
  | 'trial'
  | 'active'
  | 'cancelled'
  | 'expired'
  | 'none'

/**
 * Calculate trial end date from start date
 */
export function calculateTrialEndDate(trialStartDate: Date): Date {
  const endDate = new Date(trialStartDate)
  endDate.setDate(endDate.getDate() + 7)
  return endDate
}

/**
 * Check if trial is still active
 */
export function isTrialActive(trialStartDate: Date | null): boolean {
  if (!trialStartDate) return false
  const endDate = calculateTrialEndDate(trialStartDate)
  return new Date() < endDate
}

/**
 * Get days remaining in trial
 */
export function getTrialDaysRemaining(trialStartDate: Date | null): number {
  if (!trialStartDate) return 0
  const endDate = calculateTrialEndDate(trialStartDate)
  const now = new Date()
  const diff = endDate.getTime() - now.getTime()
  return Math.max(0, Math.ceil(diff / (1000 * 60 * 60 * 24)))
}

/**
 * Validate Stripe configuration
 */
export function validateStripeConfig(): {
  isValid: boolean
  errors: string[]
  warnings: string[]
} {
  const errors: string[] = []
  const warnings: string[] = []

  if (!STRIPE_PUBLISHABLE_KEY) {
    errors.push('EXPO_PUBLIC_STRIPE_PUBLISHABLE_KEY is not set')
  } else if (!STRIPE_PUBLISHABLE_KEY.startsWith('pk_')) {
    errors.push('STRIPE_PUBLISHABLE_KEY should start with pk_')
  }

  if (!process.env.EXPO_PUBLIC_STRIPE_MONTHLY_PRICE_ID) {
    warnings.push('EXPO_PUBLIC_STRIPE_MONTHLY_PRICE_ID not set, using placeholder')
  }

  if (!process.env.EXPO_PUBLIC_STRIPE_ANNUAL_PRICE_ID) {
    warnings.push('EXPO_PUBLIC_STRIPE_ANNUAL_PRICE_ID not set, using placeholder')
  }

  return {
    isValid: errors.length === 0,
    errors,
    warnings,
  }
}

/**
 * Format price for display
 */
export function formatPrice(amount: number, currency: string = 'eur'): string {
  return new Intl.NumberFormat('de-DE', {
    style: 'currency',
    currency: currency.toUpperCase(),
  }).format(amount / 100)
}
