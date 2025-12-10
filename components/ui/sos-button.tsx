/**
 * SOS Button Component
 * Large, prominent button for triggering the SOS craving flow
 * Gold accent styling with full-width display
 */

import React from 'react'
import { Pressable, StyleSheet, View } from 'react-native'
import { Typography } from './typography'
import { useTheme } from '@/contexts/theme-context'
import { COLORS, SPACING, BORDER_RADIUS } from '@/constants/theme'

interface SOSButtonProps {
  /** Button label text */
  label: string
  /** Callback when button is pressed */
  onPress: () => void
  /** Whether the button is disabled */
  disabled?: boolean
  /** Test ID for testing */
  testID?: string
}

/**
 * SOS Button - Large, prominent call-to-action button
 * Used on the home screen to trigger the SOS craving flow
 *
 * @example
 * <SOSButton
 *   label="I want to smoke right now"
 *   onPress={() => router.push('/sos')}
 * />
 */
export function SOSButton({
  label,
  onPress,
  disabled = false,
  testID = 'sos-button',
}: SOSButtonProps) {
  const { isDark } = useTheme()

  return (
    <Pressable
      style={({ pressed }) => [
        styles.button,
        pressed && styles.pressed,
        disabled && styles.disabled,
      ]}
      onPress={onPress}
      disabled={disabled}
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityHint="Tap to get help with your craving"
      testID={testID}
    >
      <View style={styles.content}>
        {/* Alert icon circle */}
        <View style={styles.iconContainer}>
          <View style={styles.alertDot} />
        </View>
        <Typography
          variant="h3"
          weight="semibold"
          style={styles.label}
        >
          {label}
        </Typography>
      </View>
    </Pressable>
  )
}

const styles = StyleSheet.create({
  button: {
    backgroundColor: COLORS.accent.primary,
    borderRadius: BORDER_RADIUS.md,
    paddingVertical: SPACING.lg,
    paddingHorizontal: SPACING.lg,
    width: '100%',
    minHeight: 72,
    justifyContent: 'center',
    alignItems: 'center',
  },
  pressed: {
    backgroundColor: COLORS.accent.primaryLight,
    transform: [{ scale: 0.98 }],
  },
  disabled: {
    opacity: 0.5,
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: SPACING.md,
  },
  iconContainer: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: 'rgba(0,0,0,0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  alertDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#000000',
  },
  label: {
    color: '#000000',
    textAlign: 'center',
    flex: 1,
  },
})

export default SOSButton
