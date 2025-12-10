/**
 * Backdrop Component
 * Geometric mountain/pyramid backdrop with synthwave effects
 *
 * Features:
 * - Geometric mountain/pyramid silhouette
 * - Twilight gradient background
 * - Scan line overlay
 * - Reusable for Onboarding, Paywall, etc.
 */

import React from 'react'
import {
  View,
  StyleSheet,
  Dimensions,
  ViewStyle,
  AccessibilityInfo,
} from 'react-native'
import { LinearGradient } from 'expo-linear-gradient'
import Svg, { Path, Defs, LinearGradient as SvgLinearGradient, Stop } from 'react-native-svg'
import { GRADIENT_STOPS, SYNTHWAVE_COLORS } from '@/constants/colors'
import { ScanLines } from './scan-lines'

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window')

export interface BackdropProps {
  /**
   * Height of the backdrop as percentage of screen height
   * @default 0.5
   */
  heightRatio?: number

  /**
   * Whether to show scan line overlay
   * @default true
   */
  showScanLines?: boolean

  /**
   * Scan line opacity
   * @default 0.25
   */
  scanLineOpacity?: number

  /**
   * Whether to show geometric mountain shapes
   * @default true
   */
  showMountains?: boolean

  /**
   * Mountain silhouette opacity
   * @default 0.3
   */
  mountainOpacity?: number

  /**
   * Children to render on top of backdrop
   */
  children?: React.ReactNode

  /**
   * Additional style for container
   */
  style?: ViewStyle

  /**
   * Test ID for testing
   */
  testID?: string
}

/**
 * Geometric mountain silhouette SVG
 * Creates pyramid/mountain shapes at the bottom of backdrop
 */
function MountainSilhouette({
  width,
  height,
  opacity,
}: {
  width: number
  height: number
  opacity: number
}) {
  // Create a series of triangular mountain peaks
  const peaks = [
    // Large center peak
    { x: width * 0.5, baseWidth: width * 0.6, peakHeight: height * 0.6 },
    // Left peak
    { x: width * 0.2, baseWidth: width * 0.4, peakHeight: height * 0.4 },
    // Right peak
    { x: width * 0.8, baseWidth: width * 0.45, peakHeight: height * 0.45 },
    // Far left small peak
    { x: width * 0.05, baseWidth: width * 0.25, peakHeight: height * 0.25 },
    // Far right small peak
    { x: width * 0.95, baseWidth: width * 0.3, peakHeight: height * 0.3 },
  ]

  // Generate path for all mountains
  const generateMountainPath = () => {
    let path = `M 0 ${height}` // Start at bottom left

    peaks.forEach((peak) => {
      const leftBase = peak.x - peak.baseWidth / 2
      const rightBase = peak.x + peak.baseWidth / 2
      const peakTop = height - peak.peakHeight

      path += ` L ${leftBase} ${height}` // Bottom left of mountain
      path += ` L ${peak.x} ${peakTop}` // Peak
      path += ` L ${rightBase} ${height}` // Bottom right of mountain
    })

    path += ` L ${width} ${height}` // End at bottom right
    path += ' Z' // Close path

    return path
  }

  return (
    <Svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      style={styles.mountainSvg}
    >
      <Defs>
        <SvgLinearGradient id="mountainGradient" x1="0" y1="0" x2="0" y2="1">
          <Stop offset="0" stopColor={SYNTHWAVE_COLORS.deepNavy} stopOpacity={opacity} />
          <Stop offset="1" stopColor={SYNTHWAVE_COLORS.voidBlack} stopOpacity={opacity * 1.2} />
        </SvgLinearGradient>
      </Defs>
      <Path d={generateMountainPath()} fill="url(#mountainGradient)" />
    </Svg>
  )
}

/**
 * Horizontal glow line effect
 * Creates a glowing horizon line
 */
function HorizonGlow({ width, y }: { width: number; y: number }) {
  return (
    <LinearGradient
      colors={['transparent', SYNTHWAVE_COLORS.sunsetPink, 'transparent']}
      start={{ x: 0, y: 0.5 }}
      end={{ x: 1, y: 0.5 }}
      style={[
        styles.horizonGlow,
        {
          width: width * 0.8,
          left: width * 0.1,
          top: y,
        },
      ]}
    />
  )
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
 * Backdrop component
 * Full synthwave backdrop with gradient, mountains, and scan lines
 *
 * @example
 * ```tsx
 * <Backdrop heightRatio={0.6}>
 *   <SafeAreaView>
 *     <YourContent />
 *   </SafeAreaView>
 * </Backdrop>
 * ```
 */
export function Backdrop({
  heightRatio = 0.5,
  showScanLines = true,
  scanLineOpacity = 0.25,
  showMountains = true,
  mountainOpacity = 0.3,
  children,
  style,
  testID = 'backdrop',
}: BackdropProps) {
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

  const backdropHeight = SCREEN_HEIGHT * heightRatio
  const horizonY = backdropHeight * 0.7

  // Get gradient colors and locations from twilight sky preset
  const gradientColors = getColorsFromStops(GRADIENT_STOPS.twilightSky)
  const gradientLocations = getLocationsFromStops(GRADIENT_STOPS.twilightSky)

  return (
    <View style={[styles.container, style]} testID={testID}>
      {/* Background gradient */}
      <LinearGradient
        colors={gradientColors}
        locations={gradientLocations}
        style={[styles.gradient, { height: backdropHeight }]}
      />

      {/* Horizon glow line */}
      <HorizonGlow width={SCREEN_WIDTH} y={horizonY} />

      {/* Mountain silhouettes */}
      {showMountains && (
        <View style={[styles.mountainContainer, { top: backdropHeight * 0.4 }]}>
          <MountainSilhouette
            width={SCREEN_WIDTH}
            height={backdropHeight * 0.6}
            opacity={mountainOpacity}
          />
        </View>
      )}

      {/* Scan line overlay */}
      {showScanLines && !reduceMotion && (
        <View style={[styles.scanLineContainer, { height: backdropHeight }]}>
          <ScanLines
            preset="subtle"
            opacity={scanLineOpacity}
            enabled={showScanLines}
          />
        </View>
      )}

      {/* Content */}
      {children}
    </View>
  )
}

/**
 * Full-screen backdrop variant
 * Fills the entire screen for immersive screens
 */
export interface FullBackdropProps extends Omit<BackdropProps, 'heightRatio'> {}

export function FullBackdrop(props: FullBackdropProps) {
  return <Backdrop {...props} heightRatio={1} />
}

/**
 * Compact backdrop variant
 * Smaller backdrop for headers or cards
 */
export interface CompactBackdropProps extends Omit<BackdropProps, 'heightRatio'> {}

export function CompactBackdrop(props: CompactBackdropProps) {
  return <Backdrop {...props} heightRatio={0.3} showMountains={false} />
}

/**
 * Hero backdrop variant
 * Large backdrop (50%) ideal for hero sections
 */
export interface HeroBackdropProps extends Omit<BackdropProps, 'heightRatio'> {}

export function HeroBackdrop(props: HeroBackdropProps) {
  return <Backdrop {...props} heightRatio={0.5} />
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    overflow: 'hidden',
  },
  gradient: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
  },
  mountainContainer: {
    position: 'absolute',
    left: 0,
    right: 0,
    overflow: 'hidden',
  },
  mountainSvg: {
    // Mountain SVG positioning
  },
  horizonGlow: {
    position: 'absolute',
    height: 2,
    opacity: 0.6,
  },
  scanLineContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    overflow: 'hidden',
  },
})

export default Backdrop
