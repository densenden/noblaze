/**
 * Screen 4: Priority Goals
 * Fourth and final screen of the onboarding flow
 * Asks what's most important to the user
 * Multi-select cards for 4 priority options
 */

import { useState } from 'react'
import { View, StyleSheet, Pressable } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { useRouter, Href } from 'expo-router'
import { useTranslation } from 'react-i18next'
import { Typography } from '@/components/ui/typography'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { useTheme } from '@/contexts/theme-context'
import { useOnboarding, PriorityGoal } from '@/contexts/onboarding-context'
import { useAuth } from '@/lib/auth'
import { supabase, UserSituation } from '@/lib/supabase'
import { SPACING, COLORS } from '@/constants/theme'

interface GoalOption {
  key: PriorityGoal
  labelKey: string
  icon: string
  descriptionKey?: string
}

const GOAL_OPTIONS: GoalOption[] = [
  {
    key: 'FOCUS',
    labelKey: 'onboarding.goals.focus',
    icon: '🎯',
  },
  {
    key: 'RELAXATION',
    labelKey: 'onboarding.goals.relaxation',
    icon: '🧘',
  },
  {
    key: 'SLEEP',
    labelKey: 'onboarding.goals.sleep',
    icon: '😴',
  },
  {
    key: 'STRESS',
    labelKey: 'onboarding.goals.stress',
    icon: '💪',
  },
]

export default function GoalsScreen() {
  const router = useRouter()
  const { t } = useTranslation()
  const { colors } = useTheme()
  const { priorityGoals, togglePriorityGoal, getPreferences, completeOnboarding } = useOnboarding()
  const { user, isSignedIn } = useAuth()
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleSelectGoal = (goal: PriorityGoal) => {
    togglePriorityGoal(goal)
  }

  const handleComplete = async () => {
    setIsLoading(true)
    setError(null)

    try {
      const preferences = getPreferences()

      if (isSignedIn && user?.clerkId) {
        // Get user's database ID from clerk_id
        const { data: userData, error: userError } = await supabase
          .from('users')
          .select('id')
          .eq('clerk_id', user.clerkId)
          .single()

        if (userError) {
          console.error('Error fetching user:', userError)
          throw new Error('Could not find user')
        }

        const userId = userData?.id as string | undefined

        if (userId) {
          // Save preferences to user_preferences table
          const { error: prefError } = await supabase
            .from('user_preferences')
            .upsert({
              user_id: userId,
              situation: (preferences.situation || 'QUIT') as UserSituation,
              consumption_times: preferences.consumption_times,
              priority_goals: preferences.priority_goals,
              updated_at: new Date().toISOString(),
            }, {
              onConflict: 'user_id',
            })

          if (prefError) {
            console.error('Error saving preferences:', prefError)
            throw new Error('Could not save preferences')
          }

          // Set trial_start_date on users table
          const { error: trialError } = await supabase
            .from('users')
            .update({
              trial_start_date: new Date().toISOString(),
              updated_at: new Date().toISOString(),
            })
            .eq('id', userId)

          if (trialError) {
            console.error('Error setting trial date:', trialError)
            // Non-critical, continue
          }
        }
      }

      // Mark onboarding as complete
      completeOnboarding()

      // Navigate to home screen
      router.replace('/' as Href)
    } catch (err) {
      console.error('Onboarding completion error:', err)
      setError(t('errors.saveFailed'))
    } finally {
      setIsLoading(false)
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
            {t('onboarding.progress.step', { current: 4, total: 4 })}
          </Typography>
          <View style={styles.progressBar}>
            <View style={[styles.progressFill, { width: '100%' }]} />
          </View>
        </View>

        {/* Question */}
        <View style={styles.questionSection}>
          <Typography variant="h1" weight="bold" style={styles.question}>
            {t('onboarding.goals.title')}
          </Typography>
          <Typography variant="body" color="secondary" style={styles.subtitle}>
            {t('onboarding.goals.subtitle')}
          </Typography>
        </View>

        {/* Goal Options */}
        <View style={styles.optionsSection}>
          {GOAL_OPTIONS.map((option) => {
            const isSelected = priorityGoals.includes(option.key)

            return (
              <Pressable
                key={option.key}
                onPress={() => handleSelectGoal(option.key)}
                accessibilityRole="checkbox"
                accessibilityState={{ checked: isSelected }}
                accessibilityLabel={t(option.labelKey)}
              >
                <Card
                  variant="default"
                  padding="md"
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
                    {/* Checkmark indicator */}
                    {isSelected && (
                      <View style={styles.checkmark}>
                        <Typography style={{ color: '#000', fontSize: 14 }}>
                          ✓
                        </Typography>
                      </View>
                    )}
                  </View>
                </Card>
              </Pressable>
            )
          })}
        </View>

        {/* Error Message */}
        {error && (
          <View style={styles.errorContainer}>
            <Typography variant="caption" color="error">
              {error}
            </Typography>
          </View>
        )}

        {/* Spacer */}
        <View style={styles.spacer} />

        {/* Navigation Buttons */}
        <View style={styles.buttonSection}>
          <Button
            variant="ghost"
            size="md"
            onPress={handleBack}
            disabled={isLoading}
            accessibilityLabel={t('common.back')}
          >
            {t('common.back')}
          </Button>

          <Button
            variant="primary"
            size="lg"
            onPress={handleComplete}
            disabled={isLoading}
            loading={isLoading}
            accessibilityLabel={t('common.done')}
            style={styles.doneButton}
          >
            {t('common.done')}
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
    marginBottom: SPACING.lg,
  },
  question: {
    marginBottom: SPACING.sm,
  },
  subtitle: {
    opacity: 0.8,
  },
  optionsSection: {
    gap: SPACING.sm,
  },
  optionCard: {
    marginBottom: SPACING.sm,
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
    fontSize: 24,
  },
  optionLabel: {
    flex: 1,
  },
  checkmark: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: COLORS.accent.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  errorContainer: {
    marginTop: SPACING.md,
    padding: SPACING.sm,
    backgroundColor: 'rgba(244, 67, 54, 0.1)',
    borderRadius: 8,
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
  doneButton: {
    minWidth: 120,
  },
})
