/**
 * Input Component
 * Text input with dark styling and various states
 */

import React, { useState, forwardRef } from 'react'
import {
  TextInput,
  TextInputProps,
  View,
  StyleSheet,
  Pressable,
  TextStyle,
  StyleProp,
} from 'react-native'
import { Typography } from './typography'
import { useTheme } from '@/contexts/theme-context'
import { COLORS, BORDER_RADIUS, SPACING } from '@/constants/theme'

export interface InputProps extends TextInputProps {
  /** Label text displayed above the input */
  label?: string
  /** Helper text displayed below the input */
  helperText?: string
  /** Error message (shows error state when provided) */
  error?: string
  /** Left icon component */
  leftIcon?: React.ReactNode
  /** Right icon component */
  rightIcon?: React.ReactNode
  /** Callback for right icon press */
  onRightIconPress?: () => void
  /** Full width input */
  fullWidth?: boolean
  /** Additional className for NativeWind styles */
  className?: string
}

/**
 * Input component with label and error support
 *
 * @example
 * <Input
 *   label="Email"
 *   placeholder="Enter your email"
 *   keyboardType="email-address"
 * />
 *
 * <Input
 *   label="Password"
 *   placeholder="Enter password"
 *   secureTextEntry
 *   error="Password is required"
 * />
 */
export const Input = forwardRef<TextInput, InputProps>(function Input(
  {
    label,
    helperText,
    error,
    leftIcon,
    rightIcon,
    onRightIconPress,
    fullWidth = true,
    style,
    className,
    ...props
  },
  ref
) {
  const { isDark, colors } = useTheme()
  const [isFocused, setIsFocused] = useState(false)

  const hasError = Boolean(error)

  const getBorderColor = () => {
    if (hasError) return COLORS.error
    if (isFocused) return COLORS.accent.primary
    return colors.borderColor
  }

  const inputStyles: StyleProp<TextStyle>[] = [
    styles.input,
    {
      color: colors.textPrimary,
    },
  ]

  if (leftIcon) {
    inputStyles.push(styles.inputWithLeftIcon)
  }

  if (rightIcon) {
    inputStyles.push(styles.inputWithRightIcon)
  }

  if (style) {
    inputStyles.push(style as TextStyle)
  }

  return (
    <View style={[styles.container, fullWidth && styles.fullWidth]}>
      {label && (
        <Typography
          variant="caption"
          color="secondary"
          style={styles.label}
        >
          {label}
        </Typography>
      )}

      <View
        style={[
          styles.inputContainer,
          {
            backgroundColor: colors.surface,
            borderColor: getBorderColor(),
          },
          isFocused && styles.focused,
          hasError && styles.error,
        ]}
      >
        {leftIcon && <View style={styles.leftIcon}>{leftIcon}</View>}

        <TextInput
          ref={ref}
          style={inputStyles}
          placeholderTextColor={colors.textSecondary}
          onFocus={(e) => {
            setIsFocused(true)
            props.onFocus?.(e)
          }}
          onBlur={(e) => {
            setIsFocused(false)
            props.onBlur?.(e)
          }}
          accessibilityLabel={label}
          {...props}
        />

        {rightIcon && (
          <Pressable
            style={styles.rightIcon}
            onPress={onRightIconPress}
            disabled={!onRightIconPress}
            accessibilityRole={onRightIconPress ? 'button' : undefined}
          >
            {rightIcon}
          </Pressable>
        )}
      </View>

      {(helperText || error) && (
        <Typography
          variant="small"
          color={hasError ? 'error' : 'secondary'}
          style={styles.helperText}
        >
          {error || helperText}
        </Typography>
      )}
    </View>
  )
})

const styles = StyleSheet.create({
  container: {
    marginVertical: SPACING.xs,
  },
  fullWidth: {
    width: '100%',
  },
  label: {
    marginBottom: SPACING.xs,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: BORDER_RADIUS.sm,
    minHeight: 48,
  },
  focused: {
    borderWidth: 2,
  },
  error: {
    borderWidth: 2,
  },
  input: {
    flex: 1,
    fontFamily: 'Inter',
    fontSize: 16,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
  },
  inputWithLeftIcon: {
    paddingLeft: SPACING.xs,
  },
  inputWithRightIcon: {
    paddingRight: SPACING.xs,
  },
  leftIcon: {
    paddingLeft: SPACING.md,
  },
  rightIcon: {
    paddingRight: SPACING.md,
  },
  helperText: {
    marginTop: SPACING.xs,
  },
})
