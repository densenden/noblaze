/**
 * Screen 3: Consumption Times
 * Third screen of the onboarding flow
 * Asks when the user usually consumes
 * Multi-select pills for 5 time options
 */

import { View, StyleSheet, ScrollView } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { useRouter, Href } from 'expo-router'
import { useTranslation } from 'react-i18next'
import { Typography } from '@/components/ui/typography'
import { Button } from '@/components/ui/button'
import { PillTab } from '@/components/ui/pill-tabs'
import { useTheme } from '@/contexts/theme-context'
import { useOnboarding, ConsumptionTime } from '@/contexts/onboarding-context'
import { SPACING, COLORS } from '@/constants/theme'

interface TimeOption {
  key: ConsumptionTime
  labelKey: string
  icon: string
}

const TIME_OPTIONS: TimeOption[] = [
  { key: 'MORNING', labelKey: 'onboarding.times.morning', icon: '🌅' },
  { key: 'AFTERNOON', labelKey: 'onboarding.times.afternoon', icon: '☀️' },
  { key: 'EVENING', labelKey: 'onboarding.times.evening', icon: '🌆' },
  { key: 'NIGHT', labelKey: 'onboarding.times.night', icon: '🌙' },
  { key: 'WEEKEND', labelKey: 'onboarding.times.weekend', icon: '📅' },
]

export default function TimesScreen() {
  const router = useRouter()
  const { t } = useTranslation()
  const { colors } = useTheme()
  const { consumptionTimes, toggleConsumptionTime } = useOnboarding()

  const handleSelectTime = (time: ConsumptionTime) => {
    toggleConsumptionTime(time)
  }

  const handleNext = () => {
    router.push('/(onboarding)/goals' as Href)
  }

  const handleBack = () => {
    router.back()
  }

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={styles.content}>
        {/* Progress indicator */}
        <View style={styles.progressContainer}>
          <Typography variant="caption" color="secondary">
            {t('onboarding.progress.step', { current: 3, total: 4 })}
          </Typography>
          <View style={styles.progressBar}>
            <View style={[styles.progressFill, { width: '75%' }]} />
          </View>
        </View>

        {/* Question */}
        <View style={styles.questionSection}>
          <Typography variant="h1" weight="bold" style={styles.question}>
            {t('onboarding.times.title')}
          </Typography>
          <Typography variant="body" color="secondary" style={styles.subtitle}>
            {t('onboarding.times.subtitle')}
          </Typography>
        </View>

        {/* Time Options */}
        <ScrollView
          style={styles.optionsScroll}
          contentContainerStyle={styles.optionsContainer}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.pillsWrapper}>
            {TIME_OPTIONS.map((option) => {
              const isSelected = consumptionTimes.includes(option.key)

              return (
                <View key={option.key} style={styles.pillContainer}>
                  <PillTab
                    label={`${option.icon} ${t(option.labelKey)}`}
                    selected={isSelected}
                    onPress={() => handleSelectTime(option.key)}
                  />
                </View>
              )
            })}
          </View>

          {/* Selected indicator */}
          {consumptionTimes.length > 0 && (
            <View style={styles.selectionInfo}>
              <Typography variant="caption" color="secondary">
                {consumptionTimes.length} {consumptionTimes.length === 1 ? 'Zeit' : 'Zeiten'} ausgewahlt
              </Typography>
            </View>
          )}
        </ScrollView>

        {/* Spacer */}
        <View style={styles.spacer} />

        {/* Navigation Buttons */}
        <View style={styles.buttonSection}>
          <Button
            variant="ghost"
            size="md"
            onPress={handleBack}
            accessibilityLabel={t('common.back')}
          >
            {t('common.back')}
          </Button>

          <Button
            variant="primary"
            size="lg"
            onPress={handleNext}
            accessibilityLabel={t('common.next')}
            style={styles.nextButton}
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
    paddingTop: SPACING.lg,
    paddingBottom: SPACING.xl,
  },
  progressContainer: {
    marginBottom: SPACING.xl,
  },
  progressBar: {
    height: 4,
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderRadius: 2,
    marginTop: SPACING.sm,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: COLORS.accent.primary,
    borderRadius: 2,
  },
  questionSection: {
    marginBottom: SPACING.xl,
  },
  question: {
    marginBottom: SPACING.sm,
  },
  subtitle: {
    opacity: 0.8,
  },
  optionsScroll: {
    flex: 1,
  },
  optionsContainer: {
    paddingBottom: SPACING.lg,
  },
  pillsWrapper: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.sm,
    marginBottom: SPACING.lg,
  },
  pillContainer: {
    marginBottom: SPACING.sm,
  },
  selectionInfo: {
    alignItems: 'center',
    paddingTop: SPACING.md,
  },
  spacer: {
    flex: 1,
    minHeight: SPACING.lg,
  },
  buttonSection: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: SPACING.lg,
  },
  nextButton: {
    minWidth: 120,
  },
})
