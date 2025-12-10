/**
 * Button Component
 * Primary and secondary button variants with size options
 */

import React from 'react'
import {
  Pressable,
  PressableProps,
  StyleSheet,
  ActivityIndicator,
  View,
  ViewStyle,
  StyleProp,
} from 'react-native'
import { Typography } from './typography'
import { useTheme } from '@/contexts/theme-context'
import { COLORS, BUTTON_SIZES, BORDER_RADIUS } from '@/constants/theme'

export type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost'
export type ButtonSize = 'sm' | 'md' | 'lg'

export interface ButtonProps extends Omit<PressableProps, 'children' | 'style'> {
  /** Button text content */
  children: string
  /** Visual variant of the button */
  variant?: ButtonVariant
  /** Size of the button */
  size?: ButtonSize
  /** Full width button */
  fullWidth?: boolean
  /** Show loading spinner */
  loading?: boolean
  /** Disable the button */
  disabled?: boolean
  /** Left icon component */
  leftIcon?: React.ReactNode
  /** Right icon component */
  rightIcon?: React.ReactNode
  /** Additional style */
  style?: StyleProp<ViewStyle>
  /** Additional className for NativeWind styles */
  className?: string
}

/**
 * Button component with multiple variants and sizes
 *
 * @example
 * <Button variant="primary" size="lg">Get Started</Button>
 * <Button variant="secondary">Cancel</Button>
 * <Button variant="outline" loading>Loading...</Button>
 */
export function Button({
  children,
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  loading = false,
  disabled = false,
  leftIcon,
  rightIcon,
  style,
  className,
  ...props
}: ButtonProps) {
  const { isDark, colors } = useTheme()
  const sizeConfig = BUTTON_SIZES[size]

  const getBackgroundColor = (pressed: boolean) => {
    if (disabled) {
      return isDark ? '#333333' : '#CCCCCC'
    }

    switch (variant) {
      case 'primary':
        return pressed ? COLORS.accent.primaryLight : COLORS.accent.primary
      case 'secondary':
        return pressed
          ? isDark ? '#3A3A3A' : '#D5D5D5'
          : isDark ? COLORS.surface.darkAlt : COLORS.surface.lightAlt
      case 'outline':
      case 'ghost':
        return pressed
          ? isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.05)'
          : 'transparent'
      default:
        return COLORS.accent.primary
    }
  }

  const getBorderColor = () => {
    if (variant === 'outline') {
      return isDark ? 'rgba(255,255,255,0.2)' : 'rgba(0,0,0,0.2)'
    }
    return 'transparent'
  }

  const getTextColor = () => {
    if (disabled) {
      return isDark ? '#666666' : '#999999'
    }

    switch (variant) {
      case 'primary':
        return '#000000' // Dark text on gold background
      case 'secondary':
        return colors.textPrimary
      case 'outline':
      case 'ghost':
        return colors.textPrimary
      default:
        return '#000000'
    }
  }

  const getFontSize = () => {
    switch (size) {
      case 'sm':
        return 14
      case 'md':
        return 16
      case 'lg':
        return 18
      default:
        return 16
    }
  }

  return (
    <Pressable
      style={({ pressed }) => {
        const baseStyles: ViewStyle[] = [
          styles.base,
          {
            height: sizeConfig.height,
            paddingHorizontal: sizeConfig.paddingHorizontal,
            backgroundColor: getBackgroundColor(pressed),
            borderColor: getBorderColor(),
            borderWidth: variant === 'outline' ? 1 : 0,
            opacity: disabled ? 0.6 : 1,
          },
        ]
        if (fullWidth) {
          baseStyles.push(styles.fullWidth)
        }
        if (style) {
          baseStyles.push(style as ViewStyle)
        }
        return baseStyles
      }}
      disabled={disabled || loading}
      accessibilityRole="button"
      accessibilityState={{ disabled: disabled || loading }}
      {...props}
    >
      {loading ? (
        <ActivityIndicator
          size="small"
          color={variant === 'primary' ? '#000000' : colors.textPrimary}
        />
      ) : (
        <View style={styles.content}>
          {leftIcon && <View style={styles.iconLeft}>{leftIcon}</View>}
          <Typography
            variant={size === 'sm' ? 'caption' : 'body'}
            weight="semibold"
            style={{ color: getTextColor(), fontSize: getFontSize() }}
          >
            {children}
          </Typography>
          {rightIcon && <View style={styles.iconRight}>{rightIcon}</View>}
        </View>
      )}
    </Pressable>
  )
}

const styles = StyleSheet.create({
  base: {
    borderRadius: BORDER_RADIUS.sm,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
  },
  fullWidth: {
    width: '100%',
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconLeft: {
    marginRight: 8,
  },
  iconRight: {
    marginLeft: 8,
  },
})
