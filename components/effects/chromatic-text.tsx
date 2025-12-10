/**
 * Chromatic Aberration Text Effect Component
 * Creates RGB color separation effect on text for synthwave aesthetic
 *
 * Features:
 * - Cyan (#00FFFF) and Magenta (#FF00FF) offset shadows
 * - Configurable 1-3px horizontal offset
 * - Works with all typography variants
 * - Reduced motion support with static fallback
 */

import React from 'react'
import { View, Text, StyleSheet, AccessibilityInfo, Platform } from 'react-native'
import {
  SYNTHWAVE_COLORS,
  CHROMATIC_OFFSETS,
  type ChromaticOffset,
} from '@/constants/colors'
import { useTheme } from '@/contexts/theme-context'

export interface ChromaticTextProps {
  /**
   * Text content to display
   */
  children: string

  /**
   * Offset size for chromatic separation
   * @default 'medium'
   */
  offset?: ChromaticOffset

  /**
   * Custom horizontal offset in pixels (overrides preset)
   */
  customOffset?: number

  /**
   * Primary text color
   * @default theme text color
   */
  color?: string

  /**
   * Cyan shadow color
   * @default '#00FFFF'
   */
  cyanColor?: string

  /**
   * Magenta shadow color
   * @default '#FF00FF'
   */
  magentaColor?: string

  /**
   * Font size in pixels
   * @default 32
   */
  fontSize?: number

  /**
   * Font weight
   * @default 'bold'
   */
  fontWeight?: 'normal' | 'bold' | '400' | '500' | '600' | '700'

  /**
   * Font family
   */
  fontFamily?: string

  /**
   * Text alignment
   * @default 'center'
   */
  textAlign?: 'left' | 'center' | 'right'

  /**
   * Line height
   */
  lineHeight?: number

  /**
   * Additional style for the container
   */
  style?: object

  /**
   * Test ID for testing
   */
  testID?: string
}

/**
 * Chromatic aberration text effect
 * Creates RGB color separation for retro-futuristic aesthetic
 *
 * Implementation uses layered text elements with offset positioning
 * to create the chromatic aberration illusion.
 *
 * @example
 * ```tsx
 * <ChromaticText
 *   fontSize={40}
 *   offset="large"
 * >
 *   NoBlaze
 * </ChromaticText>
 * ```
 */
export function ChromaticText({
  children,
  offset = 'medium',
  customOffset,
  color,
  cyanColor = SYNTHWAVE_COLORS.neonCyan,
  magentaColor = SYNTHWAVE_COLORS.neonMagenta,
  fontSize = 32,
  fontWeight = 'bold',
  fontFamily,
  textAlign = 'center',
  lineHeight,
  style,
  testID = 'chromatic-text',
}: ChromaticTextProps) {
  const { colors } = useTheme()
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

  // Calculate offset value
  const offsetValue = customOffset ?? CHROMATIC_OFFSETS[offset]

  // Default to theme text color if not specified
  const textColor = color ?? colors.textPrimary

  // Common text style
  const textStyle = {
    fontSize,
    fontWeight,
    fontFamily: fontFamily ?? (fontWeight === 'bold' ? 'Inter-Bold' : 'Inter'),
    textAlign,
    lineHeight: lineHeight ?? fontSize * 1.2,
  }

  // If reduced motion is enabled, render simple text without effect
  if (reduceMotion) {
    return (
      <View style={[styles.container, style]} testID={testID}>
        <Text
          style={[textStyle, { color: textColor }]}
          accessibilityRole="text"
        >
          {children}
        </Text>
      </View>
    )
  }

  return (
    <View style={[styles.container, style]} testID={testID}>
      {/* Cyan shadow layer - offset to the left */}
      <Text
        style={[
          styles.shadowLayer,
          textStyle,
          {
            color: cyanColor,
            transform: [{ translateX: -offsetValue }],
            opacity: 0.7,
          },
        ]}
        accessibilityElementsHidden
        importantForAccessibility="no-hide-descendants"
      >
        {children}
      </Text>

      {/* Magenta shadow layer - offset to the right */}
      <Text
        style={[
          styles.shadowLayer,
          textStyle,
          {
            color: magentaColor,
            transform: [{ translateX: offsetValue }],
            opacity: 0.7,
          },
        ]}
        accessibilityElementsHidden
        importantForAccessibility="no-hide-descendants"
      >
        {children}
      </Text>

      {/* Main text layer */}
      <Text
        style={[textStyle, { color: textColor }]}
        accessibilityRole="text"
      >
        {children}
      </Text>
    </View>
  )
}

/**
 * ChromaticHeadline - Pre-configured chromatic text for headlines
 * Uses display typography settings
 */
export interface ChromaticHeadlineProps extends Omit<ChromaticTextProps, 'fontSize' | 'fontWeight'> {
  /**
   * Headline variant
   * @default 'display'
   */
  variant?: 'display' | 'display-sm' | 'h1' | 'h2'
}

const HEADLINE_VARIANTS = {
  display: { fontSize: 40, fontWeight: '700' as const },
  'display-sm': { fontSize: 32, fontWeight: '700' as const },
  h1: { fontSize: 28, fontWeight: '600' as const },
  h2: { fontSize: 22, fontWeight: '600' as const },
}

export function ChromaticHeadline({
  variant = 'display',
  ...props
}: ChromaticHeadlineProps) {
  const variantStyle = HEADLINE_VARIANTS[variant]
  return (
    <ChromaticText
      fontSize={variantStyle.fontSize}
      fontWeight={variantStyle.fontWeight}
      {...props}
    />
  )
}

/**
 * ChromaticLogo - Chromatic effect optimized for logo text
 * Uses larger offset and bolder styling
 */
export interface ChromaticLogoProps extends Omit<ChromaticTextProps, 'offset'> {
  /**
   * Size variant
   * @default 'large'
   */
  size?: 'small' | 'medium' | 'large'
}

const LOGO_SIZES = {
  small: { fontSize: 24, offset: 1 },
  medium: { fontSize: 32, offset: 2 },
  large: { fontSize: 48, offset: 3 },
}

export function ChromaticLogo({
  size = 'large',
  children = 'NoBlaze',
  ...props
}: ChromaticLogoProps) {
  const sizeConfig = LOGO_SIZES[size]
  return (
    <ChromaticText
      fontSize={sizeConfig.fontSize}
      customOffset={sizeConfig.offset}
      fontWeight="bold"
      fontFamily="Inter-Bold"
      {...props}
    >
      {children}
    </ChromaticText>
  )
}

const styles = StyleSheet.create({
  container: {
    position: 'relative',
    alignItems: 'center',
    justifyContent: 'center',
  },
  shadowLayer: {
    position: 'absolute',
  },
})

export default ChromaticText
