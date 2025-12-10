/**
 * Stripe Configuration
 * Central configuration for Stripe integration
 *
 * ============================================================
 * STRIPE PRODUCT SETUP GUIDE
 * ============================================================
 *
 * STEP 1: Create Products in Stripe Dashboard
 * --------------------------------------------
 * Go to: https://dashboard.stripe.com/products
 *
 * Product 1: NoBlaze Monthly
 * - Name: "NoBlaze Monthly"
 * - Description: "Monthly subscription to NoBlaze - Quit cannabis with better alternatives"
 * - Pricing: EUR 3.99 recurring monthly
 * - Trial: 7 days free trial
 *
 * Product 2: NoBlaze Annual
 * - Name: "NoBlaze Annual"
 * - Description: "Annual subscription to NoBlaze - Save 18% vs monthly"
 * - Pricing: EUR 39.00 recurring yearly
 * - Trial: 7 days free trial
 *
 * STEP 2: Configure Trial Period
 * ------------------------------
 * For each price, enable "Free trial" and set to 7 days:
 * - Go to the price details
 * - Under "Free trial", enter "7" days
 * - This ensures all new subscriptions get a 7-day trial
 *
 * STEP 3: Copy Price IDs
 * ----------------------
 * After creating the products, copy the price_xxx IDs:
 * - Monthly price ID: starts with "price_"
 * - Annual price ID: starts with "price_"
 * Add these to your .env file as:
 * - EXPO_PUBLIC_STRIPE_PRICE_MONTHLY=price_xxx
 * - EXPO_PUBLIC_STRIPE_PRICE_ANNUAL=price_xxx
 *
 * STEP 4: Configure Customer Portal
 * ----------------------------------
 * Go to: https://dashboard.stripe.com/settings/billing/portal
 * - Enable "Allow customers to update their payment methods"
 * - Enable "Allow customers to cancel subscriptions"
 * - Set "When subscription is cancelled, subscription ends" to "At end of billing period"
 * - Copy the Portal Configuration ID (bpc_xxx)
 * - Add to .env as EXPO_PUBLIC_STRIPE_PORTAL_CONFIG_ID
 *
 * STEP 5: Set Up Webhooks
 * -----------------------
 * Go to: https://dashboard.stripe.com/webhooks
 * - Add endpoint: https://your-domain.com/api/stripe/webhook
 * - Select events:
 *   - checkout.session.completed
 *   - customer.subscription.updated
 *   - customer.subscription.deleted
 *   - invoice.paid
 *   - invoice.payment_failed
 * - Copy the signing secret (whsec_xxx)
 * - Add to .env as STRIPE_WEBHOOK_SECRET
 *
 * STEP 6: Enable Test Mode for Development
 * ----------------------------------------
 * - Use test API keys (pk_test_xxx, sk_test_xxx) during development
 * - Test card numbers: 4242424242424242 (success), 4000000000000002 (declined)
 * - Switch to live keys (pk_live_xxx, sk_live_xxx) for production
 *
 * ============================================================
 */

// Stripe API keys from environment
export const STRIPE_PUBLISHABLE_KEY =
  process.env.EXPO_PUBLIC_STRIPE_PUBLISHABLE_KEY || ''
export const STRIPE_SECRET_KEY = process.env.STRIPE_SECRET_KEY || ''

// Product Price IDs - configure in Stripe Dashboard
export const STRIPE_PRICES = {
  monthly: process.env.EXPO_PUBLIC_STRIPE_PRICE_MONTHLY || 'price_monthly',
  annual: process.env.EXPO_PUBLIC_STRIPE_PRICE_ANNUAL || 'price_annual',
} as const

// Product display information
export const PRODUCTS = {
  monthly: {
    id: 'noblaze_monthly',
    priceId: STRIPE_PRICES.monthly,
    name: 'NoBlaze Monthly',
    price: 3.99, // EUR 3.99 per month
    currency: 'EUR',
    interval: 'month' as const,
    intervalCount: 1,
    features: [
      'unlimited_sessions',
      'breathwork_tool',
      'mood_tracking',
      'progress_stats',
    ],
  },
  annual: {
    id: 'noblaze_annual',
    priceId: STRIPE_PRICES.annual,
    name: 'NoBlaze Annual',
    price: 39.0, // EUR 39 per year (18% savings vs monthly)
    currency: 'EUR',
    interval: 'year' as const,
    intervalCount: 1,
    discount: 18, // 18% savings compared to monthly (12 * 3.99 = 47.88, save ~8.88)
    features: [
      'unlimited_sessions',
      'breathwork_tool',
      'mood_tracking',
      'progress_stats',
      'priority_support',
    ],
  },
} as const

// Trial configuration
export const TRIAL_CONFIG = {
  durationDays: 7, // 7-day free trial with FULL access
  fullAccess: true, // Users get full access during trial (no feature gating)
} as const

// Stripe Customer Portal URL
// Replace with your actual portal configuration ID from Stripe Dashboard
export const STRIPE_PORTAL_CONFIG_ID =
  process.env.EXPO_PUBLIC_STRIPE_PORTAL_CONFIG_ID || ''

// Webhook configuration
export const STRIPE_WEBHOOK_SECRET = process.env.STRIPE_WEBHOOK_SECRET || ''

// Webhook events we handle
export const HANDLED_WEBHOOK_EVENTS = [
  'checkout.session.completed', // New subscription created
  'customer.subscription.updated', // Subscription renewed, cancelled, or modified
  'customer.subscription.deleted', // Subscription fully ended
  'invoice.paid', // Successful payment
  'invoice.payment_failed', // Failed payment (may need user action)
] as const

// App URLs for redirects
export const APP_URLS = {
  // Deep links for mobile app
  success: 'noblaze://subscription/success',
  cancel: 'noblaze://subscription/cancel',
  // Web fallbacks
  successWeb: process.env.EXPO_PUBLIC_APP_URL
    ? `${process.env.EXPO_PUBLIC_APP_URL}/subscription/success`
    : 'https://noblaze.app/subscription/success',
  cancelWeb: process.env.EXPO_PUBLIC_APP_URL
    ? `${process.env.EXPO_PUBLIC_APP_URL}/subscription/cancel`
    : 'https://noblaze.app/subscription/cancel',
} as const

/**
 * Validate Stripe configuration
 * Call this on app startup to ensure Stripe is properly configured
 */
export function validateStripeConfig(): {
  isValid: boolean
  errors: string[]
  warnings: string[]
} {
  const errors: string[] = []
  const warnings: string[] = []

  // Required for payments
  if (!STRIPE_PUBLISHABLE_KEY) {
    errors.push('Missing EXPO_PUBLIC_STRIPE_PUBLISHABLE_KEY')
  }

  // Check for default/placeholder values
  if (!STRIPE_PRICES.monthly || STRIPE_PRICES.monthly === 'price_monthly') {
    warnings.push(
      'EXPO_PUBLIC_STRIPE_PRICE_MONTHLY is not configured - using placeholder'
    )
  }

  if (!STRIPE_PRICES.annual || STRIPE_PRICES.annual === 'price_annual') {
    warnings.push(
      'EXPO_PUBLIC_STRIPE_PRICE_ANNUAL is not configured - using placeholder'
    )
  }

  if (!STRIPE_PORTAL_CONFIG_ID) {
    warnings.push(
      'EXPO_PUBLIC_STRIPE_PORTAL_CONFIG_ID is not set - customer portal will not work'
    )
  }

  return {
    isValid: errors.length === 0,
    errors,
    warnings,
  }
}

/**
 * Format price for display
 * @param amount - Price amount (e.g., 3.99)
 * @param currency - Currency code (default: EUR)
 * @param locale - Locale for formatting (default: de-DE)
 * @returns Formatted price string (e.g., "3,99 EUR")
 */
export function formatPrice(
  amount: number,
  currency: string = 'EUR',
  locale: string = 'de-DE'
): string {
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount)
}

/**
 * Get the monthly equivalent price for comparison
 * @param price - Total price
 * @param interval - 'month' or 'year'
 * @returns Monthly equivalent price
 */
export function getMonthlyEquivalent(
  price: number,
  interval: 'month' | 'year'
): number {
  if (interval === 'month') return price
  return price / 12
}

/**
 * Calculate savings percentage for annual plan
 * @returns Savings percentage (e.g., 18 for 18%)
 */
export function calculateAnnualSavings(): number {
  const monthlyAnnualized = PRODUCTS.monthly.price * 12
  const annualPrice = PRODUCTS.annual.price
  const savings = ((monthlyAnnualized - annualPrice) / monthlyAnnualized) * 100
  return Math.round(savings)
}

export type ProductId = keyof typeof PRODUCTS
export type Product = (typeof PRODUCTS)[ProductId]
