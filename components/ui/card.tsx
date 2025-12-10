/**
 * Card Component
 * Container component with dark surface styling and subtle borders
 */

import React from 'react'
import { View, ViewProps, StyleSheet, Pressable, PressableProps } from 'react-native'
import { useTheme } from '@/contexts/theme-context'
import { BORDER_RADIUS, SPACING, COLORS } from '@/constants/theme'

export type CardVariant = 'default' | 'elevated' | 'accent' | 'outline'

export interface CardProps extends ViewProps {
  /** Visual variant of the card */
  variant?: CardVariant
  /** Padding size preset */
  padding?: 'none' | 'sm' | 'md' | 'lg'
  /** Border radius size */
  rounded?: 'sm' | 'md' | 'lg'
  /** Make the card pressable */
  pressable?: boolean
  /** Callback when card is pressed (only if pressable) */
  onPress?: () => void
  /** Selected state (shows gold border) */
  selected?: boolean
  /** Additional className for NativeWind styles */
  className?: string
  children: React.ReactNode
}

const paddingMap = {
  none: 0,
  sm: SPACING.sm,
  md: SPACING.md,
  lg: SPACING.lg,
}

const radiusMap = {
  sm: BORDER_RADIUS.sm,
  md: BORDER_RADIUS.md,
  lg: BORDER_RADIUS.lg,
}

/**
 * Card component for containing grouped content
 *
 * @example
 * <Card variant="default" padding="md">
 *   <Typography>Card content</Typography>
 * </Card>
 *
 * <Card variant="accent" pressable onPress={() => {}}>
 *   <Typography>Pressable accent card</Typography>
 * </Card>
 */
export function Card({
  variant = 'default',
  padding = 'md',
  rounded = 'md',
  pressable = false,
  onPress,
  selected = false,
  style,
  className,
  children,
  ...props
}: CardProps) {
  const { isDark, colors } = useTheme()

  const getBackgroundColor = () => {
    switch (variant) {
      case 'default':
        return colors.surface
      case 'elevated':
        return colors.surfaceAlt
      case 'accent':
        return COLORS.accent.primary
      case 'outline':
        return 'transparent'
      default:
        return colors.surface
    }
  }

  const getBorderColor = () => {
    if (selected) {
      return COLORS.accent.primary
    }
    switch (variant) {
      case 'outline':
        return colors.borderColor
      case 'default':
      case 'elevated':
        return colors.borderColor
      case 'accent':
        return 'transparent'
      default:
        return colors.borderColor
    }
  }

  const cardStyle = [
    styles.base,
    {
      backgroundColor: getBackgroundColor(),
      borderColor: getBorderColor(),
      borderWidth: variant === 'outline' || selected ? 1 : StyleSheet.hairlineWidth,
      borderRadius: radiusMap[rounded],
      padding: paddingMap[padding],
    },
    selected && styles.selected,
    style,
  ]

  if (pressable && onPress) {
    return (
      <Pressable
        style={({ pressed }) => [
          ...cardStyle,
          pressed && styles.pressed,
        ]}
        onPress={onPress}
        accessibilityRole="button"
        {...(props as PressableProps)}
      >
        {children}
      </Pressable>
    )
  }

  return (
    <View style={cardStyle} {...props}>
      {children}
    </View>
  )
}

const styles = StyleSheet.create({
  base: {
    overflow: 'hidden',
  },
  selected: {
    borderWidth: 2,
  },
  pressed: {
    opacity: 0.9,
    transform: [{ scale: 0.98 }],
  },
})

/**
 * Accent Card - Gold background variant
 */
export function AccentCard(props: Omit<CardProps, 'variant'>) {
  return <Card variant="accent" {...props} />
}

/**
 * Elevated Card - Slightly elevated appearance
 */
export function ElevatedCard(props: Omit<CardProps, 'variant'>) {
  return <Card variant="elevated" {...props} />
}

/**
 * Outline Card - Transparent with border
 */
export function OutlineCard(props: Omit<CardProps, 'variant'>) {
  return <Card variant="outline" {...props} />
}
