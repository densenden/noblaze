/**
 * SOS Flow - Screen 2: Time Selection
 * Second screen of the SOS craving intervention flow
 * Asks user how much time they have available
 * Single selection with 3 large cards (3 min, 10 min, 20+ min)
 */

import React from 'react'
import { View, StyleSheet, Pressable } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { useRouter, Href } from 'expo-router'
import { useTranslation } from 'react-i18next'
import { Typography } from '@/components/ui/typography'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { useTheme } from '@/contexts/theme-context'
import { useSos, SosTime } from '@/contexts/sos-context'
import { SPACING, COLORS, BORDER_RADIUS } from '@/constants/theme'

// Time options with their translation keys and display values
interface TimeOption {
  key: SosTime
  labelKey: string
  descKey: string
  displayTime: string
  icon: string
}

const TIME_OPTIONS: TimeOption[] = [
  {
    key: 'short',
    labelKey: 'sos.time.short',
    descKey: 'sos.time.shortDesc',
    displayTime: '3',
    icon: '️',
  },
  {
    key: 'medium',
    labelKey: 'sos.time.medium',
    descKey: 'sos.time.mediumDesc',
    displayTime: '10',
    icon: '️',
  },
  {
    key: 'long',
    labelKey: 'sos.time.long',
    descKey: 'sos.time.longDesc',
    displayTime: '20+',
    icon: '️',
  },
]

/**
 * Time Card component
 * Large selectable card for time options
 */
function TimeCard({
  time,
  displayTime,
  label,
  description,
  selected,
  onSelect,
}: {
  time: SosTime
  displayTime: string
  label: string
  description: string
  selected: boolean
  onSelect: () => void
}) {
  const { colors } = useTheme()

  return (
    <Pressable
      onPress={onSelect}
      accessibilityRole="radio"
      accessibilityState={{ checked: selected }}
      accessibilityLabel={`${label}, ${description}`}
    >
      <Card
        variant="default"
        padding="lg"
        rounded="md"
        selected={selected}
        style={[
          styles.timeCard,
          selected && styles.timeCardSelected,
        ]}
      >
        <View style={styles.timeCardContent}>
          {/* Time display */}
          <View style={styles.timeDisplay}>
            <Typography
              variant="display"
              weight="bold"
              style={{
                color: selected ? COLORS.accent.primary : colors.textPrimary,
              }}
            >
              {displayTime}
            </Typography>
            <Typography
              variant="caption"
              color={selected ? 'accent' : 'secondary'}
              style={styles.minLabel}
            >
              min
            </Typography>
          </View>

          {/* Labels */}
          <View style={styles.timeLabels}>
            <Typography
              variant="body"
              weight={selected ? 'semibold' : 'regular'}
            >
              {label}
            </Typography>
            <Typography variant="caption" color="secondary">
              {description}
            </Typography>
          </View>

          {/* Selection indicator */}
          <View
            style={[
              styles.selectionIndicator,
              {
                backgroundColor: selected
                  ? COLORS.accent.primary
                  : colors.surface,
                borderColor: selected
                  ? COLORS.accent.primary
                  : colors.borderColor,
              },
            ]}
          >
            {selected && <View style={styles.selectionDot} />}
          </View>
        </View>
      </Card>
    </Pressable>
  )
}

/**
 * Close button for the top right corner
 */
function CloseButton({ onPress }: { onPress: () => void }) {
  return (
    <Pressable
      onPress={onPress}
      style={styles.closeButton}
      accessibilityRole="button"
      accessibilityLabel="Close and return home"
    >
      <Typography variant="h3" color="secondary">
        &#x2715;
      </Typography>
    </Pressable>
  )
}

export default function SosTimeScreen() {
  const router = useRouter()
  const { t } = useTranslation()
  const { colors } = useTheme()
  const { mood, time, setTime, canProceedToRecommendations } = useSos()

  const handleSelectTime = (selected: SosTime) => {
    setTime(selected)
  }

  const handleNext = () => {
    if (canProceedToRecommendations()) {
      router.push('/(sos)/recommendations' as Href)
    }
  }

  const handleBack = () => {
    router.back()
  }

  const handleClose = () => {
    router.replace('/' as Href)
  }

  // Get mood label for display
  const getMoodLabel = () => {
    if (!mood) return ''
    return t(`sos.mood.${mood}`)
  }

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={styles.content}>
        {/* Header with close button */}
        <View style={styles.header}>
          <Pressable
            onPress={handleBack}
            style={styles.backButton}
            accessibilityRole="button"
            accessibilityLabel={t('common.back')}
          >
            <Typography variant="body" color="secondary">
              &#8592; {t('common.back')}
            </Typography>
          </Pressable>
          <CloseButton onPress={handleClose} />
        </View>

        {/* Context badge showing selected mood */}
        {mood && (
          <View style={styles.contextBadge}>
            <Typography variant="caption" color="secondary">
              {t('sos.mood.title')}: <Typography variant="caption" color="accent">{getMoodLabel()}</Typography>
            </Typography>
          </View>
        )}

        {/* Question */}
        <View style={styles.questionSection}>
          <Typography variant="h1" weight="bold" style={styles.question}>
            {t('sos.time.title')}
          </Typography>
          <Typography variant="body" color="secondary">
            {t('sos.time.subtitle')}
          </Typography>
        </View>

        {/* Time Cards */}
        <View style={styles.timeCardsSection}>
          {TIME_OPTIONS.map((option) => (
            <TimeCard
              key={option.key}
              time={option.key}
              displayTime={option.displayTime}
              label={t(option.labelKey)}
              description={t(option.descKey)}
              selected={time === option.key}
              onSelect={() => handleSelectTime(option.key)}
            />
          ))}
        </View>

        {/* Spacer */}
        <View style={styles.spacer} />

        {/* Show Options Button */}
        <View style={styles.buttonSection}>
          <Button
            variant="primary"
            size="lg"
            fullWidth
            onPress={handleNext}
            disabled={!canProceedToRecommendations()}
            accessibilityLabel={t('sos.options.showOptions')}
          >
            {t('sos.options.showOptions')}
          </Button>
        </View>
      </View>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    paddingHorizontal: SPACING.lg,
    paddingTop: SPACING.md,
    paddingBottom: SPACING.xl,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.md,
  },
  backButton: {
    padding: SPACING.xs,
  },
  closeButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  contextBadge: {
    marginBottom: SPACING.lg,
  },
  questionSection: {
    marginBottom: SPACING.xl,
  },
  question: {
    marginBottom: SPACING.sm,
  },
  timeCardsSection: {
    gap: SPACING.md,
  },
  timeCard: {
    marginBottom: SPACING.sm,
  },
  timeCardSelected: {
    borderColor: COLORS.accent.primary,
    borderWidth: 2,
  },
  timeCardContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  timeDisplay: {
    flexDirection: 'row',
    alignItems: 'baseline',
    minWidth: 80,
  },
  minLabel: {
    marginLeft: SPACING.xs,
  },
  timeLabels: {
    flex: 1,
    marginLeft: SPACING.md,
  },
  selectionIndicator: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    justifyContent: 'center',
    alignItems: 'center',
  },
  selectionDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#000000',
  },
  spacer: {
    flex: 1,
  },
  buttonSection: {
    paddingTop: SPACING.md,
  },
})
