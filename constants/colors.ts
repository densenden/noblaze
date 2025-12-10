/**
 * NoBlaze Synthwave Color System
 * Extended color palette with synthwave/retro-futuristic aesthetic
 */

/**
 * Synthwave color palette for visual effects
 * Based on retro-futuristic aesthetic with neon accents
 */
export const SYNTHWAVE_COLORS = {
  /** Deep black for primary backgrounds */
  voidBlack: '#0A0A0A',
  /** Dark navy for secondary backgrounds */
  deepNavy: '#1A1A2E',
  /** Blue tone for gradient mid-tones */
  twilightBlue: '#16213E',
  /** Deep blue for gradient accents */
  oceanDeep: '#0F3460',
  /** Pink/red for horizon glow effects */
  sunsetPink: '#E94560',
  /** Bright cyan for neon accents */
  neonCyan: '#00FFFF',
  /** Bright magenta for neon accents */
  neonMagenta: '#FF00FF',
  /** Gold/amber for primary brand accent */
  warmGold: '#D4A853',
  /** Soft cream for highlights */
  softCream: '#FFE4A0',
  /** Orange for gradient bands */
  warmOrange: '#FFB347',
  /** Coral/red for gradient bands */
  warmCoral: '#FF6B6B',
  /** Teal for gradient bands */
  coolTeal: '#4ECDC4',
  /** Sky blue for gradient bands */
  skyBlue: '#45B7D1',
} as const

/**
 * Type for synthwave color keys
 */
export type SynthwaveColor = keyof typeof SYNTHWAVE_COLORS

/**
 * Glow effect presets for neon-style effects
 * Each preset defines the color and shadow layer configuration
 */
export const GLOW_PRESETS = {
  /** Gold/amber glow - primary brand accent */
  gold: {
    color: '#D4A853',
    layers: [10, 20, 40] as const,
    opacity: [0.5, 0.3, 0.1] as const,
  },
  /** Cyan glow - cool neon accent */
  cyan: {
    color: '#00FFFF',
    layers: [10, 20, 40] as const,
    opacity: [0.5, 0.3, 0.1] as const,
  },
  /** Magenta glow - warm neon accent */
  magenta: {
    color: '#FF00FF',
    layers: [10, 20, 40] as const,
    opacity: [0.5, 0.3, 0.1] as const,
  },
  /** Sunset glow - pink/red accent */
  sunset: {
    color: '#E94560',
    layers: [10, 20, 40] as const,
    opacity: [0.5, 0.3, 0.1] as const,
  },
} as const

/**
 * Type for glow preset keys
 */
export type GlowPreset = keyof typeof GLOW_PRESETS

/**
 * Chromatic aberration offsets for text effects
 * Used to create RGB color separation effect
 */
export const CHROMATIC_OFFSETS = {
  /** Small offset for subtle effect */
  small: 1,
  /** Medium offset for moderate effect */
  medium: 2,
  /** Large offset for prominent effect */
  large: 3,
} as const

/**
 * Type for chromatic offset keys
 */
export type ChromaticOffset = keyof typeof CHROMATIC_OFFSETS

/**
 * Scan line configuration presets
 */
export const SCAN_LINE_PRESETS = {
  /** Subtle scan lines - minimal visual impact */
  subtle: {
    spacing: 4,
    opacity: 0.2,
  },
  /** Default scan lines - balanced visibility */
  default: {
    spacing: 3,
    opacity: 0.3,
  },
  /** Bold scan lines - prominent effect */
  bold: {
    spacing: 2,
    opacity: 0.4,
  },
} as const

/**
 * Type for scan line preset keys
 */
export type ScanLinePreset = keyof typeof SCAN_LINE_PRESETS

/**
 * Gradient color stop definitions for background presets
 */
export const GRADIENT_STOPS = {
  /** Twilight sky gradient - dark to warm pink/sunset */
  twilightSky: [
    { offset: 0, color: '#0A0A0A' },
    { offset: 0.4, color: '#1A1A2E' },
    { offset: 0.6, color: '#16213E' },
    { offset: 0.8, color: '#0F3460' },
    { offset: 1, color: '#E94560' },
  ] as const,
  /** Rainbow band gradient - warm to cool spectrum */
  rainbowBand: [
    { offset: 0, color: '#FFE4A0' },
    { offset: 0.15, color: '#FFB347' },
    { offset: 0.3, color: '#FF6B6B' },
    { offset: 0.45, color: '#FF00FF' },
    { offset: 0.6, color: '#00FFFF' },
    { offset: 0.75, color: '#4ECDC4' },
    { offset: 1, color: '#45B7D1' },
  ] as const,
  /** Sunset gradient - warm amber to pink */
  sunset: [
    { offset: 0, color: '#0A0A0A' },
    { offset: 0.5, color: '#D4A853' },
    { offset: 1, color: '#E94560' },
  ] as const,
  /** Ocean deep gradient - dark to cyan */
  oceanDeep: [
    { offset: 0, color: '#0A0A0A' },
    { offset: 0.5, color: '#0F3460' },
    { offset: 1, color: '#00FFFF' },
  ] as const,
  /** Breathwork inhale - warm expanding energy */
  breathworkInhale: [
    { offset: 0, color: '#FFE4A0' },
    { offset: 0.3, color: '#FFB347' },
    { offset: 0.6, color: '#FF6B6B' },
    { offset: 1, color: '#D4A853' },
  ] as const,
  /** Breathwork exhale - cool calming tones */
  breathworkExhale: [
    { offset: 0, color: '#0F3460' },
    { offset: 0.5, color: '#00FFFF' },
    { offset: 1, color: '#45B7D1' },
  ] as const,
} as const

/**
 * Type for gradient stop keys
 */
export type GradientPreset = keyof typeof GRADIENT_STOPS
