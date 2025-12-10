/**
 * Onboarding Context
 * Manages state across the 4-screen onboarding flow
 */

import React, { createContext, useContext, useState, useCallback } from 'react'
import { UserSituation } from '@/lib/supabase'

export type ConsumptionTime = 'MORNING' | 'AFTERNOON' | 'EVENING' | 'NIGHT' | 'WEEKEND'
export type PriorityGoal = 'FOCUS' | 'RELAXATION' | 'SLEEP' | 'STRESS'

interface OnboardingState {
  /** Current step (1-4) */
  currentStep: number
  /** User's situation selection (quit/reduce/curious) */
  situation: UserSituation | null
  /** Selected consumption times */
  consumptionTimes: ConsumptionTime[]
  /** Selected priority goals */
  priorityGoals: PriorityGoal[]
  /** Whether onboarding is complete */
  isComplete: boolean
}

interface OnboardingContextValue extends OnboardingState {
  /** Move to next step */
  nextStep: () => void
  /** Move to previous step */
  prevStep: () => void
  /** Set situation selection */
  setSituation: (situation: UserSituation) => void
  /** Toggle consumption time selection */
  toggleConsumptionTime: (time: ConsumptionTime) => void
  /** Toggle priority goal selection */
  togglePriorityGoal: (goal: PriorityGoal) => void
  /** Check if can proceed from current step */
  canProceed: () => boolean
  /** Mark onboarding as complete */
  completeOnboarding: () => void
  /** Reset onboarding state */
  resetOnboarding: () => void
  /** Get all preferences for saving */
  getPreferences: () => {
    situation: UserSituation | null
    consumption_times: string[]
    priority_goals: string[]
  }
}

const initialState: OnboardingState = {
  currentStep: 1,
  situation: null,
  consumptionTimes: [],
  priorityGoals: [],
  isComplete: false,
}

const OnboardingContext = createContext<OnboardingContextValue | undefined>(undefined)

interface OnboardingProviderProps {
  children: React.ReactNode
}

export function OnboardingProvider({ children }: OnboardingProviderProps) {
  const [state, setState] = useState<OnboardingState>(initialState)

  const nextStep = useCallback(() => {
    setState((prev) => ({
      ...prev,
      currentStep: Math.min(prev.currentStep + 1, 4),
    }))
  }, [])

  const prevStep = useCallback(() => {
    setState((prev) => ({
      ...prev,
      currentStep: Math.max(prev.currentStep - 1, 1),
    }))
  }, [])

  const setSituation = useCallback((situation: UserSituation) => {
    setState((prev) => ({
      ...prev,
      situation,
    }))
  }, [])

  const toggleConsumptionTime = useCallback((time: ConsumptionTime) => {
    setState((prev) => {
      const times = prev.consumptionTimes.includes(time)
        ? prev.consumptionTimes.filter((t) => t !== time)
        : [...prev.consumptionTimes, time]
      return { ...prev, consumptionTimes: times }
    })
  }, [])

  const togglePriorityGoal = useCallback((goal: PriorityGoal) => {
    setState((prev) => {
      const goals = prev.priorityGoals.includes(goal)
        ? prev.priorityGoals.filter((g) => g !== goal)
        : [...prev.priorityGoals, goal]
      return { ...prev, priorityGoals: goals }
    })
  }, [])

  const canProceed = useCallback(() => {
    switch (state.currentStep) {
      case 1:
        // Welcome screen - always can proceed
        return true
      case 2:
        // Situation screen - must select one option
        return state.situation !== null
      case 3:
        // Consumption times - optional, can proceed with empty
        return true
      case 4:
        // Priority goals - optional, can proceed with empty
        return true
      default:
        return false
    }
  }, [state.currentStep, state.situation])

  const completeOnboarding = useCallback(() => {
    setState((prev) => ({
      ...prev,
      isComplete: true,
    }))
  }, [])

  const resetOnboarding = useCallback(() => {
    setState(initialState)
  }, [])

  const getPreferences = useCallback(() => {
    return {
      situation: state.situation,
      consumption_times: state.consumptionTimes,
      priority_goals: state.priorityGoals,
    }
  }, [state.situation, state.consumptionTimes, state.priorityGoals])

  const value: OnboardingContextValue = {
    ...state,
    nextStep,
    prevStep,
    setSituation,
    toggleConsumptionTime,
    togglePriorityGoal,
    canProceed,
    completeOnboarding,
    resetOnboarding,
    getPreferences,
  }

  return (
    <OnboardingContext.Provider value={value}>
      {children}
    </OnboardingContext.Provider>
  )
}

/**
 * Hook to access onboarding context
 * Must be used within an OnboardingProvider
 */
export function useOnboarding(): OnboardingContextValue {
  const context = useContext(OnboardingContext)
  if (context === undefined) {
    throw new Error('useOnboarding must be used within an OnboardingProvider')
  }
  return context
}

export { OnboardingContext }
