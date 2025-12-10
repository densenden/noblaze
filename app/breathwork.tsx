/**
 * Breathwork Screen
 * Task Group 13: Interactive breathing exercise with animated visualization
 *
 * Features:
 * - Expandable/contractable circle animation for inhale/exhale
 * - Glow effect that increases on inhale
 * - Pattern selection (Box Breathing, 4-7-8, Coherent)
 * - Phase indicators (Inhale, Hold, Exhale, Rest)
 * - Timer display
 * - Integration with session tracking
 */

import React, { useState, useCallback, useEffect, useRef } from 'react'
import {
  View,
  StyleSheet,
  Pressable,
  Animated,
  Dimensions,
  Modal,
} from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { useRouter, Href } from 'expo-router'
import { useTranslation } from 'react-i18next'
import { Typography } from '@/components/ui/typography'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Slider } from '@/components/ui/slider'
import { useTheme } from '@/contexts/theme-context'
import { useBreathwork, BREATHING_PATTERNS, BreathPhase } from '@/hooks/use-breathwork'
import { useSessionCompletion } from '@/hooks/use-session'
import { SPACING, BORDER_RADIUS } from '@/constants/theme'

const { width: SCREEN_WIDTH } = Dimensions.get('window')
const CIRCLE_SIZE = Math.min(SCREEN_WIDTH * 0.7, 280)

// Gold/amber color as specified
const BREATH_CIRCLE_COLOR = '#D4A853'

/**
 * Animated breathing circle visualization
 */
function BreathingCircle({
  scale,
  glowIntensity,
  phase,
}: {
  scale: number
  glowIntensity: number
  phase: BreathPhase
}) {
  const animatedScale = useRef(new Animated.Value(scale)).current
  const animatedGlow = useRef(new Animated.Value(glowIntensity)).current

  // Animate scale and glow changes
  useEffect(() => {
    Animated.parallel([
      Animated.timing(animatedScale, {
        toValue: scale,
        duration: 100,
        useNativeDriver: true,
      }),
      Animated.timing(animatedGlow, {
        toValue: glowIntensity,
        duration: 100,
        useNativeDriver: false,
      }),
    ]).start()
  }, [scale, glowIntensity, animatedScale, animatedGlow])

  // Interpolate glow for shadow opacity
  const shadowOpacity = animatedGlow.interpolate({
    inputRange: [0.3, 1],
    outputRange: [0.2, 0.6],
  })

  // Interpolate glow for shadow radius
  const shadowRadius = animatedGlow.interpolate({
    inputRange: [0.3, 1],
    outputRange: [10, 30],
  })

  return (
    <View style={styles.circleContainer}>
      {/* Outer glow ring */}
      <Animated.View
        style={[
          styles.glowRing,
          {
            opacity: shadowOpacity,
            transform: [{ scale: animatedScale }],
          },
        ]}
      />

      {/* Main circle */}
      <Animated.View
        style={[
          styles.breathCircle,
          {
            transform: [{ scale: animatedScale }],
            shadowOpacity: shadowOpacity as unknown as number,
            shadowRadius: shadowRadius as unknown as number,
          },
        ]}
      >
        {/* Inner gradient effect (concentric circles) */}
        <View style={styles.innerCircle1} />
        <View style={styles.innerCircle2} />
      </Animated.View>

      {/* Particle effects container */}
      <ParticleSystem phase={phase} scale={scale} />
    </View>
  )
}

/**
 * Simple particle system for ambient effects
 */
function ParticleSystem({ phase, scale }: { phase: BreathPhase; scale: number }) {
  const particleCount = 8
  const particles = Array.from({ length: particleCount }, (_, i) => i)

  // Calculate particle positions based on phase
  const getParticleStyle = (index: number) => {
    const angle = (index / particleCount) * Math.PI * 2
    const baseRadius = CIRCLE_SIZE * 0.6

    // Particles move based on breath phase
    let radiusMultiplier = 1
    switch (phase) {
      case 'INHALE':
        radiusMultiplier = 0.8 + (1 - scale) * 0.4 // Move inward
        break
      case 'HOLD':
        radiusMultiplier = 0.9 // Orbit position
        break
      case 'EXHALE':
        radiusMultiplier = 0.9 + (1 - scale) * 0.3 // Move outward
        break
      case 'REST':
        radiusMultiplier = 1.1
        break
    }

    const radius = baseRadius * radiusMultiplier
    const x = Math.cos(angle) * radius
    const y = Math.sin(angle) * radius

    return {
      left: CIRCLE_SIZE / 2 + x - 4,
      top: CIRCLE_SIZE / 2 + y - 4,
      opacity: phase === 'HOLD' || phase === 'INHALE' ? 0.6 : 0.3,
    }
  }

  return (
    <View style={styles.particleContainer} pointerEvents="none">
      {particles.map((index) => (
        <View
          key={index}
          style={[styles.particle, getParticleStyle(index)]}
        />
      ))}
    </View>
  )
}

/**
 * Phase indicator displaying current breath instruction
 */
function PhaseIndicator({ phase }: { phase: BreathPhase }) {
  const { t } = useTranslation()
  const phaseKey = phase.toLowerCase() as 'inhale' | 'hold' | 'exhale' | 'rest'

  return (
    <View style={styles.phaseIndicator}>
      <Typography variant="display-sm" weight="bold" color="accent" center>
        {t(`breathwork.phases.${phaseKey}`)}
      </Typography>
    </View>
  )
}

/**
 * Timer display showing remaining time
 */
function TimerDisplay({
  timeRemaining,
  cycleCount,
  totalCycles,
}: {
  timeRemaining: string
  cycleCount: number
  totalCycles: number
}) {
  const { t } = useTranslation()

  return (
    <View style={styles.timerContainer}>
      <Typography variant="h1" weight="bold" center>
        {timeRemaining}
      </Typography>
      <Typography variant="caption" color="secondary" center>
        {t('breathwork.timer.remaining', {
          minutes: timeRemaining.split(':')[0],
          seconds: timeRemaining.split(':')[1],
        }).replace(/\d+:\d+/, '')}
      </Typography>
      <Typography variant="small" color="secondary" center style={styles.cycleCount}>
        {cycleCount + 1} / {totalCycles}
      </Typography>
    </View>
  )
}

/**
 * Pattern selection modal
 */
function PatternSelector({
  visible,
  selectedPatternId,
  onSelect,
  onClose,
}: {
  visible: boolean
  selectedPatternId: string
  onSelect: (patternId: string) => void
  onClose: () => void
}) {
  const { t } = useTranslation()
  const { colors } = useTheme()

  const patternIds = Object.keys(BREATHING_PATTERNS)

  return (
    <Modal
      visible={visible}
      animationType="slide"
      transparent
      onRequestClose={onClose}
    >
      <View style={styles.modalOverlay}>
        <View style={[styles.modalContent, { backgroundColor: colors.background }]}>
          <Typography variant="h2" weight="bold" center style={styles.modalTitle}>
            {t('breathwork.controls.selectPattern')}
          </Typography>

          {patternIds.map((patternId) => {
            const pattern = BREATHING_PATTERNS[patternId]
            const isSelected = patternId === selectedPatternId

            return (
              <Card
                key={patternId}
                variant="default"
                padding="md"
                pressable
                selected={isSelected}
                onPress={() => {
                  onSelect(patternId)
                  onClose()
                }}
                style={styles.patternCard}
              >
                <Typography variant="h3" weight="semibold">
                  {t(pattern.nameKey)}
                </Typography>
                <Typography variant="body" color="secondary">
                  {t(pattern.descriptionKey)}
                </Typography>
                <View style={styles.patternTiming}>
                  <Typography variant="small" color="accent">
                    {pattern.inhale}-{pattern.hold || '0'}-{pattern.exhale}
                    {pattern.rest > 0 ? `-${pattern.rest}` : ''}
                  </Typography>
                </View>
              </Card>
            )
          })}

          <Button variant="secondary" size="md" onPress={onClose} style={styles.closeButton}>
            {t('common.close')}
          </Button>
        </View>
      </View>
    </Modal>
  )
}

/**
 * Post-session check-in modal (reused pattern from session player)
 */
function PostSessionModal({
  visible,
  onSave,
  onSkip,
  isSaving,
}: {
  visible: boolean
  onSave: (mood: number, craving: number) => void
  onSkip: () => void
  isSaving: boolean
}) {
  const { t } = useTranslation()
  const { colors } = useTheme()
  const [mood, setMood] = useState(5)
  const [craving, setCraving] = useState(5)

  return (
    <Modal
      visible={visible}
      animationType="slide"
      transparent
      onRequestClose={onSkip}
    >
      <View style={styles.modalOverlay}>
        <View style={[styles.modalContent, { backgroundColor: colors.background }]}>
          <View style={styles.modalHeader}>
            <Typography variant="h2" weight="bold" center>
              {t('session.postCheck.title')}
            </Typography>
            <Typography variant="body" color="secondary" center>
              {t('session.postCheck.subtitle')}
            </Typography>
          </View>

          {/* Mood Slider */}
          <View style={styles.sliderSection}>
            <View style={styles.sliderHeader}>
              <Typography variant="body" weight="medium">
                {t('session.postCheck.mood')}
              </Typography>
              <Typography variant="h3" color="accent">
                {mood}
              </Typography>
            </View>
            <Slider
              value={mood}
              onValueChange={setMood}
              min={1}
              max={10}
              leftLabel="1"
              rightLabel="10"
            />
          </View>

          {/* Craving Slider */}
          <View style={styles.sliderSection}>
            <View style={styles.sliderHeader}>
              <Typography variant="body" weight="medium">
                {t('session.postCheck.craving')}
              </Typography>
              <Typography variant="h3" color="accent">
                {craving}
              </Typography>
            </View>
            <Slider
              value={craving}
              onValueChange={setCraving}
              min={1}
              max={10}
              leftLabel="1"
              rightLabel="10"
            />
          </View>

          {/* Actions */}
          <View style={styles.modalActions}>
            <Button
              variant="primary"
              size="lg"
              fullWidth
              onPress={() => onSave(mood, craving)}
              loading={isSaving}
              disabled={isSaving}
            >
              {t('common.save')}
            </Button>
            <Pressable
              onPress={onSkip}
              disabled={isSaving}
              style={styles.skipButton}
            >
              <Typography variant="body" color="secondary">
                {t('common.skip')}
              </Typography>
            </Pressable>
          </View>

          {/* Success Message */}
          <Typography variant="body" color="accent" center style={styles.successMessage}>
            {t('session.success')}
          </Typography>
        </View>
      </View>
    </Modal>
  )
}

/**
 * Main Breathwork Screen
 */
export default function BreathworkScreen() {
  const router = useRouter()
  const { t } = useTranslation()
  const { colors } = useTheme()

  // Breathwork state
  const {
    state,
    pattern,
    animationValues,
    formattedTimeRemaining,
    start,
    pause,
    resume,
    stop,
    reset,
    selectPattern,
  } = useBreathwork('box')

  // Session completion
  const { mutate: saveCompletion, isPending: isSaving } = useSessionCompletion()

  // UI state
  const [showPatternSelector, setShowPatternSelector] = useState(true) // Show at start
  const [showPostModal, setShowPostModal] = useState(false)

  // Handle completion
  useEffect(() => {
    if (state.isComplete && state.isActive) {
      // Session completed - show post-session modal
      stop()
      setShowPostModal(true)
    }
  }, [state.isComplete, state.isActive, stop])

  // Handle back navigation
  const handleBack = useCallback(() => {
    if (state.isActive) {
      stop()
    }
    router.back()
  }, [state.isActive, stop, router])

  // Handle pattern selection
  const handlePatternSelect = useCallback(
    (patternId: string) => {
      selectPattern(patternId)
    },
    [selectPattern]
  )

  // Handle start
  const handleStart = useCallback(() => {
    start()
  }, [start])

  // Handle pause/resume
  const handleTogglePause = useCallback(() => {
    if (state.isPaused) {
      resume()
    } else {
      pause()
    }
  }, [state.isPaused, pause, resume])

  // Handle stop
  const handleStop = useCallback(() => {
    stop()
    reset()
    setShowPatternSelector(true)
  }, [stop, reset])

  // Handle save completion
  const handleSaveCompletion = useCallback(
    (mood: number, craving: number) => {
      // For breathwork, we create a virtual session completion
      // In production, this would link to a breathwork session in the database
      saveCompletion(
        {
          session_id: `breathwork-${pattern.id}`, // Virtual session ID
          mood_after: mood,
          craving_after: craving,
        },
        {
          onSuccess: () => {
            setShowPostModal(false)
            reset()
            router.replace('/' as Href)
          },
          onError: () => {
            setShowPostModal(false)
            reset()
            router.replace('/' as Href)
          },
        }
      )
    },
    [pattern.id, saveCompletion, reset, router]
  )

  // Handle skip
  const handleSkip = useCallback(() => {
    setShowPostModal(false)
    reset()
    router.replace('/' as Href)
  }, [reset, router])

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Header */}
      <View style={styles.header}>
        <Pressable
          onPress={handleBack}
          style={styles.backButton}
          accessibilityRole="button"
          accessibilityLabel={t('common.back')}
        >
          <Typography variant="h3" color="secondary">
            {'\u2190'}
          </Typography>
        </Pressable>

        <Typography variant="h2" weight="semibold" center style={styles.headerTitle}>
          {t('breathwork.title')}
        </Typography>

        {/* Pattern info button (only when active) */}
        {state.isActive && (
          <Pressable
            onPress={() => setShowPatternSelector(true)}
            style={styles.infoButton}
            accessibilityRole="button"
          >
            <Typography variant="body" color="accent">
              {t(pattern.nameKey).split(' ')[0]}
            </Typography>
          </Pressable>
        )}

        {/* Spacer */}
        {!state.isActive && <View style={styles.headerSpacer} />}
      </View>

      {/* Main Content */}
      <View style={styles.content}>
        {state.isActive ? (
          <>
            {/* Phase indicator */}
            <PhaseIndicator phase={state.phase} />

            {/* Breathing circle visualization */}
            <BreathingCircle
              scale={animationValues.scale}
              glowIntensity={animationValues.glow}
              phase={state.phase}
            />

            {/* Timer */}
            <TimerDisplay
              timeRemaining={formattedTimeRemaining}
              cycleCount={state.cycleCount}
              totalCycles={pattern.cycles}
            />

            {/* Controls */}
            <View style={styles.activeControls}>
              <Button
                variant={state.isPaused ? 'primary' : 'secondary'}
                size="lg"
                onPress={handleTogglePause}
              >
                {state.isPaused
                  ? t('breathwork.controls.resume')
                  : t('breathwork.controls.pause')}
              </Button>
              <Button variant="outline" size="lg" onPress={handleStop}>
                {t('breathwork.controls.stop')}
              </Button>
            </View>
          </>
        ) : (
          <>
            {/* Pattern preview */}
            <View style={styles.previewContainer}>
              <BreathingCircle scale={0.8} glowIntensity={0.5} phase="REST" />
            </View>

            {/* Selected pattern info */}
            <Card variant="default" padding="lg" style={styles.selectedPatternCard}>
              <Typography variant="h3" weight="semibold" center>
                {t(pattern.nameKey)}
              </Typography>
              <Typography variant="body" color="secondary" center>
                {t(pattern.descriptionKey)}
              </Typography>
              <View style={styles.patternDetails}>
                <View style={styles.patternDetailItem}>
                  <Typography variant="h2" weight="bold" color="accent">
                    {pattern.cycles}
                  </Typography>
                  <Typography variant="small" color="secondary">
                    Cycles
                  </Typography>
                </View>
                <View style={styles.patternDivider} />
                <View style={styles.patternDetailItem}>
                  <Typography variant="h2" weight="bold" color="accent">
                    {Math.ceil(
                      (pattern.inhale + pattern.hold + pattern.exhale + pattern.rest) *
                        pattern.cycles /
                        60
                    )}
                  </Typography>
                  <Typography variant="small" color="secondary">
                    Min
                  </Typography>
                </View>
              </View>
            </Card>

            {/* Start controls */}
            <View style={styles.startControls}>
              <Button variant="primary" size="lg" fullWidth onPress={handleStart}>
                {t('breathwork.controls.start')}
              </Button>
              <Pressable
                onPress={() => setShowPatternSelector(true)}
                style={styles.changePatternButton}
              >
                <Typography variant="body" color="accent">
                  {t('breathwork.controls.selectPattern')}
                </Typography>
              </Pressable>
            </View>
          </>
        )}
      </View>

      {/* Pattern Selector Modal */}
      <PatternSelector
        visible={showPatternSelector && !state.isActive}
        selectedPatternId={pattern.id}
        onSelect={handlePatternSelect}
        onClose={() => setShowPatternSelector(false)}
      />

      {/* Post-Session Modal */}
      <PostSessionModal
        visible={showPostModal}
        onSave={handleSaveCompletion}
        onSkip={handleSkip}
        isSaving={isSaving}
      />
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.md,
  },
  backButton: {
    width: 44,
    height: 44,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerTitle: {
    flex: 1,
  },
  headerSpacer: {
    width: 44,
  },
  infoButton: {
    paddingHorizontal: SPACING.sm,
    paddingVertical: SPACING.xs,
  },
  content: {
    flex: 1,
    paddingHorizontal: SPACING.lg,
    justifyContent: 'center',
    alignItems: 'center',
  },
  // Circle visualization
  circleContainer: {
    width: CIRCLE_SIZE,
    height: CIRCLE_SIZE,
    justifyContent: 'center',
    alignItems: 'center',
    marginVertical: SPACING.xl,
  },
  glowRing: {
    position: 'absolute',
    width: CIRCLE_SIZE + 40,
    height: CIRCLE_SIZE + 40,
    borderRadius: (CIRCLE_SIZE + 40) / 2,
    backgroundColor: BREATH_CIRCLE_COLOR,
  },
  breathCircle: {
    width: CIRCLE_SIZE,
    height: CIRCLE_SIZE,
    borderRadius: CIRCLE_SIZE / 2,
    backgroundColor: BREATH_CIRCLE_COLOR,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: BREATH_CIRCLE_COLOR,
    shadowOffset: { width: 0, height: 0 },
    elevation: 10,
  },
  innerCircle1: {
    position: 'absolute',
    width: CIRCLE_SIZE * 0.7,
    height: CIRCLE_SIZE * 0.7,
    borderRadius: (CIRCLE_SIZE * 0.7) / 2,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
  },
  innerCircle2: {
    position: 'absolute',
    width: CIRCLE_SIZE * 0.4,
    height: CIRCLE_SIZE * 0.4,
    borderRadius: (CIRCLE_SIZE * 0.4) / 2,
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
  },
  // Particles
  particleContainer: {
    position: 'absolute',
    width: CIRCLE_SIZE,
    height: CIRCLE_SIZE,
  },
  particle: {
    position: 'absolute',
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: BREATH_CIRCLE_COLOR,
  },
  // Phase indicator
  phaseIndicator: {
    marginBottom: SPACING.md,
  },
  // Timer
  timerContainer: {
    alignItems: 'center',
    marginTop: SPACING.lg,
  },
  cycleCount: {
    marginTop: SPACING.xs,
  },
  // Active controls
  activeControls: {
    flexDirection: 'row',
    gap: SPACING.md,
    marginTop: SPACING['2xl'],
  },
  // Preview
  previewContainer: {
    opacity: 0.6,
  },
  // Selected pattern card
  selectedPatternCard: {
    width: '100%',
    marginTop: SPACING.xl,
  },
  patternDetails: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: SPACING.lg,
  },
  patternDetailItem: {
    alignItems: 'center',
    paddingHorizontal: SPACING.xl,
  },
  patternDivider: {
    width: 1,
    height: 40,
    backgroundColor: 'rgba(255,255,255,0.1)',
  },
  // Start controls
  startControls: {
    width: '100%',
    marginTop: SPACING['2xl'],
    gap: SPACING.md,
  },
  changePatternButton: {
    alignSelf: 'center',
    padding: SPACING.sm,
  },
  // Modal styles
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    borderTopLeftRadius: BORDER_RADIUS.lg,
    borderTopRightRadius: BORDER_RADIUS.lg,
    paddingHorizontal: SPACING.lg,
    paddingTop: SPACING.xl,
    paddingBottom: SPACING['2xl'],
    maxHeight: '80%',
  },
  modalTitle: {
    marginBottom: SPACING.lg,
  },
  modalHeader: {
    marginBottom: SPACING.xl,
  },
  patternCard: {
    marginBottom: SPACING.md,
  },
  patternTiming: {
    marginTop: SPACING.xs,
  },
  closeButton: {
    marginTop: SPACING.md,
  },
  // Post-session modal
  sliderSection: {
    marginBottom: SPACING.lg,
  },
  sliderHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.xs,
  },
  modalActions: {
    marginTop: SPACING.lg,
    gap: SPACING.md,
  },
  skipButton: {
    alignSelf: 'center',
    padding: SPACING.sm,
  },
  successMessage: {
    marginTop: SPACING.lg,
  },
})
