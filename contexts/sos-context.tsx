/**
 * SOS Flow Context
 * Manages state for the SOS craving intervention flow
 * Tracks mood selection, time selection, and provides recommendations
 */

import React, { createContext, useContext, useState, useCallback, ReactNode } from 'react'

// Mood options available in the SOS flow
export type SosMood = 'stressed' | 'empty' | 'sad' | 'irritable' | 'bored' | 'anxious'

// Time options available in the SOS flow
export type SosTime = 'short' | 'medium' | 'long'

// Time ranges in minutes
export const TIME_RANGES = {
  short: { min: 0, max: 5 },    // 3 min
  medium: { min: 5, max: 15 },  // 10 min
  long: { min: 15, max: 999 },  // 20+ min
} as const

// Mood to tag mapping for recommendation scoring
export const MOOD_TAG_MAP: Record<SosMood, string[]> = {
  stressed: ['calming', 'breath', 'relaxation', 'stress', 'grounding'],
  empty: ['energizing', 'creative', 'connection', 'uplifting'],
  sad: ['uplifting', 'gentle', 'comfort', 'soothing'],
  irritable: ['calming', 'breath', 'grounding', 'release'],
  bored: ['energizing', 'creative', 'focus', 'stimulating'],
  anxious: ['calming', 'breath', 'grounding', 'anxiety', 'soothing'],
}

interface SosContextValue {
  // State
  mood: SosMood | null
  time: SosTime | null

  // Setters
  setMood: (mood: SosMood) => void
  setTime: (time: SosTime) => void

  // Utilities
  canProceedToTime: () => boolean
  canProceedToRecommendations: () => boolean
  reset: () => void

  // Time range helpers
  getTimeRange: () => { min: number; max: number } | null
}

const SosContext = createContext<SosContextValue | null>(null)

interface SosProviderProps {
  children: ReactNode
}

/**
 * Provider component for SOS flow state
 * Wrap SOS route group with this provider
 */
export function SosProvider({ children }: SosProviderProps) {
  const [mood, setMoodState] = useState<SosMood | null>(null)
  const [time, setTimeState] = useState<SosTime | null>(null)

  const setMood = useCallback((newMood: SosMood) => {
    setMoodState(newMood)
  }, [])

  const setTime = useCallback((newTime: SosTime) => {
    setTimeState(newTime)
  }, [])

  const canProceedToTime = useCallback(() => {
    return mood !== null
  }, [mood])

  const canProceedToRecommendations = useCallback(() => {
    return mood !== null && time !== null
  }, [mood, time])

  const reset = useCallback(() => {
    setMoodState(null)
    setTimeState(null)
  }, [])

  const getTimeRange = useCallback(() => {
    if (!time) return null
    return TIME_RANGES[time]
  }, [time])

  const value: SosContextValue = {
    mood,
    time,
    setMood,
    setTime,
    canProceedToTime,
    canProceedToRecommendations,
    reset,
    getTimeRange,
  }

  return <SosContext.Provider value={value}>{children}</SosContext.Provider>
}

/**
 * Hook to access SOS flow context
 * Must be used within SosProvider
 */
export function useSos(): SosContextValue {
  const context = useContext(SosContext)

  if (!context) {
    throw new Error('useSos must be used within a SosProvider')
  }

  return context
}

export default SosProvider
