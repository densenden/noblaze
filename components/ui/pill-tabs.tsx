/**
 * PillTabs Component
 * Horizontal navigation tabs with pill-style design
 * Includes accessibility support for VoiceOver/TalkBack
 */

import React from 'react'
import {
  View,
  ScrollView,
  Pressable,
  StyleSheet,
} from 'react-native'
import { Typography } from './typography'
import { useTheme } from '@/contexts/theme-context'
import { COLORS, SPACING, BORDER_RADIUS } from '@/constants/theme'

export interface TabItem {
  /** Unique identifier for the tab */
  key: string
  /** Display label */
  label: string
  /** Optional icon component */
  icon?: React.ReactNode
}

export interface PillTabsProps {
  /** Array of tab items */
  tabs: TabItem[]
  /** Currently active tab key */
  activeTab: string
  /** Callback when tab is selected */
  onTabChange: (key: string) => void
  /** Enable horizontal scrolling for many tabs */
  scrollable?: boolean
  /** Full width tabs (equal distribution) */
  fullWidth?: boolean
  /** Accessibility label for the tab group */
  accessibilityLabel?: string
  /** Additional className for NativeWind styles */
  className?: string
}

/**
 * PillTabs component for horizontal navigation
 *
 * @example
 * const tabs = [
 *   { key: 'home', label: 'Home' },
 *   { key: 'explore', label: 'Explore' },
 *   { key: 'profile', label: 'Profile' },
 * ]
 *
 * <PillTabs
 *   tabs={tabs}
 *   activeTab={activeTab}
 *   onTabChange={setActiveTab}
 *   accessibilityLabel="Main navigation"
 * />
 */
export function PillTabs({
  tabs,
  activeTab,
  onTabChange,
  scrollable = false,
  fullWidth = false,
  accessibilityLabel = 'Tab navigation',
  className,
}: PillTabsProps) {
  const { isDark, colors } = useTheme()

  const renderTabs = () => (
    <View
      style={[
        styles.tabsContainer,
        {
          backgroundColor: isDark
            ? 'rgba(255,255,255,0.05)'
            : 'rgba(0,0,0,0.05)',
        },
        fullWidth && styles.fullWidth,
      ]}
      accessibilityRole="tablist"
      accessibilityLabel={accessibilityLabel}
    >
      {tabs.map((tab, index) => {
        const isActive = tab.key === activeTab

        return (
          <Pressable
            key={tab.key}
            style={[
              styles.tab,
              fullWidth && styles.tabFullWidth,
              isActive && [
                styles.activeTab,
                {
                  backgroundColor: isDark
                    ? colors.surface
                    : '#FFFFFF',
                },
              ],
            ]}
            onPress={() => onTabChange(tab.key)}
            accessibilityRole="tab"
            accessibilityState={{ selected: isActive }}
            accessibilityLabel={`${tab.label}, tab ${index + 1} of ${tabs.length}`}
            accessibilityHint={isActive ? undefined : `Double tap to switch to ${tab.label}`}
          >
            {tab.icon && (
              <View style={styles.tabIcon}>{tab.icon}</View>
            )}
            <Typography
              variant="caption"
              weight={isActive ? 'semibold' : 'regular'}
              color={isActive ? 'primary' : 'secondary'}
              style={isActive ? { color: colors.textPrimary } : undefined}
            >
              {tab.label}
            </Typography>
          </Pressable>
        )
      })}
    </View>
  )

  if (scrollable) {
    return (
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scrollContainer}
        accessibilityRole="tablist"
      >
        {renderTabs()}
      </ScrollView>
    )
  }

  return renderTabs()
}

/**
 * Individual Pill Tab for standalone use
 */
export interface PillTabProps {
  /** Display label */
  label: string
  /** Whether tab is selected */
  selected?: boolean
  /** Callback when pressed */
  onPress?: () => void
  /** Optional icon */
  icon?: React.ReactNode
  /** Accessibility hint */
  accessibilityHint?: string
}

export function PillTab({
  label,
  selected = false,
  onPress,
  icon,
  accessibilityHint,
}: PillTabProps) {
  const { isDark, colors } = useTheme()

  return (
    <Pressable
      style={[
        styles.standaloneTab,
        {
          backgroundColor: selected
            ? COLORS.accent.primary
            : isDark
            ? 'rgba(255,255,255,0.1)'
            : 'rgba(0,0,0,0.1)',
        },
      ]}
      onPress={onPress}
      accessibilityRole="tab"
      accessibilityState={{ selected }}
      accessibilityLabel={label}
      accessibilityHint={accessibilityHint}
    >
      {icon && <View style={styles.tabIcon}>{icon}</View>}
      <Typography
        variant="caption"
        weight={selected ? 'semibold' : 'regular'}
        style={{
          color: selected
            ? '#000000'
            : colors.textPrimary,
        }}
      >
        {label}
      </Typography>
    </Pressable>
  )
}

/**
 * Segmented Pill Tabs - Gold accent on active
 */
export function SegmentedTabs({
  tabs,
  activeTab,
  onTabChange,
  accessibilityLabel = 'Segmented control',
}: Omit<PillTabsProps, 'scrollable' | 'fullWidth'> & { accessibilityLabel?: string }) {
  const { isDark, colors } = useTheme()

  return (
    <View
      style={[
        styles.segmentedContainer,
        {
          backgroundColor: isDark
            ? 'rgba(255,255,255,0.05)'
            : 'rgba(0,0,0,0.05)',
        },
      ]}
      accessibilityRole="tablist"
      accessibilityLabel={accessibilityLabel}
    >
      {tabs.map((tab, index) => {
        const isActive = tab.key === activeTab

        return (
          <Pressable
            key={tab.key}
            style={[
              styles.segmentedTab,
              isActive && [
                styles.segmentedActiveTab,
                { backgroundColor: COLORS.accent.primary },
              ],
            ]}
            onPress={() => onTabChange(tab.key)}
            accessibilityRole="tab"
            accessibilityState={{ selected: isActive }}
            accessibilityLabel={`${tab.label}, tab ${index + 1} of ${tabs.length}`}
          >
            <Typography
              variant="caption"
              weight={isActive ? 'semibold' : 'regular'}
              style={{
                color: isActive ? '#000000' : colors.textSecondary,
              }}
            >
              {tab.label}
            </Typography>
          </Pressable>
        )
      })}
    </View>
  )
}

const styles = StyleSheet.create({
  scrollContainer: {
    paddingHorizontal: SPACING.md,
  },
  tabsContainer: {
    flexDirection: 'row',
    borderRadius: BORDER_RADIUS.full,
    padding: 4,
  },
  fullWidth: {
    flex: 1,
  },
  tab: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    // Ensure minimum touch target of 44pt
    minHeight: 44,
    paddingVertical: SPACING.sm,
    paddingHorizontal: SPACING.md,
    borderRadius: BORDER_RADIUS.full,
  },
  tabFullWidth: {
    flex: 1,
  },
  activeTab: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  tabIcon: {
    marginRight: SPACING.xs,
  },
  standaloneTab: {
    flexDirection: 'row',
    alignItems: 'center',
    // Ensure minimum touch target of 44pt
    minHeight: 44,
    paddingVertical: SPACING.sm,
    paddingHorizontal: SPACING.md,
    borderRadius: BORDER_RADIUS.full,
  },
  segmentedContainer: {
    flexDirection: 'row',
    borderRadius: BORDER_RADIUS.sm,
    padding: 2,
  },
  segmentedTab: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    // Ensure minimum touch target of 44pt
    minHeight: 44,
    paddingVertical: SPACING.sm,
    paddingHorizontal: SPACING.md,
    borderRadius: BORDER_RADIUS.sm - 2,
  },
  segmentedActiveTab: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.15,
    shadowRadius: 2,
    elevation: 2,
  },
})
