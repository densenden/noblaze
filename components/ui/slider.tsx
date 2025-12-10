/**
 * Slider Component
 * Custom slider for mood and craving input (1-10 scale)
 * Includes full accessibility support for VoiceOver/TalkBack
 */

import React, { useState, useCallback } from 'react'
import {
  View,
  StyleSheet,
  PanResponder,
  LayoutChangeEvent,
  AccessibilityInfo,
  Platform,
} from 'react-native'
import { Typography } from './typography'
import { useTheme } from '@/contexts/theme-context'
import { COLORS, SPACING, BORDER_RADIUS } from '@/constants/theme'

export interface SliderProps {
  /** Current value (1-10) */
  value: number
  /** Callback when value changes */
  onValueChange: (value: number) => void
  /** Minimum value */
  min?: number
  /** Maximum value */
  max?: number
  /** Step increment */
  step?: number
  /** Label text */
  label?: string
  /** Show value indicator */
  showValue?: boolean
  /** Left label (e.g., "Low") */
  leftLabel?: string
  /** Right label (e.g., "High") */
  rightLabel?: string
  /** Disabled state */
  disabled?: boolean
  /** Accessibility label override */
  accessibilityLabel?: string
  /** Additional className for NativeWind styles */
  className?: string
}

/**
 * Slider component for 1-10 scale inputs
 * Full accessibility support with VoiceOver adjustable trait
 *
 * @example
 * <Slider
 *   label="How do you feel?"
 *   value={mood}
 *   onValueChange={setMood}
 *   leftLabel="Bad"
 *   rightLabel="Great"
 *   showValue
 *   accessibilityLabel="Rate your mood"
 * />
 */
export function Slider({
  value,
  onValueChange,
  min = 1,
  max = 10,
  step = 1,
  label,
  showValue = true,
  leftLabel,
  rightLabel,
  disabled = false,
  accessibilityLabel,
  className,
}: SliderProps) {
  const { isDark, colors } = useTheme()
  const [trackWidth, setTrackWidth] = useState(0)
  const [isDragging, setIsDragging] = useState(false)

  // Calculate position from value
  const getPositionFromValue = (val: number) => {
    const range = max - min
    const percentage = (val - min) / range
    return percentage * trackWidth
  }

  // Calculate value from position
  const getValueFromPosition = useCallback(
    (position: number) => {
      if (trackWidth === 0) return min
      const percentage = Math.max(0, Math.min(1, position / trackWidth))
      const range = max - min
      const rawValue = percentage * range + min
      // Round to step
      const steppedValue = Math.round(rawValue / step) * step
      return Math.max(min, Math.min(max, steppedValue))
    },
    [trackWidth, min, max, step]
  )

  // Handle increment for accessibility
  const handleIncrement = useCallback(() => {
    const newValue = Math.min(max, value + step)
    onValueChange(newValue)
    // Announce the new value to screen readers
    if (Platform.OS === 'ios') {
      AccessibilityInfo.announceForAccessibility(`${newValue}`)
    }
  }, [value, max, step, onValueChange])

  // Handle decrement for accessibility
  const handleDecrement = useCallback(() => {
    const newValue = Math.max(min, value - step)
    onValueChange(newValue)
    // Announce the new value to screen readers
    if (Platform.OS === 'ios') {
      AccessibilityInfo.announceForAccessibility(`${newValue}`)
    }
  }, [value, min, step, onValueChange])

  const panResponder = React.useMemo(
    () =>
      PanResponder.create({
        onStartShouldSetPanResponder: () => !disabled,
        onMoveShouldSetPanResponder: () => !disabled,
        onPanResponderGrant: (_, gestureState) => {
          setIsDragging(true)
        },
        onPanResponderMove: (evt, gestureState) => {
          const touchX = gestureState.moveX - evt.nativeEvent.locationX + gestureState.dx
          // Get track's position relative to screen
          const newValue = getValueFromPosition(gestureState.moveX - 30) // Approximate offset
          onValueChange(newValue)
        },
        onPanResponderRelease: () => {
          setIsDragging(false)
        },
        onPanResponderTerminate: () => {
          setIsDragging(false)
        },
      }),
    [disabled, getValueFromPosition, onValueChange]
  )

  const handleTrackPress = (event: any) => {
    if (disabled) return
    const { locationX } = event.nativeEvent
    const newValue = getValueFromPosition(locationX)
    onValueChange(newValue)
  }

  const handleLayout = (event: LayoutChangeEvent) => {
    setTrackWidth(event.nativeEvent.layout.width)
  }

  const thumbPosition = getPositionFromValue(value)
  const fillPercentage = ((value - min) / (max - min)) * 100

  // Generate accessibility label
  const a11yLabel = accessibilityLabel || label || 'Slider'
  const a11yValue = {
    min,
    max,
    now: value,
    text: `${value} out of ${max}`,
  }

  return (
    <View
      style={styles.container}
      accessible={true}
      accessibilityRole="adjustable"
      accessibilityLabel={`${a11yLabel}, current value ${value}`}
      accessibilityHint="Swipe up to increase, swipe down to decrease"
      accessibilityValue={a11yValue}
      accessibilityState={{ disabled }}
      accessibilityActions={[
        { name: 'increment', label: 'Increase value' },
        { name: 'decrement', label: 'Decrease value' },
      ]}
      onAccessibilityAction={(event) => {
        switch (event.nativeEvent.actionName) {
          case 'increment':
            handleIncrement()
            break
          case 'decrement':
            handleDecrement()
            break
        }
      }}
    >
      {label && (
        <View style={styles.labelRow}>
          <Typography variant="caption" color="secondary">
            {label}
          </Typography>
          {showValue && (
            <Typography
              variant="h3"
              color="accent"
              weight="semibold"
              accessibilityElementsHidden={true}
              importantForAccessibility="no-hide-descendants"
            >
              {value}
            </Typography>
          )}
        </View>
      )}

      <View
        style={styles.trackContainer}
        onLayout={handleLayout}
        onTouchEnd={handleTrackPress}
        {...panResponder.panHandlers}
        importantForAccessibility="no-hide-descendants"
      >
        {/* Background track */}
        <View
          style={[
            styles.track,
            {
              backgroundColor: isDark
                ? 'rgba(255,255,255,0.1)'
                : 'rgba(0,0,0,0.1)',
            },
          ]}
        />

        {/* Filled track */}
        <View
          style={[
            styles.trackFill,
            {
              width: `${fillPercentage}%`,
              backgroundColor: COLORS.accent.primary,
            },
          ]}
        />

        {/* Thumb */}
        <View
          style={[
            styles.thumb,
            {
              left: Math.max(0, thumbPosition - 10),
              backgroundColor: COLORS.accent.primary,
              borderColor: isDark ? '#000000' : '#FFFFFF',
              transform: [{ scale: isDragging ? 1.2 : 1 }],
            },
            disabled && styles.thumbDisabled,
          ]}
        />
      </View>

      {(leftLabel || rightLabel) && (
        <View
          style={styles.labelsRow}
          accessibilityElementsHidden={true}
          importantForAccessibility="no-hide-descendants"
        >
          <Typography variant="small" color="secondary">
            {leftLabel || ''}
          </Typography>
          <Typography variant="small" color="secondary">
            {rightLabel || ''}
          </Typography>
        </View>
      )}
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    paddingVertical: SPACING.sm,
    minHeight: 44, // Minimum touch target
  },
  labelRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.md,
  },
  trackContainer: {
    height: 44, // Touch target size
    justifyContent: 'center',
    paddingHorizontal: 10, // Space for thumb overflow
  },
  track: {
    height: 4,
    borderRadius: 2,
    width: '100%',
  },
  trackFill: {
    position: 'absolute',
    height: 4,
    borderRadius: 2,
    left: 10,
  },
  thumb: {
    position: 'absolute',
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 4,
  },
  thumbDisabled: {
    opacity: 0.5,
  },
  labelsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: SPACING.xs,
  },
})
