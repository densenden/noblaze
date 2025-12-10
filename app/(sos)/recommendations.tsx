/**
 * SOS Flow - Screen 3: Recommendations
 * Final screen of the SOS craving intervention flow
 * Shows 3 personalized session recommendations based on mood and time
 * Each card navigates to Session Player with session_id
 */

import React from 'react'
import { View, StyleSheet, Pressable, ActivityIndicator, ScrollView } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { useRouter, Href } from 'expo-router'
import { useTranslation } from 'react-i18next'
import { Typography } from '@/components/ui/typography'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { useTheme } from '@/contexts/theme-context'
import { useSos } from '@/contexts/sos-context'
import { useSosRecommendations, SosSession } from '@/hooks/use-sos-recommendations'
import { SPACING, COLORS, BORDER_RADIUS } from '@/constants/theme'
import { SessionTypeKey } from '@/lib/supabase'

// Category colors for icons
const CATEGORY_COLORS: Record<SessionTypeKey, string> = {
  BREATH: '#87CEEB', // Light blue
  YOGA: '#90EE90',   // Light green
  MIND: '#DDA0DD',   // Plum
  SLEEP: '#4169E1',  // Royal blue
  CREATE: '#FFB347', // Pastel orange
}

// Category icons (emoji for simplicity, can be replaced with icons)
const CATEGORY_ICONS: Record<SessionTypeKey, string> = {
  BREATH: '💨',
  YOGA: '🧘',
  MIND: '🧠',
  SLEEP: '😴',
  CREATE: '✨',
}

/**
 * Category Icon component
 */
function CategoryIcon({ category }: { category: SessionTypeKey }) {
  const color = CATEGORY_COLORS[category] || '#888888'

  return (
    <View style={[styles.categoryIcon, { backgroundColor: color + '30' }]}>
      <Typography variant="body">
        {CATEGORY_ICONS[category] || '📝'}
      </Typography>
    </View>
  )
}

/**
 * Session Recommendation Card
 * Shows session thumbnail, title, duration, category icon, and why it helps preview
 */
function RecommendationCard({
  session,
  onPress,
}: {
  session: SosSession
  onPress: () => void
}) {
  const { t } = useTranslation()
  const { colors } = useTheme()

  // Get first "why it helps" item for preview
  const whyHelpsPreview =
    session.why_it_helps && session.why_it_helps.length > 0
      ? session.why_it_helps[0]
      : null

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={`${session.title}, ${session.duration_minutes} minutes`}
      accessibilityHint="Tap to start this session"
    >
      <Card
        variant="default"
        padding="md"
        rounded="md"
        style={styles.recommendationCard}
      >
        <View style={styles.cardContent}>
          {/* Left side: Thumbnail or category icon */}
          <View style={styles.cardLeft}>
            {session.thumbnail_url ? (
              <View
                style={[
                  styles.thumbnail,
                  { backgroundColor: colors.surfaceAlt },
                ]}
              >
                {/* Placeholder for actual image */}
                <CategoryIcon category={session.type_key} />
              </View>
            ) : (
              <CategoryIcon category={session.type_key} />
            )}
          </View>

          {/* Center: Title and description */}
          <View style={styles.cardCenter}>
            <View style={styles.titleRow}>
              <Typography
                variant="body"
                weight="semibold"
                numberOfLines={2}
                style={styles.cardTitle}
              >
                {session.title}
              </Typography>
            </View>

            {/* Why it helps preview */}
            {whyHelpsPreview && (
              <Typography
                variant="caption"
                color="secondary"
                numberOfLines={1}
                style={styles.whyHelpsPreview}
              >
                {whyHelpsPreview}
              </Typography>
            )}
          </View>

          {/* Right side: Duration badge and arrow */}
          <View style={styles.cardRight}>
            <View style={styles.durationBadge}>
              <Typography variant="small" weight="medium" color="accent">
                {session.duration_minutes} min
              </Typography>
            </View>
            <Typography variant="h3" color="secondary" style={styles.arrow}>
              &#8250;
            </Typography>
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

/**
 * Empty state component
 */
function EmptyState() {
  const { t } = useTranslation()
  const router = useRouter()

  return (
    <View style={styles.emptyState}>
      <Typography variant="h3" center style={styles.emptyTitle}>
        {t('sos.options.noOptions')}
      </Typography>
      <Typography variant="body" color="secondary" center>
        {t('sos.options.tryAgain')}
      </Typography>
      <Button
        variant="secondary"
        size="md"
        onPress={() => router.back()}
        style={styles.tryAgainButton}
      >
        {t('common.back')}
      </Button>
    </View>
  )
}

/**
 * Loading state component
 */
function LoadingState() {
  const { t } = useTranslation()

  return (
    <View style={styles.loadingState}>
      <ActivityIndicator size="large" color={COLORS.accent.primary} />
      <Typography variant="body" color="secondary" style={styles.loadingText}>
        {t('common.loading')}
      </Typography>
    </View>
  )
}

export default function SosRecommendationsScreen() {
  const router = useRouter()
  const { t } = useTranslation()
  const { colors } = useTheme()
  const { mood, time, reset } = useSos()
  const { recommendations, isLoading, error } = useSosRecommendations({
    mood,
    time,
    enabled: true,
  })

  const handleSelectSession = (sessionId: string) => {
    // Navigate to Session Player with session_id
    // Note: Session Player screen will be implemented in Task Group 9
    // For now, we navigate to a placeholder or show the session
    router.push(`/session/${sessionId}` as Href)
  }

  const handleBack = () => {
    router.back()
  }

  const handleClose = () => {
    reset()
    router.replace('/' as Href)
  }

  // Get labels for context display
  const getMoodLabel = () => {
    if (!mood) return ''
    return t(`sos.mood.${mood}`)
  }

  const getTimeLabel = () => {
    if (!time) return ''
    return t(`sos.time.${time}`)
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

        {/* Context badges showing selected mood and time */}
        <View style={styles.contextBadges}>
          {mood && (
            <View style={[styles.badge, { backgroundColor: colors.surface }]}>
              <Typography variant="small" color="secondary">
                {getMoodLabel()}
              </Typography>
            </View>
          )}
          {time && (
            <View style={[styles.badge, { backgroundColor: colors.surface }]}>
              <Typography variant="small" color="secondary">
                {getTimeLabel()}
              </Typography>
            </View>
          )}
        </View>

        {/* Title */}
        <View style={styles.titleSection}>
          <Typography variant="h1" weight="bold" style={styles.title}>
            {t('sos.options.title')}
          </Typography>
          <Typography variant="body" color="secondary">
            {t('sos.options.subtitle')}
          </Typography>
        </View>

        {/* Recommendations List */}
        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {isLoading ? (
            <LoadingState />
          ) : error ? (
            <EmptyState />
          ) : recommendations.length === 0 ? (
            <EmptyState />
          ) : (
            <View style={styles.recommendationsList}>
              {recommendations.map((session, index) => (
                <RecommendationCard
                  key={session.id}
                  session={session}
                  onPress={() => handleSelectSession(session.id)}
                />
              ))}
            </View>
          )}
        </ScrollView>

        {/* Encouragement text */}
        <View style={styles.footer}>
          <Typography
            variant="body"
            color="accent"
            center
            style={styles.encouragement}
          >
            {t('sos.encouragement.start')}
          </Typography>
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
    paddingBottom: SPACING.lg,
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
  contextBadges: {
    flexDirection: 'row',
    gap: SPACING.sm,
    marginBottom: SPACING.lg,
  },
  badge: {
    paddingHorizontal: SPACING.sm,
    paddingVertical: SPACING.xs,
    borderRadius: BORDER_RADIUS.full,
  },
  titleSection: {
    marginBottom: SPACING.lg,
  },
  title: {
    marginBottom: SPACING.xs,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: SPACING.md,
  },
  recommendationsList: {
    gap: SPACING.md,
  },
  recommendationCard: {
    marginBottom: SPACING.xs,
  },
  cardContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  cardLeft: {
    marginRight: SPACING.md,
  },
  thumbnail: {
    width: 48,
    height: 48,
    borderRadius: BORDER_RADIUS.sm,
    justifyContent: 'center',
    alignItems: 'center',
  },
  categoryIcon: {
    width: 48,
    height: 48,
    borderRadius: BORDER_RADIUS.sm,
    justifyContent: 'center',
    alignItems: 'center',
  },
  cardCenter: {
    flex: 1,
  },
  titleRow: {
    marginBottom: SPACING.xs,
  },
  cardTitle: {
    // No additional styles
  },
  whyHelpsPreview: {
    // No additional styles
  },
  cardRight: {
    alignItems: 'flex-end',
    marginLeft: SPACING.sm,
  },
  durationBadge: {
    marginBottom: SPACING.xs,
  },
  arrow: {
    // No additional styles
  },
  footer: {
    paddingTop: SPACING.md,
  },
  encouragement: {
    // No additional styles
  },
  loadingState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: SPACING['3xl'],
  },
  loadingText: {
    marginTop: SPACING.md,
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: SPACING['3xl'],
  },
  emptyTitle: {
    marginBottom: SPACING.sm,
  },
  tryAgainButton: {
    marginTop: SPACING.lg,
  },
})
