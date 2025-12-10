/**
 * Stripe Context - Native Implementation
 * Provides Stripe SDK configuration and payment functionality for iOS/Android
 *
 * Uses @stripe/stripe-react-native for native payment sheets
 */

import {
  createContext,
  useContext,
  useCallback,
  useState,
  type ReactNode,
} from 'react'
import { Alert, Platform } from 'react-native'
import {
  StripeProvider as NativeStripeProvider,
  useStripe,
  initPaymentSheet,
  presentPaymentSheet,
} from '@stripe/stripe-react-native'
import { useAuth } from '@/lib/auth'
import {
  STRIPE_PUBLISHABLE_KEY,
  PRODUCTS,
  validateStripeConfig,
  type ProductId,
} from '@/lib/stripe'

// Context value type
export interface StripeContextValue {
  isConfigured: boolean
  isProcessing: boolean
  initializePayment: (priceId: ProductId) => Promise<boolean>
  presentCheckout: () => Promise<{ success: boolean; error?: string }>
}

const StripeContext = createContext<StripeContextValue | null>(null)

// Environment-based configuration
const MERCHANT_DISPLAY_NAME = 'NoBlaze'

/**
 * Inner component that uses Stripe hooks
 * Must be rendered within NativeStripeProvider
 */
function StripeContextProvider({ children }: { children: ReactNode }) {
  const { user } = useAuth()
  const stripe = useStripe()
  const [isProcessing, setIsProcessing] = useState(false)
  const [isConfigured, setIsConfigured] = useState(false)

  /**
   * Initialize payment sheet for a specific product
   */
  const initializePayment = useCallback(
    async (priceId: ProductId): Promise<boolean> => {
      if (!user?.email || !user?.clerkId) {
        Alert.alert('Error', 'Please sign in to continue')
        return false
      }

      setIsProcessing(true)

      try {
        const product = PRODUCTS[priceId]

        const { error } = await initPaymentSheet({
          merchantDisplayName: MERCHANT_DISPLAY_NAME,
          allowsDelayedPaymentMethods: true,
          defaultBillingDetails: {
            email: user.email,
          },
          returnURL: 'noblaze://subscription/success',
          applePay: Platform.OS === 'ios' ? {
            merchantCountryCode: 'DE',
          } : undefined,
          googlePay: Platform.OS === 'android' ? {
            merchantCountryCode: 'DE',
            testEnv: __DEV__,
          } : undefined,
        })

        if (error) {
          console.error('Payment sheet init error:', error)
          Alert.alert('Setup Error', error.message)
          return false
        }

        setIsConfigured(true)
        return true
      } catch (error) {
        console.error('Payment initialization error:', error)
        Alert.alert(
          'Error',
          'Failed to initialize payment. Please try again.'
        )
        return false
      } finally {
        setIsProcessing(false)
      }
    },
    [user]
  )

  /**
   * Present the payment sheet to complete checkout
   */
  const presentCheckout = useCallback(async (): Promise<{
    success: boolean
    error?: string
  }> => {
    if (!isConfigured) {
      return { success: false, error: 'Payment not initialized' }
    }

    setIsProcessing(true)

    try {
      const { error } = await presentPaymentSheet()

      if (error) {
        if (error.code === 'Canceled') {
          return { success: false, error: 'cancelled' }
        }
        console.error('Payment sheet error:', error)
        return { success: false, error: error.message }
      }

      return { success: true }
    } catch (error) {
      console.error('Payment presentation error:', error)
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Payment failed',
      }
    } finally {
      setIsProcessing(false)
      setIsConfigured(false)
    }
  }, [isConfigured])

  const value: StripeContextValue = {
    isConfigured,
    isProcessing,
    initializePayment,
    presentCheckout,
  }

  return (
    <StripeContext.Provider value={value}>{children}</StripeContext.Provider>
  )
}

/**
 * Stripe Provider Component
 */
interface StripeProviderProps {
  children: ReactNode
}

export function StripeProvider({ children }: StripeProviderProps) {
  const config = validateStripeConfig()

  if (!config.isValid && __DEV__) {
    console.warn('Stripe configuration errors:', config.errors)
  }

  if (!STRIPE_PUBLISHABLE_KEY) {
    if (__DEV__) {
      console.warn(
        'Stripe not configured. Payment features will be disabled.'
      )
    }

    const mockValue: StripeContextValue = {
      isConfigured: false,
      isProcessing: false,
      initializePayment: async () => {
        Alert.alert(
          'Stripe Not Configured',
          'Please add EXPO_PUBLIC_STRIPE_PUBLISHABLE_KEY to your .env file'
        )
        return false
      },
      presentCheckout: async () => ({
        success: false,
        error: 'Stripe not configured',
      }),
    }

    return (
      <StripeContext.Provider value={mockValue}>
        {children}
      </StripeContext.Provider>
    )
  }

  return (
    <NativeStripeProvider
      publishableKey={STRIPE_PUBLISHABLE_KEY}
      merchantIdentifier="merchant.app.noblaze"
      urlScheme="noblaze"
    >
      <StripeContextProvider>{children}</StripeContextProvider>
    </NativeStripeProvider>
  )
}

/**
 * Hook to access Stripe payment functionality
 */
export function usePayment(): StripeContextValue {
  const context = useContext(StripeContext)

  if (!context) {
    throw new Error('usePayment must be used within a StripeProvider')
  }

  return context
}

export default StripeContext
