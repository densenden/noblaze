/**
 * Stripe Context - Web Implementation
 * Provides Stripe functionality for web platform
 *
 * Uses @stripe/stripe-js for web-based payments
 */

import {
  createContext,
  useContext,
  useCallback,
  useState,
  useEffect,
  type ReactNode,
} from 'react'
import { loadStripe, type Stripe } from '@stripe/stripe-js'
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

/**
 * Stripe Provider Component for Web
 */
interface StripeProviderProps {
  children: ReactNode
}

export function StripeProvider({ children }: StripeProviderProps) {
  const { user } = useAuth()
  const [stripe, setStripe] = useState<Stripe | null>(null)
  const [isProcessing, setIsProcessing] = useState(false)
  const [isConfigured, setIsConfigured] = useState(false)
  const [selectedPriceId, setSelectedPriceId] = useState<ProductId | null>(null)

  // Load Stripe on mount
  useEffect(() => {
    if (STRIPE_PUBLISHABLE_KEY) {
      loadStripe(STRIPE_PUBLISHABLE_KEY).then(setStripe)
    }
  }, [])

  const config = validateStripeConfig()

  if (!config.isValid && typeof window !== 'undefined') {
    console.warn('Stripe configuration errors:', config.errors)
  }

  /**
   * Initialize payment for a specific product
   * On web, we prepare for redirect to Stripe Checkout
   */
  const initializePayment = useCallback(
    async (priceId: ProductId): Promise<boolean> => {
      if (!user?.email || !user?.clerkId) {
        alert('Please sign in to continue')
        return false
      }

      if (!stripe) {
        alert('Stripe is not loaded yet. Please try again.')
        return false
      }

      setSelectedPriceId(priceId)
      setIsConfigured(true)
      return true
    },
    [user, stripe]
  )

  /**
   * Present checkout - redirects to Stripe Checkout on web
   */
  const presentCheckout = useCallback(async (): Promise<{
    success: boolean
    error?: string
  }> => {
    if (!isConfigured || !selectedPriceId || !stripe) {
      return { success: false, error: 'Payment not initialized' }
    }

    setIsProcessing(true)

    try {
      const product = PRODUCTS[selectedPriceId]

      // In production, you would:
      // 1. Call your backend to create a Checkout Session
      // 2. Get the sessionId back
      // 3. Redirect to Stripe Checkout

      // For now, show a message about web implementation
      console.log('Web checkout for:', product.name, product.priceId)

      // Example of how Stripe Checkout redirect would work:
      // const { error } = await stripe.redirectToCheckout({
      //   sessionId: sessionIdFromBackend,
      // })

      // Mock success for development
      alert(
        `Web checkout would redirect to Stripe for: ${product.name}\n\nPrice: €${(product.amount / 100).toFixed(2)}/${product.interval}`
      )

      return { success: true }
    } catch (error) {
      console.error('Web checkout error:', error)
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Payment failed',
      }
    } finally {
      setIsProcessing(false)
      setIsConfigured(false)
      setSelectedPriceId(null)
    }
  }, [isConfigured, selectedPriceId, stripe])

  // If no publishable key, provide mock context
  if (!STRIPE_PUBLISHABLE_KEY) {
    if (typeof window !== 'undefined') {
      console.warn(
        'Stripe not configured. Payment features will be disabled.'
      )
    }

    const mockValue: StripeContextValue = {
      isConfigured: false,
      isProcessing: false,
      initializePayment: async () => {
        alert(
          'Stripe not configured. Please add EXPO_PUBLIC_STRIPE_PUBLISHABLE_KEY to your .env file'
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
