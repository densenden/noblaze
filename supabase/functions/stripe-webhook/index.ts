/**
 * Stripe Webhook Handler - Supabase Edge Function
 *
 * This Edge Function handles Stripe webhook events and updates
 * user subscription status in the database.
 *
 * DEPLOYMENT:
 * 1. Install Supabase CLI: npm install -g supabase
 * 2. Login: supabase login
 * 3. Link project: supabase link --project-ref YOUR_PROJECT_REF
 * 4. Deploy: supabase functions deploy stripe-webhook
 * 5. Set secrets:
 *    supabase secrets set STRIPE_SECRET_KEY=sk_xxx
 *    supabase secrets set STRIPE_WEBHOOK_SECRET=whsec_xxx
 *
 * STRIPE WEBHOOK SETUP:
 * 1. Go to https://dashboard.stripe.com/webhooks
 * 2. Add endpoint: https://YOUR_PROJECT_REF.supabase.co/functions/v1/stripe-webhook
 * 3. Select events:
 *    - checkout.session.completed
 *    - customer.subscription.updated
 *    - customer.subscription.deleted
 *    - invoice.paid
 *    - invoice.payment_failed
 * 4. Copy the webhook signing secret to STRIPE_WEBHOOK_SECRET
 */

import { serve } from 'https://deno.land/std@0.168.0/http/server.ts'
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2'
import Stripe from 'https://esm.sh/stripe@13?target=deno'

// Types
interface WebhookSubscriptionData {
  subscription_status: 'TRIAL' | 'ACTIVE' | 'CANCELLED' | 'EXPIRED'
  subscription_end_date: string | null
  stripe_customer_id?: string
}

// Initialize Stripe
const stripe = new Stripe(Deno.env.get('STRIPE_SECRET_KEY') || '', {
  apiVersion: '2023-10-16',
  httpClient: Stripe.createFetchHttpClient(),
})

// Initialize Supabase client
const supabaseUrl = Deno.env.get('SUPABASE_URL') || ''
const supabaseServiceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') || ''

const supabase = createClient(supabaseUrl, supabaseServiceKey)

// Webhook secret for verification
const webhookSecret = Deno.env.get('STRIPE_WEBHOOK_SECRET') || ''

/**
 * Extract clerk_id from Stripe metadata
 */
function extractClerkId(
  metadata: Record<string, string> | null | undefined
): string | null {
  return metadata?.clerk_id || null
}

/**
 * Process checkout.session.completed event
 * Activates subscription after successful payment
 */
async function handleCheckoutCompleted(
  session: Stripe.Checkout.Session
): Promise<{ success: boolean; error?: string }> {
  const clerkId = extractClerkId(session.metadata as Record<string, string>)

  if (!clerkId) {
    console.error('No clerk_id in session metadata')
    return { success: false, error: 'No clerk_id in metadata' }
  }

  const updateData: WebhookSubscriptionData = {
    subscription_status: 'ACTIVE',
    subscription_end_date: null,
    stripe_customer_id: session.customer as string,
  }

  const { error } = await supabase
    .from('users')
    .update({
      ...updateData,
      updated_at: new Date().toISOString(),
    })
    .eq('clerk_id', clerkId)

  if (error) {
    console.error('Error updating user:', error)
    return { success: false, error: error.message }
  }

  console.log(`Subscription activated for user: ${clerkId}`)
  return { success: true }
}

/**
 * Process customer.subscription.updated event
 * Updates subscription status and end date
 */
async function handleSubscriptionUpdated(
  subscription: Stripe.Subscription
): Promise<{ success: boolean; error?: string }> {
  const clerkId = extractClerkId(
    subscription.metadata as Record<string, string>
  )

  if (!clerkId) {
    console.error('No clerk_id in subscription metadata')
    return { success: false, error: 'No clerk_id in metadata' }
  }

  const cancelAtPeriodEnd = subscription.cancel_at_period_end
  const currentPeriodEnd = subscription.current_period_end

  const updateData: WebhookSubscriptionData = {
    subscription_status: cancelAtPeriodEnd ? 'CANCELLED' : 'ACTIVE',
    subscription_end_date: new Date(currentPeriodEnd * 1000).toISOString(),
    stripe_customer_id: subscription.customer as string,
  }

  const { error } = await supabase
    .from('users')
    .update({
      ...updateData,
      updated_at: new Date().toISOString(),
    })
    .eq('clerk_id', clerkId)

  if (error) {
    console.error('Error updating subscription:', error)
    return { success: false, error: error.message }
  }

  console.log(`Subscription updated for user: ${clerkId}`)
  return { success: true }
}

/**
 * Process customer.subscription.deleted event
 * Marks subscription as expired
 */
async function handleSubscriptionDeleted(
  subscription: Stripe.Subscription
): Promise<{ success: boolean; error?: string }> {
  const clerkId = extractClerkId(
    subscription.metadata as Record<string, string>
  )

  if (!clerkId) {
    console.error('No clerk_id in subscription metadata')
    return { success: false, error: 'No clerk_id in metadata' }
  }

  const { error } = await supabase
    .from('users')
    .update({
      subscription_status: 'EXPIRED',
      subscription_end_date: null,
      updated_at: new Date().toISOString(),
    })
    .eq('clerk_id', clerkId)

  if (error) {
    console.error('Error expiring subscription:', error)
    return { success: false, error: error.message }
  }

  console.log(`Subscription expired for user: ${clerkId}`)
  return { success: true }
}

/**
 * Process invoice.payment_failed event
 * Logs payment failure (could trigger user notification)
 */
async function handleInvoicePaymentFailed(
  invoice: Stripe.Invoice
): Promise<{ success: boolean; error?: string }> {
  const customerId = invoice.customer as string

  console.warn(`Payment failed for customer: ${customerId}`)

  // In production, you might want to:
  // 1. Send an email notification to the user
  // 2. Update a payment_status field
  // 3. Start a grace period countdown

  return { success: true }
}

/**
 * Main webhook handler
 */
serve(async (req) => {
  const signature = req.headers.get('stripe-signature')

  if (!signature) {
    return new Response('Missing stripe-signature header', { status: 400 })
  }

  try {
    const body = await req.text()

    // Verify webhook signature
    let event: Stripe.Event

    try {
      event = stripe.webhooks.constructEvent(body, signature, webhookSecret)
    } catch (err) {
      console.error('Webhook signature verification failed:', err)
      return new Response('Webhook signature verification failed', {
        status: 400,
      })
    }

    console.log(`Processing webhook event: ${event.type}`)

    // Handle different event types
    let result: { success: boolean; error?: string }

    switch (event.type) {
      case 'checkout.session.completed':
        result = await handleCheckoutCompleted(
          event.data.object as Stripe.Checkout.Session
        )
        break

      case 'customer.subscription.updated':
        result = await handleSubscriptionUpdated(
          event.data.object as Stripe.Subscription
        )
        break

      case 'customer.subscription.deleted':
        result = await handleSubscriptionDeleted(
          event.data.object as Stripe.Subscription
        )
        break

      case 'invoice.payment_failed':
        result = await handleInvoicePaymentFailed(
          event.data.object as Stripe.Invoice
        )
        break

      case 'invoice.paid':
        // Payment successful - usually handled by subscription.updated
        console.log('Invoice paid:', event.data.object.id)
        result = { success: true }
        break

      default:
        console.log(`Unhandled event type: ${event.type}`)
        result = { success: true }
    }

    if (!result.success) {
      console.error('Webhook processing failed:', result.error)
      return new Response(JSON.stringify({ error: result.error }), {
        status: 500,
        headers: { 'Content-Type': 'application/json' },
      })
    }

    return new Response(JSON.stringify({ received: true }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    })
  } catch (err) {
    console.error('Webhook error:', err)
    return new Response(
      JSON.stringify({
        error: err instanceof Error ? err.message : 'Unknown error',
      }),
      {
        status: 500,
        headers: { 'Content-Type': 'application/json' },
      }
    )
  }
})
