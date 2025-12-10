/**
 * Stripe API Functions
 * Server-side functions for Stripe integration
 *
 * Note: For React Native, most Stripe operations require a backend.
 * These functions are designed to be called from API routes or Edge Functions.
 */

import { supabase, type SubscriptionStatus } from '@/lib/supabase'
import {
  STRIPE_PRICES,
  APP_URLS,
  TRIAL_CONFIG,
  type ProductId,
} from './config'

/**
 * Create a Stripe Checkout Session
 * This should be called from an API route, not directly from the client
 */
export interface CreateCheckoutSessionParams {
  userId: string
  email: string
  priceId: ProductId
  clerkId: string
}

export interface CheckoutSessionResponse {
  sessionId: string
  url: string
}

/**
 * Create checkout session request body
 */
export function buildCheckoutSessionRequest(
  params: CreateCheckoutSessionParams
): Record<string, unknown> {
  const { userId, email, priceId, clerkId } = params

  const stripePriceId =
    priceId === 'monthly' ? STRIPE_PRICES.monthly : STRIPE_PRICES.annual

  return {
    mode: 'subscription',
    payment_method_types: ['card'],
    line_items: [
      {
        price: stripePriceId,
        quantity: 1,
      },
    ],
    customer_email: email,
    client_reference_id: userId,
    metadata: {
      user_id: userId,
      clerk_id: clerkId,
      price_type: priceId,
    },
    subscription_data: {
      trial_period_days: TRIAL_CONFIG.durationDays,
      metadata: {
        user_id: userId,
        clerk_id: clerkId,
      },
    },
    success_url: `${APP_URLS.successWeb}?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: APP_URLS.cancelWeb,
    allow_promotion_codes: true,
  }
}

/**
 * Create portal session request body
 */
export function buildPortalSessionRequest(
  customerId: string,
  returnUrl: string
): Record<string, unknown> {
  return {
    customer: customerId,
    return_url: returnUrl,
  }
}

/**
 * Update user subscription status in Supabase
 */
export async function updateUserSubscription(
  clerkId: string,
  data: {
    subscription_status: SubscriptionStatus
    subscription_end_date?: string | null
    stripe_customer_id?: string
  }
): Promise<{ success: boolean; error?: string }> {
  try {
    const { error } = await supabase
      .from('users')
      .update({
        subscription_status: data.subscription_status,
        subscription_end_date: data.subscription_end_date || null,
        // Note: stripe_customer_id column needs to be added to schema
        updated_at: new Date().toISOString(),
      } as Record<string, unknown>)
      .eq('clerk_id', clerkId)

    if (error) {
      console.error('Failed to update subscription:', error)
      return { success: false, error: error.message }
    }

    return { success: true }
  } catch (err) {
    console.error('Error updating subscription:', err)
    return {
      success: false,
      error: err instanceof Error ? err.message : 'Unknown error',
    }
  }
}

/**
 * Handle Stripe webhook events
 * Process subscription lifecycle events
 */
export type WebhookEventType =
  | 'checkout.session.completed'
  | 'customer.subscription.updated'
  | 'customer.subscription.deleted'
  | 'invoice.paid'
  | 'invoice.payment_failed'

export interface WebhookEventData {
  type: WebhookEventType
  data: {
    object: Record<string, unknown>
  }
}

export interface WebhookResult {
  success: boolean
  action?: string
  error?: string
}

/**
 * Process webhook event and return update data
 */
export function processWebhookEvent(event: WebhookEventData): {
  clerkId: string | null
  updates: {
    subscription_status: SubscriptionStatus
    subscription_end_date: string | null
  } | null
} {
  const obj = event.data.object

  // Extract clerk_id from metadata
  const metadata = obj.metadata as Record<string, string> | undefined
  const clerkId = metadata?.clerk_id || null

  switch (event.type) {
    case 'checkout.session.completed': {
      // New subscription created
      return {
        clerkId,
        updates: {
          subscription_status: 'ACTIVE',
          subscription_end_date: null, // Will be set by subscription.updated event
        },
      }
    }

    case 'customer.subscription.updated': {
      const subscription = obj as Record<string, unknown>
      const cancelAtPeriodEnd = subscription.cancel_at_period_end as boolean
      const currentPeriodEnd = subscription.current_period_end as number

      return {
        clerkId,
        updates: {
          subscription_status: cancelAtPeriodEnd ? 'CANCELLED' : 'ACTIVE',
          subscription_end_date: currentPeriodEnd
            ? new Date(currentPeriodEnd * 1000).toISOString()
            : null,
        },
      }
    }

    case 'customer.subscription.deleted': {
      // Subscription ended
      return {
        clerkId,
        updates: {
          subscription_status: 'EXPIRED',
          subscription_end_date: null,
        },
      }
    }

    case 'invoice.payment_failed': {
      // Payment failed - could transition to past_due or cancelled
      // For now, we keep the subscription active but log the failure
      console.warn('Invoice payment failed for:', clerkId)
      return { clerkId: null, updates: null }
    }

    case 'invoice.paid': {
      // Payment successful - subscription continues
      return { clerkId: null, updates: null }
    }

    default:
      return { clerkId: null, updates: null }
  }
}

/**
 * Handle webhook event and update database
 */
export async function handleWebhookEvent(
  event: WebhookEventData
): Promise<WebhookResult> {
  try {
    const { clerkId, updates } = processWebhookEvent(event)

    if (!clerkId || !updates) {
      return {
        success: true,
        action: 'no_update_needed',
      }
    }

    const result = await updateUserSubscription(clerkId, updates)

    if (!result.success) {
      return {
        success: false,
        error: result.error,
      }
    }

    return {
      success: true,
      action: `updated_to_${updates.subscription_status}`,
    }
  } catch (err) {
    console.error('Webhook handler error:', err)
    return {
      success: false,
      error: err instanceof Error ? err.message : 'Unknown error',
    }
  }
}

/**
 * Check if user can access premium features
 */
export function canAccessPremiumFeatures(
  subscriptionStatus: SubscriptionStatus,
  trialStartDate: string | null,
  subscriptionEndDate: string | null
): boolean {
  const now = new Date()

  switch (subscriptionStatus) {
    case 'ACTIVE':
      return true

    case 'TRIAL': {
      if (!trialStartDate) return false
      const trialEnd = new Date(trialStartDate)
      trialEnd.setDate(trialEnd.getDate() + TRIAL_CONFIG.durationDays)
      return now < trialEnd
    }

    case 'CANCELLED': {
      // Cancelled but still within subscription period
      if (subscriptionEndDate) {
        return now < new Date(subscriptionEndDate)
      }
      return false
    }

    case 'EXPIRED':
    default:
      return false
  }
}
