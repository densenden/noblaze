/**
 * Typography Component
 * Text component with predefined style variants matching the NoBlaze design system
 */

import React from 'react'
import { Text as RNText, TextProps as RNTextProps, StyleSheet } from 'react-native'
import { useTheme } from '@/contexts/theme-context'

export type TypographyVariant =
  | 'display'
  | 'display-sm'
  | 'h1'
  | 'h2'
  | 'h3'
  | 'body'
  | 'caption'
  | 'small'

export type TypographyWeight = 'regular' | 'medium' | 'semibold' | 'bold'

export type TypographyColor = 'primary' | 'secondary' | 'accent' | 'success' | 'error' | 'warning'

export interface TypographyProps extends RNTextProps {
  /** Typography variant determining size and line height */
  variant?: TypographyVariant
  /** Font weight override */
  weight?: TypographyWeight
  /** Text color variant */
  color?: TypographyColor
  /** Center text alignment */
  center?: boolean
  /** Additional className for NativeWind styles */
  className?: string
  children: React.ReactNode
}

const variantStyles: Record<TypographyVariant, object> = {
  display: {
    fontSize: 40,
    lineHeight: 44,
    fontFamily: 'Inter-Bold',
  },
  'display-sm': {
    fontSize: 32,
    lineHeight: 35,
    fontFamily: 'Inter-Bold',
  },
  h1: {
    fontSize: 28,
    lineHeight: 34,
    fontFamily: 'Inter-SemiBold',
  },
  h2: {
    fontSize: 22,
    lineHeight: 29,
    fontFamily: 'Inter-SemiBold',
  },
  h3: {
    fontSize: 18,
    lineHeight: 25,
    fontFamily: 'Inter-Medium',
  },
  body: {
    fontSize: 16,
    lineHeight: 24,
    fontFamily: 'Inter',
  },
  caption: {
    fontSize: 14,
    lineHeight: 20,
    fontFamily: 'Inter',
  },
  small: {
    fontSize: 12,
    lineHeight: 16,
    fontFamily: 'Inter',
  },
}

const weightToFont: Record<TypographyWeight, string> = {
  regular: 'Inter',
  medium: 'Inter-Medium',
  semibold: 'Inter-SemiBold',
  bold: 'Inter-Bold',
}

/**
 * Typography component for consistent text styling across the app
 *
 * @example
 * <Typography variant="h1">Heading</Typography>
 * <Typography variant="body" color="secondary">Body text</Typography>
 * <Typography variant="caption" weight="medium">Caption</Typography>
 */
export function Typography({
  variant = 'body',
  weight,
  color = 'primary',
  center = false,
  style,
  className,
  children,
  ...props
}: TypographyProps) {
  const { isDark, colors } = useTheme()

  const getTextColor = () => {
    switch (color) {
      case 'primary':
        return colors.textPrimary
      case 'secondary':
        return colors.textSecondary
      case 'accent':
        return colors.accent.primary
      case 'success':
        return colors.success
      case 'error':
        return colors.error
      case 'warning':
        return colors.warning
      default:
        return colors.textPrimary
    }
  }

  const baseStyle = variantStyles[variant]
  const fontFamily = weight ? weightToFont[weight] : undefined

  return (
    <RNText
      style={[
        baseStyle,
        fontFamily && { fontFamily },
        { color: getTextColor() },
        center && styles.center,
        style,
      ]}
      className={className}
      {...props}
    >
      {children}
    </RNText>
  )
}

const styles = StyleSheet.create({
  center: {
    textAlign: 'center',
  },
})

// Convenience components for common variants
export function DisplayText(props: Omit<TypographyProps, 'variant'>) {
  return <Typography variant="display" {...props} />
}

export function Heading1(props: Omit<TypographyProps, 'variant'>) {
  return <Typography variant="h1" {...props} />
}

export function Heading2(props: Omit<TypographyProps, 'variant'>) {
  return <Typography variant="h2" {...props} />
}

export function Heading3(props: Omit<TypographyProps, 'variant'>) {
  return <Typography variant="h3" {...props} />
}

export function BodyText(props: Omit<TypographyProps, 'variant'>) {
  return <Typography variant="body" {...props} />
}

export function CaptionText(props: Omit<TypographyProps, 'variant'>) {
  return <Typography variant="caption" {...props} />
}

export function SmallText(props: Omit<TypographyProps, 'variant'>) {
  return <Typography variant="small" {...props} />
}
