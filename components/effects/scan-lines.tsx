/**
 * Scan Line Overlay Component
 * Creates horizontal scan line texture for synthwave/retro aesthetic
 *
 * Features:
 * - Configurable line spacing (2-4px)
 * - Configurable opacity (20-40%)
 * - Works as overlay on images and backgrounds
 * - Reduced motion support
 */

import React, { useMemo } from 'react'
import { View, StyleSheet, useWindowDimensions, AccessibilityInfo } from 'react-native'
import { SCAN_LINE_PRESETS, type ScanLinePreset } from '@/constants/colors'

export interface ScanLinesProps {
  /**
   * Preset configuration for scan lines
   * @default 'default'
   */
  preset?: ScanLinePreset

  /**
   * Custom line spacing in pixels (overrides preset)
   * Value should be between 2-4px
   */
  spacing?: number

  /**
   * Custom opacity value (overrides preset)
   * Value should be between 0.2-0.4
   */
  opacity?: number

  /**
   * Line color
   * @default '#000000'
   */
  lineColor?: string

  /**
   * Whether the scan lines should animate (subtle flicker)
   * @default false
   */
  animated?: boolean

  /**
   * Whether to render the overlay
   * Useful for conditionally disabling the effect
   * @default true
   */
  enabled?: boolean

  /**
   * Test ID for testing
   */
  testID?: string
}

/**
 * Horizontal scan line overlay component
 * Apply over images, backgrounds, or visualizations for retro effect
 *
 * @example
 * ```tsx
 * <View style={{ position: 'relative' }}>
 *   <Image source={heroImage} style={styles.image} />
 *   <ScanLines preset="subtle" />
 * </View>
 * ```
 */
export function ScanLines({
  preset = 'default',
  spacing: customSpacing,
  opacity: customOpacity,
  lineColor = '#000000',
  animated = false,
  enabled = true,
  testID = 'scan-lines',
}: ScanLinesProps) {
  const { height } = useWindowDimensions()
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

  // Get final spacing and opacity values
  const presetConfig = SCAN_LINE_PRESETS[preset]
  const spacing = customSpacing ?? presetConfig.spacing
  const opacity = customOpacity ?? presetConfig.opacity

  // Generate scan line elements
  const scanLines = useMemo(() => {
    if (!enabled) return null

    const lineCount = Math.ceil(height / spacing)
    const lines: React.ReactElement[] = []

    for (let i = 0; i < lineCount; i++) {
      lines.push(
        <View
          key={i}
          style={[
            styles.scanLine,
            {
              top: i * spacing,
              height: 1,
              backgroundColor: lineColor,
              opacity: opacity,
            },
          ]}
        />
      )
    }

    return lines
  }, [enabled, height, spacing, lineColor, opacity])

  if (!enabled) return null

  // Disable animation if reduced motion is enabled
  const shouldAnimate = animated && !reduceMotion

  return (
    <View
      style={[
        styles.container,
        shouldAnimate && styles.animated,
      ]}
      pointerEvents="none"
      testID={testID}
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
    >
      {scanLines}
    </View>
  )
}

/**
 * Scan line overlay for images
 * Wraps children and applies scan line effect over them
 *
 * @example
 * ```tsx
 * <ScanLineOverlay preset="subtle">
 *   <Image source={heroImage} style={styles.image} />
 * </ScanLineOverlay>
 * ```
 */
export interface ScanLineOverlayProps extends ScanLinesProps {
  children: React.ReactNode
  /**
   * Container style
   */
  style?: object
}

export function ScanLineOverlay({
  children,
  style,
  ...scanLineProps
}: ScanLineOverlayProps) {
  return (
    <View style={[styles.overlayContainer, style]}>
      {children}
      <ScanLines {...scanLineProps} />
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    ...StyleSheet.absoluteFillObject,
    overflow: 'hidden',
  },
  scanLine: {
    position: 'absolute',
    left: 0,
    right: 0,
  },
  animated: {
    // Animation would be handled by Animated API if needed
    // For now, static lines are preferred for performance
  },
  overlayContainer: {
    position: 'relative',
    overflow: 'hidden',
  },
})

export default ScanLines
