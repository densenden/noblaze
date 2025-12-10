/**
 * Hooks barrel export
 * Centralized exports for all custom hooks
 */

// Theme hook - re-export from context
export { useTheme } from '@/contexts/theme-context'

// Language hook - re-export from use-language
export { useLanguage } from './use-language'
export type { Language } from './use-language'

// Auth hook - re-export from auth module for convenience
export { useAuth } from '../lib/auth'

// Home data hook
export { useHomeData, calculateTrialDaysRemaining } from './use-home-data'

// SOS recommendations hook
export { useSosRecommendations } from './use-sos-recommendations'
export type { SosSession } from './use-sos-recommendations'

// SOS context hook - re-export from context
export { useSos } from '@/contexts/sos-context'
export type { SosMood, SosTime } from '@/contexts/sos-context'

// Session hook
export { useSession, useSessionCompletion, extractYouTubeId, isYouTubeUrl } from './use-session'
export type { SessionData } from './use-session'

// Breathwork hook
export {
  useBreathwork,
  BREATHING_PATTERNS,
  getCycleDuration,
  getTotalDuration,
  getPhaseDuration,
  getNextPhase,
  calculateAnimationScale,
  calculateGlowIntensity,
} from './use-breathwork'
export type { BreathPhase, BreathingPattern, BreathingState } from './use-breathwork'

// Explore hook
export {
  useExploreSessions,
  useToggleFavorite,
  filterSessionsByTab,
  isTrialExpired,
} from './use-explore'
export type { ExploreTab, ExploreSession, SubscriptionData } from './use-explore'

// Journey hook
export {
  useJourneyData,
  useSaveReflection,
  getWeekStart,
} from './use-journey-data'
export type {
  UserSession,
  DailySessionCount,
  JourneyStats,
  MoodDataPoint,
  Reflection,
  JourneyData,
} from './use-journey-data'

// Subscription hook - gate features and show paywall if expired
export {
  useSubscription,
  useRequireSubscription,
} from './use-subscription'
export type {
  SubscriptionState,
  SubscriptionActions,
  UseSubscriptionReturn,
} from './use-subscription'

// Payment hook - Stripe integration
export { usePayment } from '@/contexts/stripe-context'
