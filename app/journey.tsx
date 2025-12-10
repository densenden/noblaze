/**
 * Journey Screen - Progress tracking for NoBlaze
 * Task Group 11: Journey/Profile Screen
 *
 * Features:
 * - Weekly overview visualization (7 columns for days)
 * - Stats display (total sessions, most used category, streak)
 * - Weekly reflection component
 * - Mood/craving trend charts
 * - Non-punitive, supportive design
 */

import React, { useState, useCallback, useEffect } from 'react'
import {
  View,
  StyleSheet,
  ScrollView,
  ActivityIndicator,
  RefreshControl,
  TextInput,
  Dimensions,
} from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { useTranslation } from 'react-i18next'
import { Typography } from '@/components/ui/typography'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { useTheme } from '@/contexts/theme-context'
import { useAuth } from '@/lib/auth'
import { useJourneyData, useSaveReflection, DailySessionCount, JourneyStats, MoodDataPoint } from '@/hooks/use-journey-data'
import { SPACING, COLORS, BORDER_RADIUS } from '@/constants/theme'

const { width: SCREEN_WIDTH } = Dimensions.get('window')

/**
 * Weekly Overview Visualization
 * 7 columns for days of the week with session counts
 */
function WeeklyOverview({ data }: { data: DailySessionCount[] }) {
  const { t } = useTranslation()
  const { colors } = useTheme()

  // Find max sessions for scaling bars
  const maxSessions = Math.max(...data.map((d) => d.count), 1)

  return (
    <Card variant="default" padding="md" style={styles.sectionCard}>
      <Typography variant="h3" weight="semibold" style={styles.sectionTitle}>
        {t('journey.weekOverview.title')}
      </Typography>
      <View style={styles.weekGrid}>
        {data.map((day, index) => {
          const barHeight = (day.count / maxSessions) * 60 // Max bar height 60px
          const hasActivity = day.count > 0

          return (
            <View key={index} style={styles.dayColumn}>
              {/* Bar visualization */}
              <View style={styles.barContainer}>
                {hasActivity ? (
                  <View
                    style={[
                      styles.bar,
                      {
                        height: Math.max(barHeight, 8),
                        backgroundColor: day.isToday
                          ? COLORS.accent.primary
                          : colors.textSecondary,
                      },
                    ]}
                  />
                ) : (
                  <View
                    style={[
                      styles.emptyDot,
                      {
                        backgroundColor: day.isToday
                          ? COLORS.accent.primary
                          : colors.borderColor,
                        opacity: day.isToday ? 1 : 0.5,
                      },
                    ]}
                  />
                )}
              </View>
              {/* Session count */}
              <Typography
                variant="small"
                color={day.isToday ? 'accent' : hasActivity ? 'primary' : 'secondary'}
                weight={day.isToday ? 'semibold' : 'regular'}
                center
              >
                {day.count}
              </Typography>
              {/* Day label */}
              <Typography
                variant="small"
                color={day.isToday ? 'accent' : 'secondary'}
                weight={day.isToday ? 'semibold' : 'regular'}
                center
              >
                {t(`journey.weekOverview.days.${day.day.toLowerCase()}`)}
              </Typography>
            </View>
          )
        })}
      </View>
    </Card>
  )
}

/**
 * Category icon mapping
 */
function getCategoryIcon(key: string): string {
  switch (key) {
    case 'BREATH':
      return '🌬️'
    case 'YOGA':
      return '🧘'
    case 'MIND':
      return '🧠'
    case 'SLEEP':
      return '😴'
    case 'CREATE':
      return '🎨'
    default:
      return '✨'
  }
}

/**
 * Stats Display Section
 * Shows total sessions, most used category, and streak
 */
function StatsSection({ stats }: { stats: JourneyStats }) {
  const { t } = useTranslation()
  const { colors } = useTheme()

  return (
    <View style={styles.statsContainer}>
      {/* Total Sessions Card */}
      <Card variant="default" padding="md" style={styles.statCard}>
        <Typography variant="h2" weight="bold" color="accent" center>
          {stats.totalSessions}
        </Typography>
        <Typography variant="small" color="secondary" center>
          {t('journey.stats.totalSessions')}
        </Typography>
      </Card>

      {/* Most Used Category Card */}
      <Card variant="default" padding="md" style={styles.statCard}>
        {stats.mostUsedCategory ? (
          <>
            <Typography variant="h2" weight="bold" center>
              {getCategoryIcon(stats.mostUsedCategory.key)}
            </Typography>
            <Typography variant="small" color="secondary" center numberOfLines={1}>
              {t(`session.categories.${stats.mostUsedCategory.key.toLowerCase()}`)}
            </Typography>
          </>
        ) : (
          <>
            <Typography variant="h2" weight="bold" center color="secondary">
              --
            </Typography>
            <Typography variant="small" color="secondary" center>
              {t('journey.stats.mostUsed')}
            </Typography>
          </>
        )}
      </Card>

      {/* Streak Card */}
      <Card variant="default" padding="md" style={styles.statCard}>
        <Typography variant="h2" weight="bold" center>
          {stats.currentStreak > 0 ? (
            <>
              <Typography variant="h2" weight="bold" color="accent">
                {stats.currentStreak}
              </Typography>
            </>
          ) : (
            <Typography variant="h2" weight="bold" color="secondary">
              0
            </Typography>
          )}
        </Typography>
        <Typography variant="small" color="secondary" center>
          {t('journey.stats.streakDays', { days: '' })}
        </Typography>
      </Card>
    </View>
  )
}

/**
 * Weekly Reflection Component
 */
function ReflectionSection({
  reflection,
  weekStart,
  onSave,
  isSaving,
}: {
  reflection: { id: string; reflection_text: string } | null
  weekStart: Date
  onSave: (text: string, existingId?: string) => void
  isSaving: boolean
}) {
  const { t } = useTranslation()
  const { colors, isDark } = useTheme()
  const [text, setText] = useState(reflection?.reflection_text || '')
  const [hasChanges, setHasChanges] = useState(false)

  // Update text when reflection changes
  useEffect(() => {
    setText(reflection?.reflection_text || '')
    setHasChanges(false)
  }, [reflection])

  const handleTextChange = (newText: string) => {
    setText(newText)
    setHasChanges(newText !== (reflection?.reflection_text || ''))
  }

  const handleSave = () => {
    if (text.trim()) {
      onSave(text, reflection?.id)
      setHasChanges(false)
    }
  }

  return (
    <Card variant="default" padding="md" style={styles.sectionCard}>
      <Typography variant="h3" weight="semibold" style={styles.sectionTitle}>
        {t('journey.reflection.title')}
      </Typography>
      <Typography variant="body" color="secondary" style={styles.reflectionQuestion}>
        {t('journey.reflection.question')}
      </Typography>
      <TextInput
        style={[
          styles.reflectionInput,
          {
            backgroundColor: colors.surfaceAlt,
            color: colors.textPrimary,
            borderColor: colors.borderColor,
          },
        ]}
        placeholder={t('journey.reflection.placeholder')}
        placeholderTextColor={colors.textSecondary}
        multiline
        numberOfLines={4}
        textAlignVertical="top"
        value={text}
        onChangeText={handleTextChange}
        accessibilityLabel={t('journey.reflection.question')}
      />
      {hasChanges && (
        <Button
          variant="primary"
          size="md"
          fullWidth
          loading={isSaving}
          onPress={handleSave}
          style={styles.saveButton}
        >
          {t('common.save')}
        </Button>
      )}
      {reflection && !hasChanges && (
        <Typography variant="small" color="secondary" style={styles.savedIndicator}>
          {t('journey.reflection.saved')}
        </Typography>
      )}
    </Card>
  )
}

/**
 * Sparkline/Trend Chart Component
 * Simple visualization of mood or craving trend
 */
function TrendChart({
  data,
  type,
  title,
  subtitle,
}: {
  data: MoodDataPoint[]
  type: 'mood' | 'craving'
  title: string
  subtitle: string
}) {
  const { colors, isDark } = useTheme()

  // Filter to last 7 days for simpler view
  const last7Days = data.slice(-7)
  const values = last7Days.map((d) => (type === 'mood' ? d.mood : d.craving))
  const validValues = values.filter((v): v is number => v !== null)

  if (validValues.length === 0) {
    return null
  }

  const maxVal = Math.max(...validValues)
  const minVal = Math.min(...validValues)
  const range = maxVal - minVal || 1

  // Chart dimensions
  const chartWidth = SCREEN_WIDTH - SPACING.lg * 2 - SPACING.md * 2
  const chartHeight = 60
  const pointSpacing = chartWidth / (last7Days.length - 1 || 1)

  // Calculate trend direction
  const firstValid = validValues[0]
  const lastValid = validValues[validValues.length - 1]
  const trending = lastValid - firstValid

  // For mood: higher is better. For craving: lower is better.
  const isImproving =
    type === 'mood' ? trending > 0 : trending < 0

  const getTrendColor = () => {
    if (type === 'mood') {
      return trending > 0 ? COLORS.success : trending < 0 ? COLORS.accent.secondary : colors.textSecondary
    } else {
      return trending < 0 ? COLORS.success : trending > 0 ? COLORS.accent.secondary : colors.textSecondary
    }
  }

  return (
    <Card variant="default" padding="md" style={styles.sectionCard}>
      <View style={styles.trendHeader}>
        <View>
          <Typography variant="h3" weight="semibold">
            {title}
          </Typography>
          <Typography variant="small" color="secondary">
            {subtitle}
          </Typography>
        </View>
        {validValues.length > 1 && (
          <View style={[styles.trendBadge, { backgroundColor: getTrendColor() }]}>
            <Typography variant="small" weight="medium" style={{ color: '#FFFFFF' }}>
              {type === 'mood'
                ? trending > 0 ? '+' + trending.toFixed(1) : trending.toFixed(1)
                : trending < 0 ? trending.toFixed(1) : '+' + trending.toFixed(1)}
            </Typography>
          </View>
        )}
      </View>

      {/* Sparkline */}
      <View style={[styles.sparklineContainer, { height: chartHeight }]}>
        {last7Days.map((point, index) => {
          const value = type === 'mood' ? point.mood : point.craving
          if (value === null) return <View key={index} style={{ width: pointSpacing }} />

          const normalizedY = ((value - minVal) / range) * (chartHeight - 12)
          const y = chartHeight - normalizedY - 6

          return (
            <View
              key={index}
              style={[
                styles.sparklinePoint,
                {
                  left: index * pointSpacing,
                  top: y,
                  backgroundColor: COLORS.accent.primary,
                },
              ]}
            />
          )
        })}
        {/* Connecting line would go here for a more advanced implementation */}
      </View>

      {/* Day labels */}
      <View style={styles.sparklineDays}>
        {last7Days.map((point, index) => (
          <Typography
            key={index}
            variant="small"
            color="secondary"
            style={{ width: pointSpacing, textAlign: 'center' }}
          >
            {point.date.getDate()}
          </Typography>
        ))}
      </View>
    </Card>
  )
}

/**
 * Empty State Component
 */
function EmptyState() {
  const { t } = useTranslation()

  return (
    <Card variant="default" padding="lg" style={styles.emptyCard}>
      <Typography variant="h2" center weight="semibold" style={styles.emptyTitle}>
        {t('journey.empty.title')}
      </Typography>
      <Typography variant="body" color="secondary" center>
        {t('journey.empty.message')}
      </Typography>
    </Card>
  )
}

/**
 * Loading State
 */
function LoadingState() {
  const { colors } = useTheme()

  return (
    <View style={[styles.loadingContainer, { backgroundColor: colors.background }]}>
      <ActivityIndicator size="large" color={COLORS.accent.primary} />
    </View>
  )
}

/**
 * Main Journey Screen
 */
export default function JourneyScreen() {
  const { t } = useTranslation()
  const { colors } = useTheme()
  const { user, isSignedIn, isLoaded } = useAuth()
  const { data: journeyData, isLoading, refetch } = useJourneyData()
  const saveReflectionMutation = useSaveReflection()
  const [refreshing, setRefreshing] = useState(false)

  // Handle pull-to-refresh
  const onRefresh = useCallback(async () => {
    setRefreshing(true)
    await refetch()
    setRefreshing(false)
  }, [refetch])

  // Handle reflection save
  const handleSaveReflection = (text: string, existingId?: string) => {
    if (journeyData) {
      saveReflectionMutation.mutate({
        weekStart: journeyData.weekStart,
        reflectionText: text,
        existingId,
      })
    }
  }

  // Show loading while auth is initializing
  if (!isLoaded) {
    return <LoadingState />
  }

  // Redirect to auth if not signed in
  if (!isSignedIn) {
    return <LoadingState />
  }

  // Show loading while fetching journey data
  if (isLoading && !journeyData) {
    return <LoadingState />
  }

  const hasData =
    journeyData &&
    (journeyData.stats.totalSessions > 0 ||
      journeyData.moodTrend.some((d) => d.mood !== null))

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: colors.background }]}
      edges={['top']}
    >
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            tintColor={COLORS.accent.primary}
          />
        }
      >
        {/* Header */}
        <View style={styles.header}>
          <Typography variant="h1" weight="bold">
            {t('journey.title')}
          </Typography>
          <Typography variant="body" color="secondary">
            {t('journey.subtitle')}
          </Typography>
        </View>

        {!hasData ? (
          <EmptyState />
        ) : (
          <>
            {/* Weekly Overview */}
            {journeyData && (
              <WeeklyOverview data={journeyData.weeklyOverview} />
            )}

            {/* Stats Section */}
            {journeyData && (
              <StatsSection stats={journeyData.stats} />
            )}

            {/* Mood Trend */}
            {journeyData && journeyData.moodTrend.some((d) => d.mood !== null) && (
              <TrendChart
                data={journeyData.moodTrend}
                type="mood"
                title={t('journey.mood.title')}
                subtitle={t('journey.mood.subtitle')}
              />
            )}

            {/* Craving Trend */}
            {journeyData && journeyData.cravingTrend.some((d) => d.craving !== null) && (
              <TrendChart
                data={journeyData.cravingTrend}
                type="craving"
                title={t('journey.craving.title')}
                subtitle={t('journey.craving.subtitle')}
              />
            )}

            {/* Reflection */}
            {journeyData && (
              <ReflectionSection
                reflection={journeyData.reflection}
                weekStart={journeyData.weekStart}
                onSave={handleSaveReflection}
                isSaving={saveReflectionMutation.isPending}
              />
            )}
          </>
        )}
      </ScrollView>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: SPACING.lg,
    paddingTop: SPACING.lg,
    paddingBottom: SPACING['3xl'],
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  // Header
  header: {
    marginBottom: SPACING.xl,
  },
  // Section Cards
  sectionCard: {
    marginBottom: SPACING.lg,
  },
  sectionTitle: {
    marginBottom: SPACING.md,
  },
  // Weekly Overview
  weekGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    paddingTop: SPACING.sm,
  },
  dayColumn: {
    alignItems: 'center',
    flex: 1,
  },
  barContainer: {
    height: 70,
    justifyContent: 'flex-end',
    alignItems: 'center',
    marginBottom: SPACING.xs,
  },
  bar: {
    width: 20,
    borderRadius: BORDER_RADIUS.sm,
  },
  emptyDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  // Stats
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: SPACING.lg,
  },
  statCard: {
    flex: 1,
    marginHorizontal: SPACING.xs,
  },
  // Reflection
  reflectionQuestion: {
    marginBottom: SPACING.md,
  },
  reflectionInput: {
    minHeight: 100,
    borderWidth: 1,
    borderRadius: BORDER_RADIUS.sm,
    padding: SPACING.md,
    fontFamily: 'Inter',
    fontSize: 16,
    lineHeight: 24,
  },
  saveButton: {
    marginTop: SPACING.md,
  },
  savedIndicator: {
    marginTop: SPACING.sm,
    textAlign: 'center',
    fontStyle: 'italic',
  },
  // Trend Chart
  trendHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: SPACING.md,
  },
  trendBadge: {
    paddingHorizontal: SPACING.sm,
    paddingVertical: SPACING.xs,
    borderRadius: BORDER_RADIUS.full,
  },
  sparklineContainer: {
    position: 'relative',
    marginVertical: SPACING.sm,
  },
  sparklinePoint: {
    position: 'absolute',
    width: 10,
    height: 10,
    borderRadius: 5,
  },
  sparklineDays: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  // Empty State
  emptyCard: {
    marginTop: SPACING.xl,
  },
  emptyTitle: {
    marginBottom: SPACING.sm,
  },
})
