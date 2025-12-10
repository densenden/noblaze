/**
 * Neon Glow Effect Components
 * Creates glowing box shadow effects for synthwave aesthetic
 *
 * Features:
 * - Multiple glow presets (Gold, Cyan, Magenta, Sunset)
 * - Configurable intensity and spread
 * - Multiple shadow layers for depth
 * - Platform-specific implementations (iOS shadow, Android elevation + overlay)
 */

import React from 'react'
import {
  View,
  StyleSheet,
  Platform,
  ViewStyle,
  AccessibilityInfo,
} from 'react-native'
import { GLOW_PRESETS, SYNTHWAVE_COLORS, type GlowPreset } from '@/constants/colors'

export interface NeonGlowProps {
  /**
   * Glow color preset
   * @default 'gold'
   */
  preset?: GlowPreset

  /**
   * Custom glow color (overrides preset)
   */
  color?: string

  /**
   * Intensity multiplier (0.5 = half, 2 = double)
   * @default 1
   */
  intensity?: number

  /**
   * Whether the glow should pulse/animate
   * @default false
   */
  animated?: boolean

  /**
   * Children to wrap with glow effect
   */
  children: React.ReactNode

  /**
   * Additional style for the container
   */
  style?: ViewStyle

  /**
   * Border radius for the glow container
   */
  borderRadius?: number

  /**
   * Test ID for testing
   */
  testID?: string
}

/**
 * Creates shadow style for iOS
 * iOS supports proper shadow color and multiple layers
 */
function createIOSShadow(
  color: string,
  layers: readonly number[],
  opacity: readonly number[],
  intensity: number
): ViewStyle {
  // Use the largest layer for the main shadow
  const mainLayer = layers[2]
  const mainOpacity = opacity[2] * intensity

  return {
    shadowColor: color,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: mainOpacity,
    shadowRadius: mainLayer * intensity,
  }
}

/**
 * Creates Android-compatible glow effect
 * Android doesn't support colored shadows, so we use elevation + overlay
 */
function createAndroidElevation(intensity: number): ViewStyle {
  return {
    elevation: Math.round(8 * intensity),
  }
}

/**
 * Neon glow wrapper component
 * Applies glowing shadow effect to wrapped content
 *
 * @example
 * ```tsx
 * <NeonGlow preset="gold" intensity={1.5}>
 *   <Button>Press Me</Button>
 * </NeonGlow>
 * ```
 */
export function NeonGlow({
  preset = 'gold',
  color: customColor,
  intensity = 1,
  animated = false,
  children,
  style,
  borderRadius = 12,
  testID = 'neon-glow',
}: NeonGlowProps) {
  const [reduceMotion, setReduceMotion] = React.useState(false)

  // Check for reduced motion preference
  React.useEffect(() => {
    const checkReducedMotion = async () => {
      const isReduceMotionEnabled = await AccessibilityInfo.isReduceMotionEnabled()
      setReduceMotion(isReduceMotionEnabled)
    }
    checkReducedMotion()

    const subscription = AccessibilityInfo.addEventListener(
      'reduceMotionChanged',
      setReduceMotion
    )

    return () => {
      subscription?.remove()
    }
  }, [])

  const presetConfig = GLOW_PRESETS[preset]
  const glowColor = customColor ?? presetConfig.color

  // Platform-specific shadow implementation
  const shadowStyle = Platform.select({
    ios: createIOSShadow(
      glowColor,
      presetConfig.layers,
      presetConfig.opacity,
      intensity
    ),
    android: createAndroidElevation(intensity),
    default: {},
  })

  // Disable animation if reduced motion is enabled
  const shouldAnimate = animated && !reduceMotion

  return (
    <View
      style={[
        styles.container,
        shadowStyle,
        { borderRadius },
        style,
      ]}
      testID={testID}
    >
      {/* Glow overlay for Android (colored background blur effect) */}
      {Platform.OS === 'android' && (
        <View
          style={[
            styles.androidGlowOverlay,
            {
              backgroundColor: glowColor,
              opacity: 0.15 * intensity,
              borderRadius,
            },
          ]}
          pointerEvents="none"
        />
      )}
      {children}
    </View>
  )
}

/**
 * Multi-layer neon glow for more prominent effect
 * Creates multiple stacked glow layers for depth
 */
export interface MultiLayerGlowProps extends Omit<NeonGlowProps, 'children'> {
  children: React.ReactNode
}

export function MultiLayerGlow({
  preset = 'gold',
  color: customColor,
  intensity = 1,
  children,
  style,
  borderRadius = 12,
  testID = 'multi-layer-glow',
}: MultiLayerGlowProps) {
  const presetConfig = GLOW_PRESETS[preset]
  const glowColor = customColor ?? presetConfig.color

  if (Platform.OS !== 'ios') {
    // Fall back to single layer on Android
    return (
      <NeonGlow
        preset={preset}
        color={customColor}
        intensity={intensity}
        style={style}
        borderRadius={borderRadius}
        testID={testID}
      >
        {children}
      </NeonGlow>
    )
  }

  // Create multiple nested views for layered glow on iOS
  return (
    <View
      style={[
        styles.container,
        {
          borderRadius,
          shadowColor: glowColor,
          shadowOffset: { width: 0, height: 0 },
          shadowOpacity: presetConfig.opacity[0] * intensity,
          shadowRadius: presetConfig.layers[0] * intensity,
        },
        style,
      ]}
      testID={testID}
    >
      <View
        style={[
          styles.innerLayer,
          {
            borderRadius,
            shadowColor: glowColor,
            shadowOffset: { width: 0, height: 0 },
            shadowOpacity: presetConfig.opacity[1] * intensity,
            shadowRadius: presetConfig.layers[1] * intensity,
          },
        ]}
      >
        <View
          style={[
            styles.innerLayer,
            {
              borderRadius,
              shadowColor: glowColor,
              shadowOffset: { width: 0, height: 0 },
              shadowOpacity: presetConfig.opacity[2] * intensity,
              shadowRadius: presetConfig.layers[2] * intensity,
            },
          ]}
        >
          {children}
        </View>
      </View>
    </View>
  )
}

/**
 * Utility function to get glow shadow style
 * Use when you need to apply glow to a custom component
 */
export function getGlowStyle(
  preset: GlowPreset = 'gold',
  intensity: number = 1
): ViewStyle {
  const presetConfig = GLOW_PRESETS[preset]

  return Platform.select({
    ios: {
      shadowColor: presetConfig.color,
      shadowOffset: { width: 0, height: 0 },
      shadowOpacity: presetConfig.opacity[1] * intensity,
      shadowRadius: presetConfig.layers[1] * intensity,
    },
    android: {
      elevation: Math.round(8 * intensity),
    },
    default: {},
  }) as ViewStyle
}

/**
 * Pre-configured glow components for common use cases
 */

/** Gold glow - primary brand accent */
export function GoldGlow(props: Omit<NeonGlowProps, 'preset'>) {
  return <NeonGlow {...props} preset="gold" />
}

/** Cyan glow - cool neon accent */
export function CyanGlow(props: Omit<NeonGlowProps, 'preset'>) {
  return <NeonGlow {...props} preset="cyan" />
}

/** Magenta glow - warm neon accent */
export function MagentaGlow(props: Omit<NeonGlowProps, 'preset'>) {
  return <NeonGlow {...props} preset="magenta" />
}

/** Sunset glow - pink/red accent */
export function SunsetGlow(props: Omit<NeonGlowProps, 'preset'>) {
  return <NeonGlow {...props} preset="sunset" />
}

const styles = StyleSheet.create({
  container: {
    // Container base style
  },
  innerLayer: {
    // Inner layer for multi-layer glow
  },
  androidGlowOverlay: {
    ...StyleSheet.absoluteFillObject,
    // Android glow simulation overlay
  },
})

export default NeonGlow
