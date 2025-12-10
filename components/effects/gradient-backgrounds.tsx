/**
 * Gradient Background Components
 * Pre-configured gradient backgrounds for synthwave aesthetic
 *
 * Features:
 * - Twilight sky gradient (dark to sunset pink)
 * - Rainbow band gradient (warm to cool spectrum)
 * - Custom gradient support
 * - Full-screen and contained variants
 */

import React from 'react'
import { View, StyleSheet, ViewStyle, Dimensions } from 'react-native'
import { LinearGradient } from 'expo-linear-gradient'
import { GRADIENT_STOPS, SYNTHWAVE_COLORS, type GradientPreset } from '@/constants/colors'

const { height: SCREEN_HEIGHT, width: SCREEN_WIDTH } = Dimensions.get('window')

export interface GradientBackgroundProps {
  /**
   * Gradient preset to use
   * @default 'twilightSky'
   */
  preset?: GradientPreset

  /**
   * Custom gradient colors (overrides preset)
   * Array of hex color strings (minimum 2 colors required)
   */
  colors?: readonly [string, string, ...string[]]

  /**
   * Custom color stop positions (0-1)
   * Must match colors array length
   */
  locations?: readonly [number, number, ...number[]]

  /**
   * Gradient direction
   * @default 'vertical'
   */
  direction?: 'vertical' | 'horizontal' | 'diagonal'

  /**
   * Whether to fill the entire screen
   * @default false
   */
  fullScreen?: boolean

  /**
   * Children to render on top of gradient
   */
  children?: React.ReactNode

  /**
   * Additional style for the container
   */
  style?: ViewStyle

  /**
   * Test ID for testing
   */
  testID?: string
}

/**
 * Get start and end coordinates based on direction
 */
function getGradientCoordinates(direction: GradientBackgroundProps['direction']) {
  switch (direction) {
    case 'horizontal':
      return {
        start: { x: 0, y: 0.5 },
        end: { x: 1, y: 0.5 },
      }
    case 'diagonal':
      return {
        start: { x: 0, y: 0 },
        end: { x: 1, y: 1 },
      }
    case 'vertical':
    default:
      return {
        start: { x: 0.5, y: 0 },
        end: { x: 0.5, y: 1 },
      }
  }
}

/**
 * Helper to get colors from gradient stops as tuple
 */
function getColorsFromStops(
  stops: readonly { offset: number; color: string }[]
): [string, string, ...string[]] {
  const colors = stops.map((stop) => stop.color)
  return [colors[0], colors[1], ...colors.slice(2)] as [string, string, ...string[]]
}

/**
 * Helper to get locations from gradient stops as tuple
 */
function getLocationsFromStops(
  stops: readonly { offset: number; color: string }[]
): [number, number, ...number[]] {
  const locations = stops.map((stop) => stop.offset)
  return [locations[0], locations[1], ...locations.slice(2)] as [number, number, ...number[]]
}

/**
 * Gradient background component
 * Creates synthwave-style gradient backgrounds
 *
 * @example
 * ```tsx
 * <GradientBackground preset="twilightSky" fullScreen>
 *   <SafeAreaView>
 *     <Content />
 *   </SafeAreaView>
 * </GradientBackground>
 * ```
 */
export function GradientBackground({
  preset = 'twilightSky',
  colors: customColors,
  locations: customLocations,
  direction = 'vertical',
  fullScreen = false,
  children,
  style,
  testID = 'gradient-background',
}: GradientBackgroundProps) {
  // Get gradient configuration
  const presetStops = GRADIENT_STOPS[preset]
  const colors = customColors ?? getColorsFromStops(presetStops)
  const locations = customLocations ?? getLocationsFromStops(presetStops)

  const { start, end } = getGradientCoordinates(direction)

  const containerStyle: ViewStyle = fullScreen
    ? styles.fullScreen
    : styles.container

  return (
    <View style={[containerStyle, style]} testID={testID}>
      <LinearGradient
        colors={colors}
        locations={locations}
        start={start}
        end={end}
        style={StyleSheet.absoluteFillObject}
      />
      {children}
    </View>
  )
}

/**
 * Twilight Sky Gradient
 * Dark void transitioning to sunset pink at the bottom
 * Ideal for: Onboarding, Paywall, Full-screen backgrounds
 */
export interface TwilightSkyGradientProps extends Omit<GradientBackgroundProps, 'preset'> {}

export function TwilightSkyGradient(props: TwilightSkyGradientProps) {
  return <GradientBackground {...props} preset="twilightSky" />
}

/**
 * Rainbow Band Gradient
 * Warm cream through spectrum to cool blue
 * Ideal for: Breathwork inhale state, Celebration screens
 */
export interface RainbowBandGradientProps extends Omit<GradientBackgroundProps, 'preset'> {}

export function RainbowBandGradient(props: RainbowBandGradientProps) {
  return <GradientBackground {...props} preset="rainbowBand" />
}

/**
 * Sunset Gradient
 * Dark to gold to pink
 * Ideal for: Success states, Completion screens
 */
export interface SunsetGradientProps extends Omit<GradientBackgroundProps, 'preset'> {}

export function SunsetGradient(props: SunsetGradientProps) {
  return <GradientBackground {...props} preset="sunset" />
}

/**
 * Ocean Deep Gradient
 * Dark to ocean blue to cyan
 * Ideal for: Breathwork exhale state, Relaxation screens
 */
export interface OceanDeepGradientProps extends Omit<GradientBackgroundProps, 'preset'> {}

export function OceanDeepGradient(props: OceanDeepGradientProps) {
  return <GradientBackground {...props} preset="oceanDeep" />
}

/**
 * Breathwork Inhale Gradient
 * Warm, expanding energy colors
 * Ideal for: Breathwork visualization during inhale phase
 */
export interface BreathworkInhaleGradientProps extends Omit<GradientBackgroundProps, 'preset'> {}

export function BreathworkInhaleGradient(props: BreathworkInhaleGradientProps) {
  return <GradientBackground {...props} preset="breathworkInhale" />
}

/**
 * Breathwork Exhale Gradient
 * Cool, calming colors
 * Ideal for: Breathwork visualization during exhale phase
 */
export interface BreathworkExhaleGradientProps extends Omit<GradientBackgroundProps, 'preset'> {}

export function BreathworkExhaleGradient(props: BreathworkExhaleGradientProps) {
  return <GradientBackground {...props} preset="breathworkExhale" />
}

/**
 * Gradient Card Background
 * Applies gradient as a card-style background with rounded corners
 */
export interface GradientCardProps extends GradientBackgroundProps {
  /**
   * Border radius for the card
   * @default 12
   */
  borderRadius?: number

  /**
   * Card padding
   */
  padding?: number
}

export function GradientCard({
  borderRadius = 12,
  padding,
  children,
  style,
  ...gradientProps
}: GradientCardProps) {
  const presetStops = GRADIENT_STOPS[gradientProps.preset ?? 'twilightSky']
  const colors = gradientProps.colors ?? getColorsFromStops(presetStops)
  const locations = gradientProps.locations ?? getLocationsFromStops(presetStops)

  return (
    <View
      style={[
        styles.card,
        { borderRadius },
        padding !== undefined && { padding },
        style,
      ]}
    >
      <LinearGradient
        colors={colors}
        locations={locations}
        start={getGradientCoordinates(gradientProps.direction ?? 'vertical').start}
        end={getGradientCoordinates(gradientProps.direction ?? 'vertical').end}
        style={[StyleSheet.absoluteFillObject, { borderRadius }]}
      />
      {children}
    </View>
  )
}

/**
 * Gradient Border Component
 * Creates a gradient border effect around children
 */
export interface GradientBorderProps extends Omit<GradientBackgroundProps, 'children'> {
  /**
   * Border width
   * @default 2
   */
  borderWidth?: number

  /**
   * Border radius
   * @default 12
   */
  borderRadius?: number

  /**
   * Inner background color
   * @default '#0A0A0A'
   */
  innerColor?: string

  children: React.ReactNode
}

export function GradientBorder({
  borderWidth = 2,
  borderRadius = 12,
  innerColor = SYNTHWAVE_COLORS.voidBlack,
  children,
  style,
  ...gradientProps
}: GradientBorderProps) {
  const presetStops = GRADIENT_STOPS[gradientProps.preset ?? 'twilightSky']
  const colors = gradientProps.colors ?? getColorsFromStops(presetStops)
  const locations = gradientProps.locations ?? getLocationsFromStops(presetStops)

  return (
    <View style={[{ borderRadius }, style]}>
      <LinearGradient
        colors={colors}
        locations={locations}
        start={getGradientCoordinates(gradientProps.direction ?? 'diagonal').start}
        end={getGradientCoordinates(gradientProps.direction ?? 'diagonal').end}
        style={[
          styles.gradientBorderOuter,
          { borderRadius, padding: borderWidth },
        ]}
      >
        <View
          style={[
            styles.gradientBorderInner,
            {
              backgroundColor: innerColor,
              borderRadius: borderRadius - borderWidth,
            },
          ]}
        >
          {children}
        </View>
      </LinearGradient>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    position: 'relative',
    overflow: 'hidden',
  },
  fullScreen: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    width: SCREEN_WIDTH,
    height: SCREEN_HEIGHT,
  },
  card: {
    position: 'relative',
    overflow: 'hidden',
  },
  gradientBorderOuter: {
    // Outer gradient container
  },
  gradientBorderInner: {
    // Inner content container
  },
})

export default GradientBackground
