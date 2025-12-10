/**
 * Session Player Screen
 * Dynamic route for playing individual sessions
 * Includes YouTube/audio player, why it helps section, and post-session check-in
 */

import React, { useState, useCallback, useRef, useEffect } from 'react'
import {
  View,
  StyleSheet,
  Pressable,
  ActivityIndicator,
  ScrollView,
  Modal,
  Dimensions,
} from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { useLocalSearchParams, useRouter, Href } from 'expo-router'
import { useTranslation } from 'react-i18next'
import { Audio } from 'expo-av'
import { Typography } from '@/components/ui/typography'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Slider } from '@/components/ui/slider'
import { useTheme } from '@/contexts/theme-context'
import { useSession, useSessionCompletion, extractYouTubeId, isYouTubeUrl } from '@/hooks/use-session'
import { SPACING, COLORS, BORDER_RADIUS } from '@/constants/theme'
import { SessionTypeKey } from '@/lib/supabase'

const { width: screenWidth } = Dimensions.get('window')

// Category colors and icons
const CATEGORY_COLORS: Record<SessionTypeKey, string> = {
  BREATH: '#87CEEB',
  YOGA: '#90EE90',
  MIND: '#DDA0DD',
  SLEEP: '#4169E1',
  CREATE: '#FFB347',
}

const CATEGORY_ICONS: Record<SessionTypeKey, string> = {
  BREATH: '||',
  YOGA: '||',
  MIND: '||',
  SLEEP: '||',
  CREATE: '||',
}

/**
 * Session Header Component
 * Shows title, duration, category, and back button
 */
function SessionHeader({
  title,
  duration,
  category,
  onBack,
}: {
  title: string
  duration: number
  category: SessionTypeKey
  onBack: () => void
}) {
  const { t } = useTranslation()
  const { colors } = useTheme()
  const categoryColor = CATEGORY_COLORS[category] || '#888888'
  const categoryLabel = t(`session.categories.${category.toLowerCase()}`)

  return (
    <View style={styles.header}>
      <Pressable
        onPress={onBack}
        style={styles.backButton}
        accessibilityRole="button"
        accessibilityLabel={t('common.back')}
      >
        <Typography variant="h3" color="secondary">
          {'\u2190'}
        </Typography>
      </Pressable>

      <View style={styles.headerCenter}>
        <Typography variant="h2" weight="semibold" numberOfLines={2} center>
          {title}
        </Typography>
        <View style={styles.headerBadges}>
          {/* Duration Badge */}
          <View style={[styles.badge, { backgroundColor: colors.surface }]}>
            <Typography variant="small" color="secondary">
              {duration} {t('session.details.duration', { minutes: '' }).replace('{{minutes}}', '').trim() || 'min'}
            </Typography>
          </View>

          {/* Category Badge */}
          <View style={[styles.badge, { backgroundColor: categoryColor + '30' }]}>
            <Typography variant="small" style={{ color: categoryColor }}>
              {categoryLabel}
            </Typography>
          </View>
        </View>
      </View>

      {/* Spacer for alignment */}
      <View style={styles.headerSpacer} />
    </View>
  )
}

/**
 * YouTube Player Component
 * Embeds YouTube video using WebView
 */
function YouTubePlayer({
  videoId,
  onEnd,
}: {
  videoId: string
  onEnd: () => void
}) {
  const [isLoading, setIsLoading] = useState(true)
  const [isPlaying, setIsPlaying] = useState(false)
  const { colors } = useTheme()

  // For React Native, we'll use a simple placeholder that indicates video
  // In production, you would use react-native-youtube-iframe
  // For this MVP, we'll show a simulated player with play button

  const handlePlay = () => {
    setIsPlaying(true)
    setIsLoading(false)
    // Simulate video ending after some time (for testing)
    // In production, this would be handled by the actual YouTube player
  }

  const handleSimulateEnd = () => {
    setIsPlaying(false)
    onEnd()
  }

  return (
    <View style={styles.playerContainer}>
      <View style={[styles.videoPlayer, { backgroundColor: colors.surface }]}>
        {isLoading && !isPlaying && (
          <View style={styles.playerOverlay}>
            <Typography variant="body" color="secondary" center>
              YouTube Video
            </Typography>
            <Typography variant="small" color="secondary" center style={styles.videoIdText}>
              ID: {videoId}
            </Typography>
            <Pressable
              onPress={handlePlay}
              style={styles.playButton}
              accessibilityRole="button"
              accessibilityLabel="Play video"
            >
              <View style={styles.playIcon}>
                <Typography variant="h1" style={{ color: '#FFFFFF' }}>
                  {'\u25B6'}
                </Typography>
              </View>
            </Pressable>
          </View>
        )}
        {isPlaying && (
          <View style={styles.playerOverlay}>
            <Typography variant="body" color="accent" center>
              Playing...
            </Typography>
            <Pressable
              onPress={handleSimulateEnd}
              style={[styles.playButton, styles.completeButton]}
              accessibilityRole="button"
              accessibilityLabel="Complete session"
            >
              <Typography variant="body" style={{ color: '#000000' }}>
                Complete
              </Typography>
            </Pressable>
          </View>
        )}
      </View>
    </View>
  )
}

/**
 * Audio Player Component
 * Uses expo-av for audio playback
 */
function AudioPlayer({
  audioUrl,
  duration,
  onEnd,
}: {
  audioUrl: string
  duration: number
  onEnd: () => void
}) {
  const { t } = useTranslation()
  const { colors } = useTheme()
  const [sound, setSound] = useState<Audio.Sound | null>(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [position, setPosition] = useState(0)
  const [totalDuration, setTotalDuration] = useState(duration * 60 * 1000) // Convert to ms

  useEffect(() => {
    return () => {
      // Cleanup sound on unmount
      if (sound) {
        sound.unloadAsync()
      }
    }
  }, [sound])

  const loadAndPlayAudio = async () => {
    try {
      setIsLoading(true)

      // Configure audio mode
      await Audio.setAudioModeAsync({
        playsInSilentModeIOS: true,
        staysActiveInBackground: true,
      })

      const { sound: newSound } = await Audio.Sound.createAsync(
        { uri: audioUrl },
        { shouldPlay: true },
        onPlaybackStatusUpdate
      )

      setSound(newSound)
      setIsPlaying(true)
      setIsLoading(false)
    } catch (error) {
      console.error('Error loading audio:', error)
      setIsLoading(false)
    }
  }

  const onPlaybackStatusUpdate = (status: any) => {
    if (status.isLoaded) {
      setPosition(status.positionMillis || 0)
      setTotalDuration(status.durationMillis || totalDuration)
      setIsPlaying(status.isPlaying)

      if (status.didJustFinish) {
        onEnd()
      }
    }
  }

  const togglePlayPause = async () => {
    if (!sound) {
      await loadAndPlayAudio()
      return
    }

    if (isPlaying) {
      await sound.pauseAsync()
    } else {
      await sound.playAsync()
    }
  }

  const formatTime = (ms: number) => {
    const totalSeconds = Math.floor(ms / 1000)
    const minutes = Math.floor(totalSeconds / 60)
    const seconds = totalSeconds % 60
    return `${minutes}:${seconds.toString().padStart(2, '0')}`
  }

  const progress = totalDuration > 0 ? (position / totalDuration) * 100 : 0

  return (
    <View style={styles.playerContainer}>
      <View style={[styles.audioPlayer, { backgroundColor: colors.surface }]}>
        {/* Progress Bar */}
        <View style={styles.progressContainer}>
          <View style={[styles.progressTrack, { backgroundColor: colors.surfaceAlt }]}>
            <View
              style={[
                styles.progressFill,
                { width: `${progress}%`, backgroundColor: COLORS.accent.primary },
              ]}
            />
          </View>
          <View style={styles.timeLabels}>
            <Typography variant="small" color="secondary">
              {formatTime(position)}
            </Typography>
            <Typography variant="small" color="secondary">
              {formatTime(totalDuration)}
            </Typography>
          </View>
        </View>

        {/* Play/Pause Button */}
        <Pressable
          onPress={togglePlayPause}
          disabled={isLoading}
          style={styles.audioPlayButton}
          accessibilityRole="button"
          accessibilityLabel={isPlaying ? t('session.player.pause') : t('session.player.play')}
        >
          {isLoading ? (
            <ActivityIndicator size="large" color={COLORS.accent.primary} />
          ) : (
            <View style={styles.audioPlayIcon}>
              <Typography variant="h1" style={{ color: '#000000' }}>
                {isPlaying ? '\u23F8' : '\u25B6'}
              </Typography>
            </View>
          )}
        </Pressable>
      </View>
    </View>
  )
}

/**
 * Why This Helps Section
 * Displays bullet points explaining session benefits
 */
function WhyThisHelpsSection({ points }: { points: string[] }) {
  const { t } = useTranslation()
  const { colors } = useTheme()

  if (points.length === 0) {
    return null
  }

  return (
    <View style={styles.whySection}>
      <Typography variant="h3" weight="semibold" style={styles.whySectionTitle}>
        {t('session.whyHelps.title')}
      </Typography>
      <View style={styles.bulletList}>
        {points.map((point, index) => (
          <View key={index} style={styles.bulletItem}>
            <View style={[styles.bulletDot, { backgroundColor: COLORS.accent.primary }]} />
            <Typography variant="body" color="secondary" style={styles.bulletText}>
              {point}
            </Typography>
          </View>
        ))}
      </View>
    </View>
  )
}

/**
 * Usage Hint Component
 * Motivational text below the why section
 */
function UsageHint() {
  const { t } = useTranslation()
  const { colors } = useTheme()

  return (
    <Card variant="default" padding="md" rounded="md" style={styles.hintCard}>
      <Typography variant="caption" color="secondary" style={styles.hintLabel}>
        {t('session.whyHelps.hint')}
      </Typography>
      <Typography variant="body" color="accent">
        {t('session.whyHelps.hintText')}
      </Typography>
    </Card>
  )
}

/**
 * Post-Session Modal
 * Appears after session completion for mood/craving check-in
 */
function PostSessionModal({
  visible,
  onSave,
  onSkip,
  isSaving,
}: {
  visible: boolean
  onSave: (mood: number, craving: number) => void
  onSkip: () => void
  isSaving: boolean
}) {
  const { t } = useTranslation()
  const { colors, isDark } = useTheme()
  const [mood, setMood] = useState(5)
  const [craving, setCraving] = useState(5)

  const handleSave = () => {
    onSave(mood, craving)
  }

  // Emoji indicators for mood
  const getMoodEmoji = (value: number) => {
    if (value <= 3) return ':('
    if (value <= 5) return ':|'
    if (value <= 7) return ':)'
    return ':D'
  }

  // Emoji indicators for craving
  const getCravingEmoji = (value: number) => {
    if (value <= 3) return 'Low'
    if (value <= 5) return 'Med'
    if (value <= 7) return 'High'
    return 'Strong'
  }

  return (
    <Modal
      visible={visible}
      animationType="slide"
      transparent
      onRequestClose={onSkip}
    >
      <View style={styles.modalOverlay}>
        <View style={[styles.modalContent, { backgroundColor: colors.background }]}>
          {/* Header */}
          <View style={styles.modalHeader}>
            <Typography variant="h2" weight="bold" center>
              {t('session.postCheck.title')}
            </Typography>
            <Typography variant="body" color="secondary" center>
              {t('session.postCheck.subtitle')}
            </Typography>
          </View>

          {/* Mood Slider */}
          <View style={styles.sliderSection}>
            <View style={styles.sliderHeader}>
              <Typography variant="body" weight="medium">
                {t('session.postCheck.mood')}
              </Typography>
              <Typography variant="h3" color="accent">
                {mood} {getMoodEmoji(mood)}
              </Typography>
            </View>
            <Slider
              value={mood}
              onValueChange={setMood}
              min={1}
              max={10}
              leftLabel="1"
              rightLabel="10"
            />
            <Typography variant="small" color="secondary" center>
              {t('session.postCheck.moodScale')}
            </Typography>
          </View>

          {/* Craving Slider */}
          <View style={styles.sliderSection}>
            <View style={styles.sliderHeader}>
              <Typography variant="body" weight="medium">
                {t('session.postCheck.craving')}
              </Typography>
              <Typography variant="h3" color="accent">
                {craving} {getCravingEmoji(craving)}
              </Typography>
            </View>
            <Slider
              value={craving}
              onValueChange={setCraving}
              min={1}
              max={10}
              leftLabel="1"
              rightLabel="10"
            />
            <Typography variant="small" color="secondary" center>
              {t('session.postCheck.cravingScale')}
            </Typography>
          </View>

          {/* Actions */}
          <View style={styles.modalActions}>
            <Button
              variant="primary"
              size="lg"
              fullWidth
              onPress={handleSave}
              loading={isSaving}
              disabled={isSaving}
            >
              {t('common.save')}
            </Button>
            <Pressable
              onPress={onSkip}
              disabled={isSaving}
              style={styles.skipButton}
              accessibilityRole="button"
              accessibilityLabel={t('common.skip')}
            >
              <Typography variant="body" color="secondary">
                {t('common.skip')}
              </Typography>
            </Pressable>
          </View>

          {/* Success Message */}
          <Typography variant="body" color="accent" center style={styles.successMessage}>
            {t('session.success')}
          </Typography>
        </View>
      </View>
    </Modal>
  )
}

/**
 * Loading State Component
 */
function LoadingState() {
  const { colors } = useTheme()

  return (
    <View style={styles.loadingContainer}>
      <ActivityIndicator size="large" color={COLORS.accent.primary} />
    </View>
  )
}

/**
 * Error State Component
 */
function ErrorState({ message, onRetry }: { message: string; onRetry: () => void }) {
  const { t } = useTranslation()

  return (
    <View style={styles.errorContainer}>
      <Typography variant="h3" center style={styles.errorTitle}>
        {t('errors.sessionLoad')}
      </Typography>
      <Typography variant="body" color="secondary" center>
        {message}
      </Typography>
      <Button variant="secondary" size="md" onPress={onRetry} style={styles.retryButton}>
        {t('common.retry')}
      </Button>
    </View>
  )
}

/**
 * Main Session Player Screen
 */
export default function SessionPlayerScreen() {
  const router = useRouter()
  const { id } = useLocalSearchParams<{ id: string }>()
  const { t } = useTranslation()
  const { colors } = useTheme()

  const { data: session, isLoading, error, refetch } = useSession(id)
  const { mutate: saveCompletion, isPending: isSaving } = useSessionCompletion()

  const [showPostModal, setShowPostModal] = useState(false)

  const handleBack = useCallback(() => {
    router.back()
  }, [router])

  const handleSessionEnd = useCallback(() => {
    setShowPostModal(true)
  }, [])

  const handleSaveCompletion = useCallback(
    (mood: number, craving: number) => {
      if (!id) return

      saveCompletion(
        {
          session_id: id,
          mood_after: mood,
          craving_after: craving,
        },
        {
          onSuccess: () => {
            setShowPostModal(false)
            router.replace('/' as Href)
          },
          onError: () => {
            // Still close modal and navigate even on error
            setShowPostModal(false)
            router.replace('/' as Href)
          },
        }
      )
    },
    [id, saveCompletion, router]
  )

  const handleSkip = useCallback(() => {
    if (!id) {
      router.replace('/' as Href)
      return
    }

    // Save completion without mood/craving data
    saveCompletion(
      {
        session_id: id,
        mood_after: null,
        craving_after: null,
      },
      {
        onSuccess: () => {
          setShowPostModal(false)
          router.replace('/' as Href)
        },
        onError: () => {
          setShowPostModal(false)
          router.replace('/' as Href)
        },
      }
    )
  }, [id, saveCompletion, router])

  if (isLoading) {
    return (
      <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
        <LoadingState />
      </SafeAreaView>
    )
  }

  if (error || !session) {
    return (
      <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
        <View style={styles.header}>
          <Pressable onPress={handleBack} style={styles.backButton}>
            <Typography variant="h3" color="secondary">
              {'\u2190'}
            </Typography>
          </Pressable>
        </View>
        <ErrorState
          message={error?.message || t('errors.notFound')}
          onRetry={() => refetch()}
        />
      </SafeAreaView>
    )
  }

  const isYouTube = isYouTubeUrl(session.media_url)
  const youtubeVideoId = isYouTube ? extractYouTubeId(session.media_url) : null
  const isAudio = session.media_type === 'AUDIO'

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Session Header */}
        <SessionHeader
          title={session.title}
          duration={session.duration_minutes}
          category={session.type_key}
          onBack={handleBack}
        />

        {/* Media Player */}
        {isYouTube && youtubeVideoId ? (
          <YouTubePlayer videoId={youtubeVideoId} onEnd={handleSessionEnd} />
        ) : isAudio ? (
          <AudioPlayer
            audioUrl={session.media_url}
            duration={session.duration_minutes}
            onEnd={handleSessionEnd}
          />
        ) : (
          // Fallback for text or other media types
          <View style={styles.playerContainer}>
            <Card variant="default" padding="lg" rounded="md">
              <Typography variant="body" center>
                {session.long_description || session.short_description}
              </Typography>
              <Button
                variant="primary"
                size="md"
                onPress={handleSessionEnd}
                style={styles.completeTextButton}
              >
                {t('session.player.complete')}
              </Button>
            </Card>
          </View>
        )}

        {/* Why This Helps */}
        <WhyThisHelpsSection points={session.why_it_helps} />

        {/* Usage Hint */}
        <UsageHint />
      </ScrollView>

      {/* Post-Session Modal */}
      <PostSessionModal
        visible={showPostModal}
        onSave={handleSaveCompletion}
        onSkip={handleSkip}
        isSaving={isSaving}
      />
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
    paddingTop: SPACING.md,
    paddingBottom: SPACING['2xl'],
  },
  header: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: SPACING.lg,
  },
  backButton: {
    width: 44,
    height: 44,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerCenter: {
    flex: 1,
    alignItems: 'center',
    paddingHorizontal: SPACING.sm,
  },
  headerBadges: {
    flexDirection: 'row',
    gap: SPACING.sm,
    marginTop: SPACING.sm,
  },
  badge: {
    paddingHorizontal: SPACING.sm,
    paddingVertical: SPACING.xs,
    borderRadius: BORDER_RADIUS.full,
  },
  headerSpacer: {
    width: 44,
  },
  playerContainer: {
    marginBottom: SPACING.lg,
  },
  videoPlayer: {
    width: '100%',
    aspectRatio: 16 / 9,
    borderRadius: BORDER_RADIUS.md,
    overflow: 'hidden',
    justifyContent: 'center',
    alignItems: 'center',
  },
  playerOverlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: SPACING.lg,
  },
  videoIdText: {
    marginTop: SPACING.xs,
    opacity: 0.7,
  },
  playButton: {
    marginTop: SPACING.lg,
  },
  playIcon: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: COLORS.accent.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  completeButton: {
    backgroundColor: COLORS.accent.primary,
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.sm,
    borderRadius: BORDER_RADIUS.sm,
    marginTop: SPACING.lg,
  },
  audioPlayer: {
    width: '100%',
    paddingVertical: SPACING.xl,
    paddingHorizontal: SPACING.lg,
    borderRadius: BORDER_RADIUS.md,
  },
  progressContainer: {
    marginBottom: SPACING.lg,
  },
  progressTrack: {
    height: 4,
    borderRadius: 2,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: 2,
  },
  timeLabels: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: SPACING.xs,
  },
  audioPlayButton: {
    alignSelf: 'center',
  },
  audioPlayIcon: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: COLORS.accent.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  whySection: {
    marginBottom: SPACING.lg,
  },
  whySectionTitle: {
    marginBottom: SPACING.md,
  },
  bulletList: {
    gap: SPACING.sm,
  },
  bulletItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  bulletDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    marginTop: 8,
    marginRight: SPACING.sm,
  },
  bulletText: {
    flex: 1,
  },
  hintCard: {
    marginBottom: SPACING.lg,
  },
  hintLabel: {
    marginBottom: SPACING.xs,
  },
  completeTextButton: {
    marginTop: SPACING.lg,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: SPACING.lg,
  },
  errorTitle: {
    marginBottom: SPACING.sm,
  },
  retryButton: {
    marginTop: SPACING.lg,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    borderTopLeftRadius: BORDER_RADIUS.lg,
    borderTopRightRadius: BORDER_RADIUS.lg,
    paddingHorizontal: SPACING.lg,
    paddingTop: SPACING.xl,
    paddingBottom: SPACING['2xl'],
  },
  modalHeader: {
    marginBottom: SPACING.xl,
  },
  sliderSection: {
    marginBottom: SPACING.lg,
  },
  sliderHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.xs,
  },
  modalActions: {
    marginTop: SPACING.lg,
    gap: SPACING.md,
  },
  skipButton: {
    alignSelf: 'center',
    padding: SPACING.sm,
  },
  successMessage: {
    marginTop: SPACING.lg,
  },
})
