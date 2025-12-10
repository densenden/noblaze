/**
 * Application constants
 */

// Re-export theme constants
export {
  COLORS,
  SPACING,
  BORDER_RADIUS,
  FONT_FAMILY,
  FONT_SIZE,
  FONT_WEIGHT,
  LINE_HEIGHT,
  BUTTON_SIZES,
  SLIDER_CONFIG,
  ANIMATION,
  THEME_STORAGE_KEY,
  DEFAULT_THEME,
} from './theme'
export type { ThemeMode } from './theme'

// Re-export synthwave color constants
export {
  SYNTHWAVE_COLORS,
  GLOW_PRESETS,
  CHROMATIC_OFFSETS,
  SCAN_LINE_PRESETS,
  GRADIENT_STOPS,
} from './colors'
export type {
  SynthwaveColor,
  GlowPreset,
  ChromaticOffset,
  ScanLinePreset,
  GradientPreset,
} from './colors'

/**
 * Session types matching database enum
 */
export const SESSION_TYPES = {
  YOGA: 'YOGA',
  BREATH: 'BREATH',
  MIND: 'MIND',
  SLEEP: 'SLEEP',
  CREATE: 'CREATE',
} as const

/**
 * Supported languages
 */
export const LANGUAGES = {
  DE: 'de',
  EN: 'en',
} as const

/**
 * Subscription status enum
 */
export const SUBSCRIPTION_STATUS = {
  TRIAL: 'trial',
  ACTIVE: 'active',
  CANCELLED: 'cancelled',
  EXPIRED: 'expired',
} as const

/**
 * Trial duration in days
 */
export const TRIAL_DURATION_DAYS = 7

/**
 * API configuration
 */
export const API_CONFIG = {
  timeout: 30000,
  retries: 3,
} as const

/**
 * Border radius scale (legacy alias)
 */
export { BORDER_RADIUS as RADIUS } from './theme'
