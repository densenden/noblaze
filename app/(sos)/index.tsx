/**
 * SOS Flow - Screen 1: Mood Selection
 * First screen of the SOS craving intervention flow
 * Asks user how they're feeling with 6 mood options
 * Single selection with gold accent on selected pill
 */

import React from 'react'
import { View, StyleSheet, Pressable } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { useRouter, Href } from 'expo-router'
import { useTranslation } from 'react-i18next'
import { Typography } from '@/components/ui/typography'
import { Button } from '@/components/ui/button'
import { useTheme } from '@/contexts/theme-context'
import { useSos, SosMood } from '@/contexts/sos-context'
import { SPACING, COLORS, BORDER_RADIUS } from '@/constants/theme'

// Mood options with their translation keys and icons
interface MoodOption {
  key: SosMood
  labelKey: string
  icon: string
}

const MOOD_OPTIONS: MoodOption[] = [
  { key: 'stressed', labelKey: 'sos.mood.stressed', icon: '😰' },
  { key: 'empty', labelKey: 'sos.mood.empty', icon: '😶' },
  { key: 'sad', labelKey: 'sos.mood.sad', icon: '😢' },
  { key: 'irritable', labelKey: 'sos.mood.irritable', icon: '😤' },
  { key: 'bored', labelKey: 'sos.mood.bored', icon: '😑' },
  { key: 'anxious', labelKey: 'sos.mood.anxious', icon: '😨' },
]

/**
 * Mood Pill component
 * Pill-style selectable button for mood options
 */
function MoodPill({
  mood,
  label,
  icon,
  selected,
  onSelect,
}: {
  mood: SosMood
  label: string
  icon: string
  selected: boolean
  onSelect: () => void
}) {
  const { colors } = useTheme()

  return (
    <Pressable
      onPress={onSelect}
      style={({ pressed }) => [
        styles.moodPill,
        {
          backgroundColor: selected ? COLORS.accent.primary : colors.surface,
          borderColor: selected ? COLORS.accent.primary : colors.borderColor,
        },
        pressed && styles.moodPillPressed,
      ]}
      accessibilityRole="radio"
      accessibilityState={{ checked: selected }}
      accessibilityLabel={label}
    >
      <Typography variant="body" style={styles.moodIcon}>
        {icon}
      </Typography>
      <Typography
        variant="body"
        weight={selected ? 'semibold' : 'regular'}
        style={{
          color: selected ? '#000000' : colors.textPrimary,
        }}
      >
        {label}
      </Typography>
    </Pressable>
  )
}

/**
 * Close button for the top right corner
 */
function CloseButton({ onPress }: { onPress: () => void }) {
  const { colors } = useTheme()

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

export default function SosMoodScreen() {
  const router = useRouter()
  const { t } = useTranslation()
  const { colors } = useTheme()
  const { mood, setMood, canProceedToTime } = useSos()

  const handleSelectMood = (selected: SosMood) => {
    setMood(selected)
  }

  const handleNext = () => {
    if (canProceedToTime()) {
      router.push('/(sos)/time' as Href)
    }
  }

  const handleClose = () => {
    router.replace('/' as Href)
  }

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={styles.content}>
        {/* Header with close button */}
        <View style={styles.header}>
          <View style={styles.headerLeft} />
          <CloseButton onPress={handleClose} />
        </View>

        {/* Main heading */}
        <View style={styles.headingSection}>
          <Typography variant="h1" weight="bold" style={styles.heading}>
            {t('sos.header')}
          </Typography>
          <Typography variant="body" color="secondary" style={styles.intro}>
            {t('sos.intro')}
          </Typography>
        </View>

        {/* Question */}
        <View style={styles.questionSection}>
          <Typography variant="h3" weight="semibold" style={styles.question}>
            {t('sos.mood.title')}
          </Typography>
          <Typography variant="caption" color="secondary">
            {t('sos.mood.subtitle')}
          </Typography>
        </View>

        {/* Mood Pills Grid */}
        <View style={styles.moodGrid}>
          {MOOD_OPTIONS.map((option) => (
            <MoodPill
              key={option.key}
              mood={option.key}
              label={t(option.labelKey)}
              icon={option.icon}
              selected={mood === option.key}
              onSelect={() => handleSelectMood(option.key)}
            />
          ))}
        </View>

        {/* Spacer */}
        <View style={styles.spacer} />

        {/* Encouragement text */}
        <Typography
          variant="body"
          color="accent"
          center
          style={styles.encouragement}
        >
          {t('sos.encouragement.start')}
        </Typography>

        {/* Next Button */}
        <View style={styles.buttonSection}>
          <Button
            variant="primary"
            size="lg"
            fullWidth
            onPress={handleNext}
            disabled={!canProceedToTime()}
            accessibilityLabel={t('common.next')}
          >
            {t('common.next')}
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
    marginBottom: SPACING.lg,
  },
  headerLeft: {
    width: 40,
  },
  closeButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headingSection: {
    marginBottom: SPACING.xl,
  },
  heading: {
    marginBottom: SPACING.sm,
  },
  intro: {
    // No additional styles
  },
  questionSection: {
    marginBottom: SPACING.lg,
  },
  question: {
    marginBottom: SPACING.xs,
  },
  moodGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.sm,
  },
  moodPill: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: SPACING.sm,
    paddingHorizontal: SPACING.md,
    borderRadius: BORDER_RADIUS.full,
    borderWidth: 1,
    minWidth: '45%',
    marginBottom: SPACING.xs,
  },
  moodPillPressed: {
    opacity: 0.9,
    transform: [{ scale: 0.98 }],
  },
  moodIcon: {
    marginRight: SPACING.sm,
    fontSize: 20,
  },
  spacer: {
    flex: 1,
  },
  encouragement: {
    marginBottom: SPACING.lg,
  },
  buttonSection: {
    paddingTop: SPACING.md,
  },
})
