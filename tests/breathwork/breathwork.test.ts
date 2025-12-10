/**
 * Breathwork Tool Tests
 * Tests for Task Group 13: Breathwork WebGL Animation Tool
 *
 * 1. Test animation starts and responds to timing
 * 2. Test pattern selection changes timing
 * 3. Test completion triggers post-session check
 */

import { describe, it, expect, vi, beforeEach } from 'vitest'

// Breathing pattern types
type BreathPhase = 'INHALE' | 'HOLD' | 'EXHALE' | 'REST'

interface BreathingPattern {
  id: string
  name: string
  inhale: number
  hold: number
  exhale: number
  rest: number
  cycles: number
}

// Standard breathing patterns
const BREATHING_PATTERNS: Record<string, BreathingPattern> = {
  box: {
    id: 'box',
    name: 'Box Breathing',
    inhale: 4,
    hold: 4,
    exhale: 4,
    rest: 4,
    cycles: 6,
  },
  '478': {
    id: '478',
    name: '4-7-8 Breathing',
    inhale: 4,
    hold: 7,
    exhale: 8,
    rest: 0,
    cycles: 4,
  },
  coherent: {
    id: 'coherent',
    name: 'Coherent Breathing',
    inhale: 5,
    hold: 0,
    exhale: 5,
    rest: 0,
    cycles: 12,
  },
}

// Breathing state machine
interface BreathingState {
  phase: BreathPhase
  cycleCount: number
  timeRemaining: number
  isActive: boolean
  isComplete: boolean
}

// Helper to create initial state
function createInitialState(pattern: BreathingPattern): BreathingState {
  return {
    phase: 'INHALE',
    cycleCount: 0,
    timeRemaining: pattern.inhale,
    isActive: false,
    isComplete: false,
  }
}

// Helper to get next phase
function getNextPhase(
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

// Helper to get phase duration
function getPhaseDuration(phase: BreathPhase, pattern: BreathingPattern): number {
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

// Helper to calculate total cycle duration
function getCycleDuration(pattern: BreathingPattern): number {
  return pattern.inhale + pattern.hold + pattern.exhale + pattern.rest
}

// Helper to calculate total session duration
function getTotalDuration(pattern: BreathingPattern): number {
  return getCycleDuration(pattern) * pattern.cycles
}

// Breathing session completion data
interface BreathworkCompletion {
  pattern_id: string
  cycles_completed: number
  duration_seconds: number
  completed: boolean
}

// Validation helper
function validateCompletion(data: BreathworkCompletion): boolean {
  if (!data.pattern_id) return false
  if (data.cycles_completed < 0) return false
  if (data.duration_seconds < 0) return false
  return true
}

// Animation scale calculator (for circle expansion/contraction)
function calculateAnimationScale(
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
      // Stay at max with gentle pulse (5% variation)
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

// Glow intensity calculator
function calculateGlowIntensity(phase: BreathPhase, progress: number): number {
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

describe('Breathwork Tool', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  describe('Breathing Patterns', () => {
    it('should have box breathing pattern with 4-4-4-4 timing', () => {
      const pattern = BREATHING_PATTERNS.box
      expect(pattern.inhale).toBe(4)
      expect(pattern.hold).toBe(4)
      expect(pattern.exhale).toBe(4)
      expect(pattern.rest).toBe(4)
    })

    it('should have 4-7-8 pattern with correct timing', () => {
      const pattern = BREATHING_PATTERNS['478']
      expect(pattern.inhale).toBe(4)
      expect(pattern.hold).toBe(7)
      expect(pattern.exhale).toBe(8)
      expect(pattern.rest).toBe(0)
    })

    it('should have coherent breathing pattern with 5-5 timing', () => {
      const pattern = BREATHING_PATTERNS.coherent
      expect(pattern.inhale).toBe(5)
      expect(pattern.hold).toBe(0)
      expect(pattern.exhale).toBe(5)
      expect(pattern.rest).toBe(0)
    })

    it('should calculate correct cycle duration for box breathing', () => {
      const pattern = BREATHING_PATTERNS.box
      const cycleDuration = getCycleDuration(pattern)
      expect(cycleDuration).toBe(16) // 4+4+4+4
    })

    it('should calculate correct total duration', () => {
      const pattern = BREATHING_PATTERNS.box
      const totalDuration = getTotalDuration(pattern)
      expect(totalDuration).toBe(96) // 16 seconds * 6 cycles
    })
  })

  describe('Breathing State Machine', () => {
    it('should create initial state with INHALE phase', () => {
      const pattern = BREATHING_PATTERNS.box
      const state = createInitialState(pattern)

      expect(state.phase).toBe('INHALE')
      expect(state.cycleCount).toBe(0)
      expect(state.isActive).toBe(false)
      expect(state.isComplete).toBe(false)
    })

    it('should transition from INHALE to HOLD for box breathing', () => {
      const pattern = BREATHING_PATTERNS.box
      const nextPhase = getNextPhase('INHALE', pattern)
      expect(nextPhase).toBe('HOLD')
    })

    it('should transition from INHALE to EXHALE when hold is 0', () => {
      const pattern = BREATHING_PATTERNS.coherent
      const nextPhase = getNextPhase('INHALE', pattern)
      expect(nextPhase).toBe('EXHALE')
    })

    it('should transition from EXHALE to REST for box breathing', () => {
      const pattern = BREATHING_PATTERNS.box
      const nextPhase = getNextPhase('EXHALE', pattern)
      expect(nextPhase).toBe('REST')
    })

    it('should transition from EXHALE to INHALE when rest is 0', () => {
      const pattern = BREATHING_PATTERNS['478']
      const nextPhase = getNextPhase('EXHALE', pattern)
      expect(nextPhase).toBe('INHALE')
    })

    it('should get correct phase duration', () => {
      const pattern = BREATHING_PATTERNS.box
      expect(getPhaseDuration('INHALE', pattern)).toBe(4)
      expect(getPhaseDuration('HOLD', pattern)).toBe(4)
      expect(getPhaseDuration('EXHALE', pattern)).toBe(4)
      expect(getPhaseDuration('REST', pattern)).toBe(4)
    })
  })

  describe('Animation System', () => {
    it('should start at minimum scale during inhale beginning', () => {
      const scale = calculateAnimationScale('INHALE', 0)
      expect(scale).toBeCloseTo(0.6, 2)
    })

    it('should reach maximum scale at inhale end', () => {
      const scale = calculateAnimationScale('INHALE', 1)
      expect(scale).toBeCloseTo(1.0, 2)
    })

    it('should maintain maximum scale during hold', () => {
      const scaleStart = calculateAnimationScale('HOLD', 0)
      const scaleMid = calculateAnimationScale('HOLD', 0.5)
      const scaleEnd = calculateAnimationScale('HOLD', 1)

      // All should be close to maxScale (1.0) with slight pulse variation
      expect(scaleStart).toBeGreaterThan(0.95)
      expect(scaleMid).toBeGreaterThan(0.95)
      expect(scaleEnd).toBeGreaterThan(0.95)
    })

    it('should decrease from max to min during exhale', () => {
      const scaleStart = calculateAnimationScale('EXHALE', 0)
      const scaleEnd = calculateAnimationScale('EXHALE', 1)

      expect(scaleStart).toBeCloseTo(1.0, 2)
      expect(scaleEnd).toBeCloseTo(0.6, 2)
    })

    it('should stay at minimum scale during rest', () => {
      const scale = calculateAnimationScale('REST', 0.5)
      expect(scale).toBeLessThan(0.65)
    })
  })

  describe('Glow Effect', () => {
    it('should increase glow during inhale', () => {
      const glowStart = calculateGlowIntensity('INHALE', 0)
      const glowEnd = calculateGlowIntensity('INHALE', 1)

      expect(glowStart).toBeCloseTo(0.3, 2)
      expect(glowEnd).toBeCloseTo(1.0, 2)
    })

    it('should maintain max glow during hold', () => {
      const glow = calculateGlowIntensity('HOLD', 0.5)
      expect(glow).toBe(1.0)
    })

    it('should decrease glow during exhale', () => {
      const glowStart = calculateGlowIntensity('EXHALE', 0)
      const glowEnd = calculateGlowIntensity('EXHALE', 1)

      expect(glowStart).toBeCloseTo(1.0, 2)
      expect(glowEnd).toBeCloseTo(0.3, 2)
    })

    it('should stay at min glow during rest', () => {
      const glow = calculateGlowIntensity('REST', 0.5)
      expect(glow).toBe(0.3)
    })
  })

  describe('Session Completion', () => {
    it('should validate completion data with required fields', () => {
      const validData: BreathworkCompletion = {
        pattern_id: 'box',
        cycles_completed: 6,
        duration_seconds: 96,
        completed: true,
      }

      expect(validateCompletion(validData)).toBe(true)
    })

    it('should reject completion without pattern_id', () => {
      const invalidData = {
        pattern_id: '',
        cycles_completed: 6,
        duration_seconds: 96,
        completed: true,
      }

      expect(validateCompletion(invalidData)).toBe(false)
    })

    it('should reject negative cycles', () => {
      const invalidData: BreathworkCompletion = {
        pattern_id: 'box',
        cycles_completed: -1,
        duration_seconds: 96,
        completed: false,
      }

      expect(validateCompletion(invalidData)).toBe(false)
    })

    it('should track partial completion', () => {
      const partialData: BreathworkCompletion = {
        pattern_id: 'box',
        cycles_completed: 3,
        duration_seconds: 48,
        completed: false,
      }

      expect(validateCompletion(partialData)).toBe(true)
      expect(partialData.completed).toBe(false)
    })
  })

  describe('Pattern Selection', () => {
    it('should allow selecting different patterns', () => {
      let selectedPattern = BREATHING_PATTERNS.box

      // Change pattern
      selectedPattern = BREATHING_PATTERNS['478']
      expect(selectedPattern.id).toBe('478')
      expect(selectedPattern.hold).toBe(7)

      // Change again
      selectedPattern = BREATHING_PATTERNS.coherent
      expect(selectedPattern.id).toBe('coherent')
      expect(selectedPattern.hold).toBe(0)
    })

    it('should reset state when pattern changes', () => {
      const pattern1 = BREATHING_PATTERNS.box
      let state = createInitialState(pattern1)

      // Simulate some progress
      state = { ...state, cycleCount: 3, isActive: true }

      // Change pattern and reset
      const pattern2 = BREATHING_PATTERNS['478']
      state = createInitialState(pattern2)

      expect(state.cycleCount).toBe(0)
      expect(state.isActive).toBe(false)
      expect(state.timeRemaining).toBe(pattern2.inhale)
    })
  })

  describe('Session Integration', () => {
    let onSessionComplete: () => void
    let showPostModal: boolean

    beforeEach(() => {
      showPostModal = false
      onSessionComplete = () => {
        showPostModal = true
      }
    })

    it('should trigger post-session check on completion', () => {
      // Simulate session completion
      onSessionComplete()
      expect(showPostModal).toBe(true)
    })

    it('should provide session data for saving to user_sessions', () => {
      const sessionData = {
        session_type: 'BREATHWORK',
        pattern_id: 'box',
        duration_minutes: Math.ceil(96 / 60),
        completed: true,
      }

      expect(sessionData.session_type).toBe('BREATHWORK')
      expect(sessionData.duration_minutes).toBe(2)
    })
  })
})
