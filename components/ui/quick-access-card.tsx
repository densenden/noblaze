/**
 * Quick Access Card Component
 * Horizontal scrollable card for quick session access
 * Shows title, duration, and category icon
 */

import React from 'react'
import { Pressable, StyleSheet, View } from 'react-native'
import { Typography } from './typography'
import { useTheme } from '@/contexts/theme-context'
import { COLORS, SPACING, BORDER_RADIUS } from '@/constants/theme'

export type SessionCategory = 'breath' | 'yoga' | 'mind' | 'sleep' | 'create'

interface QuickAccessCardProps {
  /** Card title */
  title: string
  /** Card description */
  description: string
  /** Duration in minutes */
  duration: number
  /** Session category for icon */
  category: SessionCategory
  /** Callback when card is pressed */
  onPress: () => void
  /** Whether the card is disabled */
  disabled?: boolean
  /** Test ID for testing */
  testID?: string
}

/**
 * Category icon component
 * Renders a simple icon representation based on category
 */
function CategoryIcon({ category }: { category: SessionCategory }) {
  const iconColors = {
    breath: '#87CEEB', // Light blue
    yoga: '#90EE90',   // Light green
    mind: '#DDA0DD',   // Plum
    sleep: '#4169E1',  // Royal blue
    create: '#FFB347', // Pastel orange
  }

  const color = iconColors[category]

  return (
    <View style={[styles.iconContainer, { backgroundColor: color + '20' }]}>
      <View style={[styles.iconDot, { backgroundColor: color }]} />
    </View>
  )
}

/**
 * Quick Access Card - Compact card for fast session navigation
 * Used in horizontal scroll list on home screen
 *
 * @example
 * <QuickAccessCard
 *   title="3-Minute Reset"
 *   description="Quick breath reset"
 *   duration={3}
 *   category="breath"
 *   onPress={() => router.push('/session/123')}
 * />
 */
export function QuickAccessCard({
  title,
  description,
  duration,
  category,
  onPress,
  disabled = false,
  testID,
}: QuickAccessCardProps) {
  const { colors } = useTheme()

  return (
    <Pressable
      style={({ pressed }) => [
        styles.card,
        { backgroundColor: colors.surface, borderColor: colors.borderColor },
        pressed && styles.pressed,
        disabled && styles.disabled,
      ]}
      onPress={onPress}
      disabled={disabled}
      accessibilityRole="button"
      accessibilityLabel={`${title}, ${duration} minutes`}
      accessibilityHint="Tap to start this session"
      testID={testID}
    >
      <View style={styles.header}>
        <CategoryIcon category={category} />
        <View style={styles.durationBadge}>
          <Typography variant="small" weight="medium" color="secondary">
            {duration} min
          </Typography>
        </View>
      </View>

      <Typography
        variant="body"
        weight="semibold"
        numberOfLines={2}
        style={styles.title}
      >
        {title}
      </Typography>

      <Typography
        variant="caption"
        color="secondary"
        numberOfLines={1}
        style={styles.description}
      >
        {description}
      </Typography>
    </Pressable>
  )
}

const styles = StyleSheet.create({
  card: {
    width: 160,
    padding: SPACING.md,
    borderRadius: BORDER_RADIUS.md,
    borderWidth: StyleSheet.hairlineWidth,
    marginRight: SPACING.sm,
  },
  pressed: {
    opacity: 0.9,
    transform: [{ scale: 0.98 }],
  },
  disabled: {
    opacity: 0.5,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.sm,
  },
  iconContainer: {
    width: 32,
    height: 32,
    borderRadius: BORDER_RADIUS.sm,
    justifyContent: 'center',
    alignItems: 'center',
  },
  iconDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
  },
  durationBadge: {
    paddingHorizontal: SPACING.xs,
    paddingVertical: 2,
  },
  title: {
    marginBottom: SPACING.xs,
  },
  description: {
    // No additional styles needed
  },
})

export default QuickAccessCard
