/**
 * Explore Screen - Session Library
 * Task Group 10: Explore/Library Screen
 *
 * Features:
 * - Horizontal pill tabs for filtering by category
 * - Session cards with thumbnail, title, duration, type
 * - Favorite star toggle
 * - Locked state for expired trials
 */

import React, { useState, useCallback, useMemo } from 'react'
import {
  View,
  StyleSheet,
  ScrollView,
  RefreshControl,
  Modal,
  Pressable,
} from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { useRouter, Href } from 'expo-router'
import { useTranslation } from 'react-i18next'
import { Typography } from '@/components/ui/typography'
import { Button } from '@/components/ui/button'
import { SessionCard } from '@/components/ui/session-card'
import { useTheme } from '@/contexts/theme-context'
import { useExploreSessions, useToggleFavorite, filterSessionsByTab, isTrialExpired, ExploreTab, ExploreSession } from '@/hooks/use-explore'
import { SPACING, COLORS, BORDER_RADIUS } from '@/constants/theme'

// Tab configuration
interface TabConfig {
  key: ExploreTab
  labelKey: string
}

const TABS: TabConfig[] = [
  { key: 'quick', labelKey: 'explore.tabs.quick' },
  { key: 'focus', labelKey: 'explore.tabs.focus' },
  { key: 'relaxation', labelKey: 'explore.tabs.relaxation' },
  { key: 'mind', labelKey: 'explore.tabs.mind' },
  { key: 'creativity', labelKey: 'explore.tabs.creativity' },
]

/**
 * Horizontal Pill Tabs Component
 * Gold accent on active tab, horizontally scrollable
 */
function ExploreTabs({
  activeTab,
  onTabChange,
}: {
  activeTab: ExploreTab
  onTabChange: (tab: ExploreTab) => void
}) {
  const { t } = useTranslation()
  const { colors, isDark } = useTheme()

  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.tabsScrollContent}
      style={styles.tabsScroll}
    >
      {TABS.map((tab) => {
        const isActive = tab.key === activeTab

        return (
          <Pressable
            key={tab.key}
            onPress={() => onTabChange(tab.key)}
            style={[
              styles.tab,
              isActive && styles.activeTab,
              {
                backgroundColor: isActive
                  ? COLORS.accent.primary
                  : isDark
                    ? 'rgba(255,255,255,0.1)'
                    : 'rgba(0,0,0,0.1)',
              },
            ]}
            accessibilityRole="tab"
            accessibilityState={{ selected: isActive }}
            accessibilityLabel={t(tab.labelKey)}
          >
            <Typography
              variant="caption"
              weight={isActive ? 'semibold' : 'regular'}
              style={{
                color: isActive ? '#000000' : colors.textSecondary,
              }}
            >
              {t(tab.labelKey)}
            </Typography>
          </Pressable>
        )
      })}
    </ScrollView>
  )
}

/**
 * Loading Skeleton Component
 * Displays while fetching sessions
 */
function LoadingSkeleton() {
  const { colors } = useTheme()

  return (
    <View style={styles.skeletonContainer}>
      {[1, 2, 3, 4, 5].map((i) => (
        <View
          key={i}
          style={[
            styles.skeletonCard,
            { backgroundColor: colors.surface },
          ]}
        >
          <View style={[styles.skeletonThumbnail, { backgroundColor: colors.surfaceAlt }]} />
          <View style={styles.skeletonContent}>
            <View style={[styles.skeletonTitle, { backgroundColor: colors.surfaceAlt }]} />
            <View style={[styles.skeletonBadges, { backgroundColor: colors.surfaceAlt }]} />
          </View>
        </View>
      ))}
    </View>
  )
}

/**
 * Empty State Component
 * Shown when no sessions match the filter
 */
function EmptyState() {
  const { t } = useTranslation()

  return (
    <View style={styles.emptyContainer}>
      <Typography variant="h3" center style={styles.emptyTitle}>
        {t('explore.empty.title')}
      </Typography>
      <Typography variant="body" color="secondary" center>
        {t('explore.empty.message')}
      </Typography>
    </View>
  )
}

/**
 * Paywall Modal Component
 * Shown when trial expired and user taps locked session
 */
function PaywallModal({
  visible,
  onClose,
  onUpgrade,
}: {
  visible: boolean
  onClose: () => void
  onUpgrade: () => void
}) {
  const { t } = useTranslation()
  const { colors } = useTheme()

  return (
    <Modal
      visible={visible}
      animationType="fade"
      transparent
      onRequestClose={onClose}
    >
      <Pressable style={styles.modalOverlay} onPress={onClose}>
        <Pressable
          style={[styles.modalContent, { backgroundColor: colors.background }]}
          onPress={(e) => e.stopPropagation()}
        >
          <Typography variant="h2" weight="bold" center>
            {t('explore.locked.title')}
          </Typography>
          <Typography variant="body" color="secondary" center style={styles.modalMessage}>
            {t('explore.locked.message')}
          </Typography>
          <Button
            variant="primary"
            size="lg"
            fullWidth
            onPress={onUpgrade}
            style={styles.modalButton}
          >
            {t('explore.locked.unlock')}
          </Button>
          <Pressable onPress={onClose} style={styles.modalCancel}>
            <Typography variant="body" color="secondary">
              {t('common.cancel')}
            </Typography>
          </Pressable>
        </Pressable>
      </Pressable>
    </Modal>
  )
}

/**
 * Session List Component
 * Scrollable list of session cards filtered by tab
 */
function SessionList({
  sessions,
  isLocked,
  onSessionPress,
  onFavoriteToggle,
  onLockedPress,
}: {
  sessions: ExploreSession[]
  isLocked: boolean
  onSessionPress: (sessionId: string) => void
  onFavoriteToggle: (sessionId: string, isFavorite: boolean) => void
  onLockedPress: () => void
}) {
  if (sessions.length === 0) {
    return <EmptyState />
  }

  return (
    <View style={styles.sessionList}>
      {sessions.map((session) => (
        <SessionCard
          key={session.id}
          id={session.id}
          title={session.title}
          duration={session.duration_minutes}
          mediaType={session.media_type}
          category={session.type_key}
          thumbnailUrl={session.thumbnail_url}
          isFavorite={session.is_favorite}
          isLocked={isLocked}
          onPress={() => {
            if (isLocked) {
              onLockedPress()
            } else {
              onSessionPress(session.id)
            }
          }}
          onFavoriteToggle={() => {
            if (!isLocked) {
              onFavoriteToggle(session.id, session.is_favorite)
            }
          }}
          testID={`session-card-${session.id}`}
        />
      ))}
    </View>
  )
}

/**
 * Main Explore Screen Component
 */
export default function ExploreScreen() {
  const router = useRouter()
  const { t } = useTranslation()
  const { colors } = useTheme()

  // State
  const [activeTab, setActiveTab] = useState<ExploreTab>('quick')
  const [showPaywall, setShowPaywall] = useState(false)
  const [refreshing, setRefreshing] = useState(false)

  // Data fetching
  const { data, isLoading, error, refetch } = useExploreSessions()
  const { mutate: toggleFavorite } = useToggleFavorite()

  // Computed values
  const subscription = data?.subscription
  const isLocked = subscription ? isTrialExpired(subscription) : false

  // Filter sessions by active tab - memoize the sessions array itself
  const sessionsData = useMemo(() => data?.sessions || [], [data?.sessions])

  const filteredSessions = useMemo(
    () => filterSessionsByTab(sessionsData, activeTab),
    [sessionsData, activeTab]
  )

  // Handlers
  const handleRefresh = useCallback(async () => {
    setRefreshing(true)
    await refetch()
    setRefreshing(false)
  }, [refetch])

  const handleTabChange = useCallback((tab: ExploreTab) => {
    setActiveTab(tab)
  }, [])

  const handleSessionPress = useCallback(
    (sessionId: string) => {
      router.push(`/session/${sessionId}` as Href)
    },
    [router]
  )

  const handleFavoriteToggle = useCallback(
    (sessionId: string, isFavorite: boolean) => {
      toggleFavorite({ sessionId, isFavorite })
    },
    [toggleFavorite]
  )

  const handleLockedPress = useCallback(() => {
    setShowPaywall(true)
  }, [])

  const handleUpgrade = useCallback(() => {
    setShowPaywall(false)
    // Navigate to paywall/subscription screen
    router.push('/settings' as Href)
  }, [router])

  // Error state
  if (error && !data) {
    return (
      <SafeAreaView
        style={[styles.container, { backgroundColor: colors.background }]}
        edges={['top']}
      >
        <View style={styles.header}>
          <Typography variant="h1" weight="bold">
            {t('explore.title')}
          </Typography>
        </View>
        <View style={styles.errorContainer}>
          <Typography variant="body" color="secondary" center>
            {t('errors.generic')}
          </Typography>
          <Button
            variant="secondary"
            size="md"
            onPress={() => refetch()}
            style={styles.retryButton}
          >
            {t('common.retry')}
          </Button>
        </View>
      </SafeAreaView>
    )
  }

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: colors.background }]}
      edges={['top']}
    >
      {/* Header */}
      <View style={styles.header}>
        <Typography variant="h1" weight="bold">
          {t('explore.title')}
        </Typography>
        <Typography variant="body" color="secondary">
          {t('explore.subtitle')}
        </Typography>
      </View>

      {/* Tabs */}
      <ExploreTabs activeTab={activeTab} onTabChange={handleTabChange} />

      {/* Content */}
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={handleRefresh}
            tintColor={COLORS.accent.primary}
          />
        }
      >
        {isLoading && !data ? (
          <LoadingSkeleton />
        ) : (
          <SessionList
            sessions={filteredSessions}
            isLocked={isLocked}
            onSessionPress={handleSessionPress}
            onFavoriteToggle={handleFavoriteToggle}
            onLockedPress={handleLockedPress}
          />
        )}
      </ScrollView>

      {/* Paywall Modal */}
      <PaywallModal
        visible={showPaywall}
        onClose={() => setShowPaywall(false)}
        onUpgrade={handleUpgrade}
      />
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    paddingHorizontal: SPACING.lg,
    paddingTop: SPACING.lg,
    paddingBottom: SPACING.md,
  },
  tabsScroll: {
    flexGrow: 0,
    marginBottom: SPACING.md,
  },
  tabsScrollContent: {
    paddingHorizontal: SPACING.lg,
    gap: SPACING.sm,
  },
  tab: {
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    borderRadius: BORDER_RADIUS.full,
  },
  activeTab: {
    // Active styles applied inline
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: SPACING.lg,
    paddingBottom: SPACING['2xl'],
  },
  sessionList: {
    // Session cards handle their own spacing
  },
  // Loading skeleton
  skeletonContainer: {
    gap: SPACING.sm,
  },
  skeletonCard: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: BORDER_RADIUS.md,
    overflow: 'hidden',
    height: 80,
  },
  skeletonThumbnail: {
    width: 80,
    height: 80,
  },
  skeletonContent: {
    flex: 1,
    padding: SPACING.md,
    gap: SPACING.sm,
  },
  skeletonTitle: {
    height: 16,
    borderRadius: 4,
    width: '80%',
  },
  skeletonBadges: {
    height: 12,
    borderRadius: 4,
    width: '50%',
  },
  // Empty state
  emptyContainer: {
    paddingVertical: SPACING['2xl'],
    alignItems: 'center',
  },
  emptyTitle: {
    marginBottom: SPACING.sm,
  },
  // Error state
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: SPACING.lg,
  },
  retryButton: {
    marginTop: SPACING.lg,
  },
  // Paywall modal
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: SPACING.lg,
  },
  modalContent: {
    width: '100%',
    maxWidth: 400,
    borderRadius: BORDER_RADIUS.lg,
    padding: SPACING.xl,
    alignItems: 'center',
  },
  modalMessage: {
    marginTop: SPACING.sm,
    marginBottom: SPACING.lg,
  },
  modalButton: {
    marginBottom: SPACING.md,
  },
  modalCancel: {
    padding: SPACING.sm,
  },
})
