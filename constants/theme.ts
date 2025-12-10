/**
 * NoBlaze Design System Theme Constants
 * Central source of truth for colors, spacing, typography
 */

export const COLORS = {
  // Background colors
  background: {
    dark: '#0A0A0A',
    light: '#F5F5F5',
  },
  // Surface colors (cards, elevated elements)
  surface: {
    dark: '#1A1A1A',
    darkAlt: '#2A2A2A',
    light: '#FFFFFF',
    lightAlt: '#E5E5E5',
  },
  // Accent colors
  accent: {
    primary: '#D4A853',       // Gold - primary brand color
    primaryLight: '#E5B75F',  // Lighter gold for hover/active states
    secondary: '#C97B4A',     // Terracotta - secondary accent
  },
  // Text colors
  text: {
    primary: {
      dark: '#FFFFFF',
      light: '#000000',
    },
    secondary: {
      dark: '#888888',
      light: '#666666',
    },
  },
  // Status colors
  success: '#4CAF50',
  error: '#F44336',
  warning: '#FF9800',
  // Border colors
  border: {
    dark: 'rgba(255,255,255,0.1)',
    light: 'rgba(0,0,0,0.1)',
  },
} as const

export const SPACING = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  '2xl': 48,
  '3xl': 64,
} as const

export const BORDER_RADIUS = {
  sm: 8,
  md: 12,
  lg: 16,
  full: 9999,
} as const

export const FONT_FAMILY = {
  regular: 'Inter',
  medium: 'Inter-Medium',
  semibold: 'Inter-SemiBold',
  bold: 'Inter-Bold',
} as const

export const FONT_SIZE = {
  display: 40,
  displaySm: 32,
  h1: 28,
  h2: 22,
  h3: 18,
  body: 16,
  caption: 14,
  small: 12,
} as const

export const FONT_WEIGHT = {
  regular: '400',
  medium: '500',
  semibold: '600',
  bold: '700',
} as const

export const LINE_HEIGHT = {
  display: 1.1,
  h1: 1.2,
  h2: 1.3,
  h3: 1.4,
  body: 1.5,
  caption: 1.4,
  small: 1.3,
} as const

// Button size configurations
export const BUTTON_SIZES = {
  sm: {
    height: 32,
    paddingHorizontal: 12,
    fontSize: 14,
  },
  md: {
    height: 44,
    paddingHorizontal: 16,
    fontSize: 16,
  },
  lg: {
    height: 52,
    paddingHorizontal: 24,
    fontSize: 18,
  },
} as const

// Slider configurations
export const SLIDER_CONFIG = {
  height: 4,
  thumbSize: 20,
  trackBorderRadius: 2,
} as const

// Animation durations
export const ANIMATION = {
  fast: 150,
  normal: 250,
  slow: 400,
} as const

// Theme preference options
export type ThemeMode = 'dark' | 'light' | 'system'

export const THEME_STORAGE_KEY = 'theme-preference'

export const DEFAULT_THEME: ThemeMode = 'dark'
