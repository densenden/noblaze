/**
 * useBreathwork Hook
 * Breathing timing engine with state machine for breathwork sessions
 * Supports Box Breathing, 4-7-8, and Coherent Breathing patterns
 */

import { useState, useCallback, useRef, useEffect } from 'react'

// Breath phase types
export type BreathPhase = 'INHALE' | 'HOLD' | 'EXHALE' | 'REST'

// Breathing pattern definition
export interface BreathingPattern {
  id: string
  nameKey: string // Translation key
  descriptionKey: string // Translation key
  inhale: number // seconds
  hold: number // seconds
  exhale: number // seconds
  rest: number // seconds
  cycles: number // number of cycles
}

// Breathing state
export interface BreathingState {
  phase: BreathPhase
  cycleCount: number
  phaseTimeRemaining: number // seconds remaining in current phase
  totalTimeRemaining: number // seconds remaining in entire session
  isActive: boolean
  isComplete: boolean
  isPaused: boolean
}

// Available breathing patterns
export const BREATHING_PATTERNS: Record<string, BreathingPattern> = {
  box: {
    id: 'box',
    nameKey: 'breathwork.patterns.box.title',
    descriptionKey: 'breathwork.patterns.box.description',
    inhale: 4,
    hold: 4,
    exhale: 4,
    rest: 4,
    cycles: 6,
  },
  '478': {
    id: '478',
    nameKey: 'breathwork.patterns.478.title',
    descriptionKey: 'breathwork.patterns.478.description',
    inhale: 4,
    hold: 7,
    exhale: 8,
    rest: 0,
    cycles: 4,
  },
  coherent: {
    id: 'coherent',
    nameKey: 'breathwork.patterns.coherent.title',
    descriptionKey: 'breathwork.patterns.coherent.description',
    inhale: 5,
    hold: 0,
    exhale: 5,
    rest: 0,
    cycles: 12,
  },
}

// Get duration of a single cycle
export function getCycleDuration(pattern: BreathingPattern): number {
  return pattern.inhale + pattern.hold + pattern.exhale + pattern.rest
}

// Get total session duration
export function getTotalDuration(pattern: BreathingPattern): number {
  return getCycleDuration(pattern) * pattern.cycles
}

// Get duration for a specific phase
export function getPhaseDuration(phase: BreathPhase, pattern: BreathingPattern): number {
  switch (phase) {
    case 'INHALE':
      return pattern.inhale
    case 'HOLD':
      return pattern.hold
    case 'EXHALE':
      return pattern.exhale
    case 'REST':
      return pattern.rest
    default:
      return 0
  }
}

// Get next phase in sequence
export function getNextPhase(
  currentPhase: BreathPhase,
  pattern: BreathingPattern
): BreathPhase {
  switch (currentPhase) {
    case 'INHALE':
      return pattern.hold > 0 ? 'HOLD' : 'EXHALE'
    case 'HOLD':
      return 'EXHALE'
    case 'EXHALE':
      return pattern.rest > 0 ? 'REST' : 'INHALE'
    case 'REST':
      return 'INHALE'
    default:
      return 'INHALE'
  }
}

// Calculate animation scale based on phase and progress
export function calculateAnimationScale(
  phase: BreathPhase,
  progress: number // 0-1 representing progress through the phase
): number {
  const minScale = 0.6
  const maxScale = 1.0

  switch (phase) {
    case 'INHALE':
      // Scale from min to max
      return minScale + (maxScale - minScale) * progress
    case 'HOLD':
      // Stay at max with gentle pulse
      const pulseOffset = Math.sin(progress * Math.PI * 2) * 0.02
      return maxScale + pulseOffset
    case 'EXHALE':
      // Scale from max to min
      return maxScale - (maxScale - minScale) * progress
    case 'REST':
      // Stay at min with subtle pulse
      const restPulse = Math.sin(progress * Math.PI * 2) * 0.01
      return minScale + restPulse
    default:
      return minScale
  }
}

// Calculate glow intensity based on phase and progress
export function calculateGlowIntensity(
  phase: BreathPhase,
  progress: number
): number {
  const minGlow = 0.3
  const maxGlow = 1.0

  switch (phase) {
    case 'INHALE':
      return minGlow + (maxGlow - minGlow) * progress
    case 'HOLD':
      return maxGlow
    case 'EXHALE':
      return maxGlow - (maxGlow - minGlow) * progress
    case 'REST':
      return minGlow
    default:
      return minGlow
  }
}

// Create initial breathing state
function createInitialState(pattern: BreathingPattern): BreathingState {
  return {
    phase: 'INHALE',
    cycleCount: 0,
    phaseTimeRemaining: pattern.inhale,
    totalTimeRemaining: getTotalDuration(pattern),
    isActive: false,
    isComplete: false,
    isPaused: false,
  }
}

/**
 * Hook for managing breathwork sessions
 */
export function useBreathwork(initialPatternId: string = 'box') {
  const [pattern, setPattern] = useState<BreathingPattern>(
    BREATHING_PATTERNS[initialPatternId] || BREATHING_PATTERNS.box
  )
  const [state, setState] = useState<BreathingState>(() =>
    createInitialState(pattern)
  )

  // Timer reference
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null)
  const lastTickRef = useRef<number>(0)

  // Cleanup timer on unmount
  useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current)
      }
    }
  }, [])

  // Calculate progress through current phase (0-1)
  const phaseProgress = useCallback(() => {
    const phaseDuration = getPhaseDuration(state.phase, pattern)
    if (phaseDuration === 0) return 1
    return 1 - state.phaseTimeRemaining / phaseDuration
  }, [state.phase, state.phaseTimeRemaining, pattern])

  // Tick function - called every 100ms for smooth animations
  const tick = useCallback(() => {
    setState((prevState) => {
      if (!prevState.isActive || prevState.isPaused || prevState.isComplete) {
        return prevState
      }

      const tickDuration = 0.1 // 100ms
      let newPhaseTime = prevState.phaseTimeRemaining - tickDuration
      let newTotalTime = prevState.totalTimeRemaining - tickDuration
      let newPhase = prevState.phase
      let newCycleCount = prevState.cycleCount
      let newIsComplete = false

      // Check if current phase is complete
      if (newPhaseTime <= 0) {
        // Get next phase
        newPhase = getNextPhase(prevState.phase, pattern)

        // Check if we completed a cycle (went back to INHALE)
        if (newPhase === 'INHALE') {
          newCycleCount = prevState.cycleCount + 1

          // Check if all cycles are complete
          if (newCycleCount >= pattern.cycles) {
            newIsComplete = true
            newPhaseTime = 0
            newTotalTime = 0
          }
        }

        // Set new phase duration (if not complete)
        if (!newIsComplete) {
          const nextPhaseDuration = getPhaseDuration(newPhase, pattern)
          // Skip phases with 0 duration
          if (nextPhaseDuration === 0) {
            newPhase = getNextPhase(newPhase, pattern)
            newPhaseTime = getPhaseDuration(newPhase, pattern)
          } else {
            newPhaseTime = nextPhaseDuration
          }
        }
      }

      return {
        ...prevState,
        phase: newPhase,
        cycleCount: newCycleCount,
        phaseTimeRemaining: Math.max(0, newPhaseTime),
        totalTimeRemaining: Math.max(0, newTotalTime),
        isComplete: newIsComplete,
      }
    })
  }, [pattern])

  // Start the breathing session
  const start = useCallback(() => {
    // Clear any existing timer
    if (timerRef.current) {
      clearInterval(timerRef.current)
    }

    // Reset state and start
    setState({
      ...createInitialState(pattern),
      isActive: true,
      isPaused: false,
    })

    // Start timer (100ms intervals for smooth animation)
    lastTickRef.current = Date.now()
    timerRef.current = setInterval(tick, 100)
  }, [pattern, tick])

  // Pause the session
  const pause = useCallback(() => {
    setState((prev) => ({
      ...prev,
      isPaused: true,
    }))
  }, [])

  // Resume the session
  const resume = useCallback(() => {
    setState((prev) => ({
      ...prev,
      isPaused: false,
    }))
  }, [])

  // Stop the session
  const stop = useCallback(() => {
    if (timerRef.current) {
      clearInterval(timerRef.current)
      timerRef.current = null
    }

    setState((prev) => ({
      ...prev,
      isActive: false,
      isPaused: false,
    }))
  }, [])

  // Reset the session
  const reset = useCallback(() => {
    if (timerRef.current) {
      clearInterval(timerRef.current)
      timerRef.current = null
    }

    setState(createInitialState(pattern))
  }, [pattern])

  // Change pattern
  const selectPattern = useCallback((patternId: string) => {
    const newPattern = BREATHING_PATTERNS[patternId]
    if (!newPattern) return

    // Stop any active session
    if (timerRef.current) {
      clearInterval(timerRef.current)
      timerRef.current = null
    }

    setPattern(newPattern)
    setState(createInitialState(newPattern))
  }, [])

  // Get current animation values
  const animationValues = useCallback(() => {
    const progress = phaseProgress()
    return {
      scale: calculateAnimationScale(state.phase, progress),
      glow: calculateGlowIntensity(state.phase, progress),
      progress,
    }
  }, [state.phase, phaseProgress])

  // Format time as MM:SS
  const formatTime = useCallback((seconds: number): string => {
    const mins = Math.floor(seconds / 60)
    const secs = Math.floor(seconds % 60)
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }, [])

  return {
    // State
    state,
    pattern,

    // Derived values
    phaseProgress: phaseProgress(),
    animationValues: animationValues(),
    formattedTimeRemaining: formatTime(state.totalTimeRemaining),
    totalDuration: getTotalDuration(pattern),

    // Actions
    start,
    pause,
    resume,
    stop,
    reset,
    selectPattern,

    // Available patterns
    patterns: BREATHING_PATTERNS,
  }
}

export default useBreathwork
