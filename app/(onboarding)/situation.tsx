/**
 * Screen 2: Situation
 * Second screen of the onboarding flow
 * Asks user about their current situation with weed
 * Single selection from 3 options
 */

import { View, StyleSheet, Pressable } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { useRouter, Href } from 'expo-router'
import { useTranslation } from 'react-i18next'
import { Typography } from '@/components/ui/typography'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { useTheme } from '@/contexts/theme-context'
import { useOnboarding } from '@/contexts/onboarding-context'
import { SPACING, COLORS } from '@/constants/theme'
import { UserSituation } from '@/lib/supabase'

interface SituationOption {
  key: UserSituation
  labelKey: string
  icon: string
}

const SITUATION_OPTIONS: SituationOption[] = [
  { key: 'QUIT', labelKey: 'onboarding.situation.quit', icon: '🚫' },
  { key: 'REDUCE', labelKey: 'onboarding.situation.reduce', icon: '📉' },
  { key: 'CURIOUS', labelKey: 'onboarding.situation.curious', icon: '🤔' },
]

export default function SituationScreen() {
  const router = useRouter()
  const { t } = useTranslation()
  const { colors } = useTheme()
  const { situation, setSituation, canProceed } = useOnboarding()

  const handleSelectSituation = (selected: UserSituation) => {
    setSituation(selected)
  }

  const handleNext = () => {
    if (canProceed()) {
      router.push('/(onboarding)/times' as Href)
    }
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
            {t('onboarding.progress.step', { current: 2, total: 4 })}
          </Typography>
          <View style={styles.progressBar}>
            <View style={[styles.progressFill, { width: '50%' }]} />
          </View>
        </View>

        {/* Question */}
        <View style={styles.questionSection}>
          <Typography variant="h1" weight="bold" style={styles.question}>
            {t('onboarding.situation.title')}
          </Typography>
        </View>

        {/* Options */}
        <View style={styles.optionsSection}>
          {SITUATION_OPTIONS.map((option) => {
            const isSelected = situation === option.key

            return (
              <Pressable
                key={option.key}
                onPress={() => handleSelectSituation(option.key)}
                accessibilityRole="radio"
                accessibilityState={{ checked: isSelected }}
                accessibilityLabel={t(option.labelKey)}
              >
                <Card
                  variant="default"
                  padding="lg"
                  rounded="md"
                  selected={isSelected}
                  style={[
                    styles.optionCard,
                    isSelected && styles.optionCardSelected,
                  ]}
                >
                  <View style={styles.optionContent}>
                    <Typography
                      variant="h2"
                      style={styles.optionIcon}
                    >
                      {option.icon}
                    </Typography>
                    <Typography
                      variant="body"
                      weight={isSelected ? 'semibold' : 'regular'}
                      style={[
                        styles.optionLabel,
                        isSelected && { color: colors.textPrimary },
                      ]}
                    >
                      {t(option.labelKey)}
                    </Typography>
                  </View>
                </Card>
              </Pressable>
            )
          })}
        </View>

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
            disabled={!canProceed()}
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
    marginBottom: SPACING.xs,
  },
  optionsSection: {
    gap: SPACING.md,
  },
  optionCard: {
    marginBottom: SPACING.md,
  },
  optionCardSelected: {
    borderColor: COLORS.accent.primary,
    borderWidth: 2,
  },
  optionContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  optionIcon: {
    marginRight: SPACING.md,
    fontSize: 28,
  },
  optionLabel: {
    flex: 1,
  },
  spacer: {
    flex: 1,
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
