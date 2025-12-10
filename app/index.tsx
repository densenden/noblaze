/**
 * Home Screen - Main dashboard for NoBlaze
 * Task Group 7: Home Screen Dashboard
 *
 * Features:
 * - Personalized greeting with user name
 * - Daily intention message
 * - Trial days remaining badge
 * - SOS button for craving help
 * - Quick-access cards for sessions
 * - Daily summary footer
 */

import React from 'react'
import {
  View,
  StyleSheet,
  ScrollView,
  ActivityIndicator,
  RefreshControl,
} from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { useRouter, Href } from 'expo-router'
import { useTranslation } from 'react-i18next'
import { Typography } from '@/components/ui/typography'
import { Card } from '@/components/ui/card'
import { SOSButton } from '@/components/ui/sos-button'
import { QuickAccessCard, SessionCategory } from '@/components/ui/quick-access-card'
import { useTheme } from '@/contexts/theme-context'
import { useAuth } from '@/lib/auth'
import { useHomeData } from '@/hooks/use-home-data'
import { SPACING, COLORS, BORDER_RADIUS } from '@/constants/theme'

/**
 * Header section with greeting, intention, and trial badge
 */
function HeaderSection({
  userName,
  trialDaysRemaining,
  isSubscribed,
}: {
  userName: string | null
  trialDaysRemaining: number
  isSubscribed: boolean
}) {
  const { t } = useTranslation()
  const { colors } = useTheme()

  // Format greeting with wave emoji
  const greeting = userName
    ? t('home.greeting', { name: userName })
    : t('home.greetingDefault')

  // Show trial badge only if in trial period
  const showTrialBadge = !isSubscribed && trialDaysRemaining > 0

  return (
    <View style={styles.headerSection}>
      {/* Greeting row with trial badge */}
      <View style={styles.greetingRow}>
        <View style={styles.greetingTextContainer}>
          <Typography variant="h1" weight="bold">
            {greeting} <Typography variant="h1">&#128075;</Typography>
          </Typography>
        </View>
        {showTrialBadge && (
          <View style={[styles.trialBadge, { backgroundColor: colors.surface }]}>
            <Typography variant="small" color="accent" weight="medium">
              {trialDaysRemaining === 1
                ? t('home.trial.dayLeft')
                : t('home.trial.daysLeft', { days: trialDaysRemaining })}
            </Typography>
          </View>
        )}
      </View>

      {/* Daily intention */}
      <Typography
        variant="body"
        color="secondary"
        style={styles.intention}
      >
        {t('home.intention')}
      </Typography>
    </View>
  )
}

/**
 * Quick access cards section with horizontal scroll
 */
function QuickAccessSection({
  onCardPress,
}: {
  onCardPress: (sessionType: string) => void
}) {
  const { t } = useTranslation()

  const quickAccessItems: {
    id: string
    titleKey: string
    descKey: string
    duration: number
    category: SessionCategory
  }[] = [
    {
      id: 'reset',
      titleKey: 'home.quickAccess.reset',
      descKey: 'home.quickAccess.resetDesc',
      duration: 3,
      category: 'breath',
    },
    {
      id: 'focus',
      titleKey: 'home.quickAccess.focus',
      descKey: 'home.quickAccess.focusDesc',
      duration: 10,
      category: 'yoga',
    },
    {
      id: 'evening',
      titleKey: 'home.quickAccess.evening',
      descKey: 'home.quickAccess.eveningDesc',
      duration: 15,
      category: 'sleep',
    },
  ]

  return (
    <View style={styles.quickAccessSection}>
      <Typography variant="h3" weight="semibold" style={styles.sectionTitle}>
        {t('home.quickAccess.title')}
      </Typography>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.quickAccessScroll}
      >
        {quickAccessItems.map((item) => (
          <QuickAccessCard
            key={item.id}
            title={t(item.titleKey)}
            description={t(item.descKey)}
            duration={item.duration}
            category={item.category}
            onPress={() => onCardPress(item.id)}
            testID={`quick-access-${item.id}`}
          />
        ))}
      </ScrollView>
    </View>
  )
}

/**
 * Daily summary footer showing sessions and mood
 */
function DailySummarySection({
  sessionsCount,
  moodScore,
}: {
  sessionsCount: number
  moodScore: number | null
}) {
  const { t } = useTranslation()
  const { colors } = useTheme()

  return (
    <Card
      variant="default"
      padding="md"
      style={[styles.summaryCard, { borderColor: colors.borderColor }]}
    >
      <Typography variant="caption" color="secondary" style={styles.summaryTitle}>
        {t('home.summary.title')}
      </Typography>
      <View style={styles.summaryContent}>
        {/* Sessions count */}
        <View style={styles.summaryItem}>
          <Typography variant="h2" weight="bold" color="accent">
            {sessionsCount}
          </Typography>
          <Typography variant="small" color="secondary">
            {sessionsCount === 0
              ? t('home.summary.noSessions')
              : sessionsCount === 1
              ? t('home.summary.sessions', { count: sessionsCount })
              : t('home.summary.sessions_plural', { count: sessionsCount })}
          </Typography>
        </View>

        {/* Divider */}
        <View style={[styles.summaryDivider, { backgroundColor: colors.borderColor }]} />

        {/* Mood score */}
        <View style={styles.summaryItem}>
          <Typography variant="h2" weight="bold">
            {moodScore !== null ? moodScore : '--'}
          </Typography>
          <Typography variant="small" color="secondary">
            {moodScore !== null
              ? t('home.summary.mood', { score: moodScore })
              : t('home.summary.mood', { score: '--' })}
          </Typography>
        </View>
      </View>
    </Card>
  )
}

/**
 * Loading state component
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
 * Main Home Screen component
 */
export default function HomeScreen() {
  const router = useRouter()
  const { colors } = useTheme()
  const { user, isSignedIn, isLoaded } = useAuth()
  const { data: homeData, isLoading, refetch } = useHomeData()
  const [refreshing, setRefreshing] = React.useState(false)

  // Handle pull-to-refresh
  const onRefresh = React.useCallback(async () => {
    setRefreshing(true)
    await refetch()
    setRefreshing(false)
  }, [refetch])

  // Navigate to SOS flow
  const handleSOSPress = () => {
    router.push('/sos' as Href)
  }

  // Navigate to session (placeholder - will be implemented in Task Group 9)
  const handleQuickAccessPress = (sessionType: string) => {
    // TODO: Navigate to actual session when Session Player is implemented
    // For now, navigate to SOS as a placeholder
    console.log('Quick access pressed:', sessionType)
    router.push('/sos' as Href)
  }

  // Show loading while auth is initializing
  if (!isLoaded) {
    return <LoadingState />
  }

  // Redirect to auth if not signed in
  if (!isSignedIn) {
    // This should be handled by the auth layout, but just in case
    return <LoadingState />
  }

  // Show loading while fetching home data
  if (isLoading && !homeData) {
    return <LoadingState />
  }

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
        {/* Header Section */}
        <HeaderSection
          userName={user?.firstName || null}
          trialDaysRemaining={homeData?.trialDaysRemaining || 0}
          isSubscribed={homeData?.isSubscribed || false}
        />

        {/* SOS Button */}
        <View style={styles.sosSection}>
          <SOSButton
            label={useTranslation().t('home.sosButton')}
            onPress={handleSOSPress}
            testID="home-sos-button"
          />
        </View>

        {/* Quick Access Cards */}
        <QuickAccessSection onCardPress={handleQuickAccessPress} />

        {/* Daily Summary */}
        <DailySummarySection
          sessionsCount={homeData?.todayStats.sessionsCount || 0}
          moodScore={homeData?.todayStats.latestMood || null}
        />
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
    paddingBottom: SPACING['2xl'],
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  // Header
  headerSection: {
    marginBottom: SPACING.xl,
  },
  greetingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: SPACING.xs,
  },
  greetingTextContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  trialBadge: {
    paddingHorizontal: SPACING.sm,
    paddingVertical: SPACING.xs,
    borderRadius: BORDER_RADIUS.full,
    marginLeft: SPACING.sm,
  },
  intention: {
    marginTop: SPACING.xs,
  },
  // SOS Section
  sosSection: {
    marginBottom: SPACING.xl,
  },
  // Quick Access
  quickAccessSection: {
    marginBottom: SPACING.xl,
  },
  sectionTitle: {
    marginBottom: SPACING.md,
  },
  quickAccessScroll: {
    paddingRight: SPACING.lg,
  },
  // Summary
  summaryCard: {
    borderWidth: StyleSheet.hairlineWidth,
  },
  summaryTitle: {
    marginBottom: SPACING.sm,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  summaryContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  summaryItem: {
    flex: 1,
    alignItems: 'center',
  },
  summaryDivider: {
    width: 1,
    height: 40,
    marginHorizontal: SPACING.md,
  },
})
