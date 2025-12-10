/**
 * useSubscription Hook
 * Manages subscription state and provides access control utilities
 *
 * Features:
 * - Check current subscription status
 * - Calculate trial days remaining (trial_end = trial_start + 7 days)
 * - Determine if user can access premium features
 * - Provide paywall trigger logic
 * - Gate features and show paywall if expired
 */

import { useCallback, useMemo } from 'react'
import { useQuery, useQueryClient } from '@tanstack/react-query'
import { Linking, Alert } from 'react-native'
import { useRouter } from 'expo-router'
import { useTranslation } from 'react-i18next'
import { supabase, type SubscriptionStatus } from '@/lib/supabase'
import { useAuth } from '@/lib/auth'
import {
  TRIAL_CONFIG,
  PRODUCTS,
  STRIPE_PORTAL_CONFIG_ID,
  formatPrice,
  type ProductId,
} from '@/lib/stripe'

// Types
export interface SubscriptionState {
  status: SubscriptionStatus
  trialStartDate: string | null
  trialEndDate: Date | null
  subscriptionEndDate: string | null
  daysRemaining: number
  canAccessFeatures: boolean
  isLoading: boolean
}

export interface SubscriptionActions {
  showPaywall: () => void
  refreshSubscription: () => Promise<void>
  openCustomerPortal: () => Promise<void>
}

export interface UseSubscriptionReturn extends SubscriptionState, SubscriptionActions {
  // Computed display values
  statusLabel: string
  statusDetail: string
  // Utility for gating features
  gateFeature: (onAccess: () => void) => void
  // Product info for paywall
  products: typeof PRODUCTS
  formatPrice: typeof formatPrice
}

/**
 * Calculate trial end date from start date
 * trial_end = trial_start + 7 days
 */
function calculateTrialEndDate(trialStartDate: string | null): Date | null {
  if (!trialStartDate) return null

  const startDate = new Date(trialStartDate)
  const endDate = new Date(startDate)
  endDate.setDate(endDate.getDate() + TRIAL_CONFIG.durationDays)

  return endDate
}

/**
 * Calculate remaining days in trial or subscription
 * Returns 0 if expired
 */
function calculateDaysRemaining(
  status: SubscriptionStatus,
  trialStartDate: string | null,
  subscriptionEndDate: string | null
): number {
  const now = new Date()

  if (status === 'TRIAL' && trialStartDate) {
    const trialEnd = calculateTrialEndDate(trialStartDate)
    if (!trialEnd) return 0

    const diffTime = trialEnd.getTime() - now.getTime()
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
    return Math.max(0, diffDays)
  }

  if ((status === 'ACTIVE' || status === 'CANCELLED') && subscriptionEndDate) {
    const endDate = new Date(subscriptionEndDate)
    const diffTime = endDate.getTime() - now.getTime()
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
    return Math.max(0, diffDays)
  }

  return 0
}

/**
 * Determine if user can access premium features
 * - ACTIVE: always has access
 * - TRIAL: has access if days remaining > 0
 * - CANCELLED: has access until subscription_end_date
 * - EXPIRED: no access
 */
function canAccessFeatures(
  status: SubscriptionStatus,
  daysRemaining: number
): boolean {
  switch (status) {
    case 'ACTIVE':
      return true
    case 'TRIAL':
      return daysRemaining > 0
    case 'CANCELLED':
      return daysRemaining > 0 // Still has access until end date
    case 'EXPIRED':
    default:
      return false
  }
}

/**
 * Fetch subscription data from Supabase
 */
async function fetchSubscriptionData(clerkId: string) {
  const { data, error } = await supabase
    .from('users')
    .select('subscription_status, trial_start_date, subscription_end_date')
    .eq('clerk_id', clerkId)
    .single()

  if (error) {
    console.error('Error fetching subscription data:', error)
    throw error
  }

  return data as {
    subscription_status: SubscriptionStatus
    trial_start_date: string | null
    subscription_end_date: string | null
  }
}

/**
 * Custom hook for subscription management
 */
export function useSubscription(): UseSubscriptionReturn {
  const { t } = useTranslation()
  const { user, isSignedIn } = useAuth()
  const router = useRouter()
  const queryClient = useQueryClient()

  // Fetch subscription data
  const { data, isLoading, refetch } = useQuery({
    queryKey: ['subscription', user?.clerkId],
    queryFn: () => {
      if (!user?.clerkId) {
        throw new Error('No user ID')
      }
      return fetchSubscriptionData(user.clerkId)
    },
    enabled: isSignedIn && !!user?.clerkId,
    staleTime: 1000 * 60 * 2, // 2 minutes
    refetchOnWindowFocus: true,
    retry: 2,
  })

  // Calculate derived values
  const status: SubscriptionStatus = data?.subscription_status || 'TRIAL'
  const trialStartDate = data?.trial_start_date || null
  const subscriptionEndDate = data?.subscription_end_date || null
  const trialEndDate = calculateTrialEndDate(trialStartDate)
  const daysRemaining = calculateDaysRemaining(
    status,
    trialStartDate,
    subscriptionEndDate
  )
  const hasAccess = canAccessFeatures(status, daysRemaining)

  // Status label for display
  const statusLabel = useMemo(() => {
    switch (status) {
      case 'ACTIVE':
        return t('settings.subscription.active')
      case 'TRIAL':
        if (daysRemaining > 0) {
          return t('settings.subscription.trial')
        }
        return t('settings.subscription.expired')
      case 'CANCELLED':
        return t('settings.subscription.cancelled')
      case 'EXPIRED':
        return t('settings.subscription.expired')
      default:
        return status
    }
  }, [status, daysRemaining, t])

  // Status detail for display
  const statusDetail = useMemo(() => {
    switch (status) {
      case 'ACTIVE':
        if (subscriptionEndDate) {
          return t('settings.subscription.activeUntil', {
            date: new Date(subscriptionEndDate).toLocaleDateString(),
          })
        }
        return ''
      case 'TRIAL':
        if (daysRemaining > 0) {
          return t('settings.subscription.trialDays', { days: daysRemaining })
        }
        return ''
      case 'CANCELLED':
        if (daysRemaining > 0 && subscriptionEndDate) {
          return t('settings.subscription.activeUntil', {
            date: new Date(subscriptionEndDate).toLocaleDateString(),
          })
        }
        return ''
      case 'EXPIRED':
      default:
        return ''
    }
  }, [status, daysRemaining, subscriptionEndDate, t])

  // Navigate to paywall screen
  const showPaywall = useCallback(() => {
    router.push('/paywall' as `/${string}`)
  }, [router])

  // Refresh subscription data
  const refreshSubscription = useCallback(async () => {
    await refetch()
    // Also invalidate home data which depends on subscription
    queryClient.invalidateQueries({ queryKey: ['homeData'] })
  }, [refetch, queryClient])

  // Open Stripe Customer Portal
  const openCustomerPortal = useCallback(async () => {
    try {
      // Build portal URL using configuration ID
      const portalUrl = STRIPE_PORTAL_CONFIG_ID
        ? `https://billing.stripe.com/p/login/${STRIPE_PORTAL_CONFIG_ID}`
        : 'https://billing.stripe.com'

      const canOpen = await Linking.canOpenURL(portalUrl)
      if (canOpen) {
        await Linking.openURL(portalUrl)
      } else {
        Alert.alert(
          t('common.error'),
          t('errors.generic')
        )
      }
    } catch (error) {
      console.error('Error opening customer portal:', error)
      Alert.alert(t('common.error'), t('errors.generic'))
    }
  }, [t])

  /**
   * Gate a feature - only executes callback if user has access
   * Shows paywall if access is denied
   */
  const gateFeature = useCallback(
    (onAccess: () => void) => {
      if (hasAccess) {
        onAccess()
      } else {
        showPaywall()
      }
    },
    [hasAccess, showPaywall]
  )

  return {
    // State
    status,
    trialStartDate,
    trialEndDate,
    subscriptionEndDate,
    daysRemaining,
    canAccessFeatures: hasAccess,
    isLoading,
    // Display
    statusLabel,
    statusDetail,
    // Actions
    showPaywall,
    refreshSubscription,
    openCustomerPortal,
    gateFeature,
    // Products for paywall
    products: PRODUCTS,
    formatPrice,
  }
}

/**
 * Hook to check feature access and redirect to paywall if needed
 * Use this to gate premium features throughout the app
 *
 * @example
 * const { isAuthorized, checkAccess } = useRequireSubscription()
 *
 * // In a component:
 * const handleStartSession = () => {
 *   if (!checkAccess()) return // Will redirect to paywall
 *   // Continue with session...
 * }
 */
export function useRequireSubscription(): {
  isAuthorized: boolean
  isLoading: boolean
  checkAccess: () => boolean
} {
  const { canAccessFeatures, isLoading, showPaywall } = useSubscription()

  const checkAccess = useCallback(() => {
    if (!canAccessFeatures) {
      showPaywall()
      return false
    }
    return true
  }, [canAccessFeatures, showPaywall])

  return {
    isAuthorized: canAccessFeatures,
    isLoading,
    checkAccess,
  }
}

export default useSubscription
