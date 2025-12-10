/**
 * Theme Context
 * Provides theme state and toggle functionality across the app
 */

import React, { createContext, useContext, useEffect, useState, useCallback } from 'react'
import { useColorScheme } from 'react-native'
import AsyncStorage from '@react-native-async-storage/async-storage'
import { ThemeMode, THEME_STORAGE_KEY, DEFAULT_THEME, COLORS } from '@/constants/theme'

// Re-export ThemeMode for convenience
export type { ThemeMode }

interface ResolvedColors {
  /** Resolved background color */
  background: string
  /** Resolved surface color */
  surface: string
  /** Resolved alternate surface color */
  surfaceAlt: string
  /** Resolved primary text color */
  textPrimary: string
  /** Resolved secondary text color */
  textSecondary: string
  /** Resolved border color */
  borderColor: string
  /** Accent colors */
  accent: typeof COLORS.accent
  /** Success color */
  success: string
  /** Error color */
  error: string
  /** Warning color */
  warning: string
}

interface ThemeContextValue {
  /** Current active theme mode */
  themeMode: ThemeMode
  /** Resolved theme (dark or light) based on mode and system preference */
  resolvedTheme: 'dark' | 'light'
  /** Whether the current resolved theme is dark */
  isDark: boolean
  /** Set theme mode (dark, light, or system) */
  setThemeMode: (mode: ThemeMode) => Promise<void>
  /** Toggle between dark and light (ignores system) */
  toggleTheme: () => Promise<void>
  /** Theme colors based on resolved theme */
  colors: ResolvedColors
  /** Loading state while initializing from storage */
  isLoading: boolean
}

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined)

interface ThemeProviderProps {
  children: React.ReactNode
}

export function ThemeProvider({ children }: ThemeProviderProps) {
  const systemColorScheme = useColorScheme()
  const [themeMode, setThemeModeState] = useState<ThemeMode>(DEFAULT_THEME)
  const [isLoading, setIsLoading] = useState(true)

  // Load saved theme preference on mount
  useEffect(() => {
    const loadThemePreference = async () => {
      try {
        const savedTheme = await AsyncStorage.getItem(THEME_STORAGE_KEY)
        if (savedTheme && ['dark', 'light', 'system'].includes(savedTheme)) {
          setThemeModeState(savedTheme as ThemeMode)
        }
      } catch (error) {
        console.warn('Failed to load theme preference:', error)
      } finally {
        setIsLoading(false)
      }
    }

    loadThemePreference()
  }, [])

  // Resolve theme based on mode and system preference
  const resolvedTheme: 'dark' | 'light' =
    themeMode === 'system' ? (systemColorScheme ?? 'dark') : themeMode

  const isDark = resolvedTheme === 'dark'

  // Set theme mode and persist to storage
  const setThemeMode = useCallback(async (mode: ThemeMode) => {
    try {
      await AsyncStorage.setItem(THEME_STORAGE_KEY, mode)
      setThemeModeState(mode)
    } catch (error) {
      console.warn('Failed to save theme preference:', error)
    }
  }, [])

  // Toggle between dark and light
  const toggleTheme = useCallback(async () => {
    const newMode: ThemeMode = isDark ? 'light' : 'dark'
    await setThemeMode(newMode)
  }, [isDark, setThemeMode])

  // Get resolved colors based on current theme
  const colors: ResolvedColors = {
    background: isDark ? COLORS.background.dark : COLORS.background.light,
    surface: isDark ? COLORS.surface.dark : COLORS.surface.light,
    surfaceAlt: isDark ? COLORS.surface.darkAlt : COLORS.surface.lightAlt,
    textPrimary: isDark ? COLORS.text.primary.dark : COLORS.text.primary.light,
    textSecondary: isDark ? COLORS.text.secondary.dark : COLORS.text.secondary.light,
    borderColor: isDark ? COLORS.border.dark : COLORS.border.light,
    accent: COLORS.accent,
    success: COLORS.success,
    error: COLORS.error,
    warning: COLORS.warning,
  }

  const value: ThemeContextValue = {
    themeMode,
    resolvedTheme,
    isDark,
    setThemeMode,
    toggleTheme,
    colors,
    isLoading,
  }

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
}

/**
 * Hook to access theme context
 * Must be used within a ThemeProvider
 */
export function useTheme(): ThemeContextValue {
  const context = useContext(ThemeContext)
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider')
  }
  return context
}

export { ThemeContext }
