/**
 * SessionCard Component
 * Card component for displaying session in Explore/Library screen
 * Features: thumbnail, title, duration badge, media type badge, favorite star
 */

import React from 'react'
import {
  View,
  Pressable,
  StyleSheet,
  Image,
} from 'react-native'
import { Typography } from './typography'
import { useTheme } from '@/contexts/theme-context'
import { COLORS, SPACING, BORDER_RADIUS } from '@/constants/theme'
import { SessionTypeKey, MediaType } from '@/lib/supabase'

export interface SessionCardProps {
  /** Session ID */
  id: string
  /** Session title (translated) */
  title: string
  /** Duration in minutes */
  duration: number
  /** Media type */
  mediaType: MediaType
  /** Session category */
  category: SessionTypeKey
  /** Thumbnail URL */
  thumbnailUrl?: string | null
  /** Whether session is favorited */
  isFavorite: boolean
  /** Whether session is locked (trial expired) */
  isLocked?: boolean
  /** Callback when card is pressed */
  onPress: () => void
  /** Callback when favorite star is toggled */
  onFavoriteToggle: () => void
  /** Test ID for testing */
  testID?: string
}

// Category colors for badges
const CATEGORY_COLORS: Record<SessionTypeKey, string> = {
  BREATH: '#87CEEB',
  YOGA: '#90EE90',
  MIND: '#DDA0DD',
  SLEEP: '#4169E1',
  CREATE: '#FFB347',
}

// Media type labels
const MEDIA_TYPE_LABELS: Record<MediaType, string> = {
  VIDEO: 'Video',
  AUDIO: 'Audio',
  TEXT: 'Guide',
}

/**
 * Favorite Star Button
 */
function FavoriteButton({
  isFavorite,
  onPress,
}: {
  isFavorite: boolean
  onPress: () => void
}) {
  return (
    <Pressable
      onPress={(e) => {
        e.stopPropagation()
        onPress()
      }}
      style={styles.favoriteButton}
      accessibilityRole="button"
      accessibilityLabel={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
      accessibilityState={{ checked: isFavorite }}
      hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
    >
      <Typography
        variant="h3"
        style={{
          color: isFavorite ? COLORS.accent.primary : 'rgba(255,255,255,0.5)',
        }}
      >
        {isFavorite ? '\u2605' : '\u2606'}
      </Typography>
    </Pressable>
  )
}

/**
 * Lock Overlay for expired trials
 */
function LockOverlay() {
  return (
    <View style={styles.lockOverlay}>
      <View style={styles.lockIcon}>
        <Typography variant="h2" style={{ color: '#FFFFFF' }}>
          {'\u{1F512}'}
        </Typography>
      </View>
    </View>
  )
}

/**
 * Placeholder Thumbnail with category icon
 */
function PlaceholderThumbnail({ category }: { category: SessionTypeKey }) {
  const categoryColor = CATEGORY_COLORS[category] || '#888888'

  // Category icons using unicode characters
  const CATEGORY_ICONS: Record<SessionTypeKey, string> = {
    BREATH: '\u{1F32C}', // Wind
    YOGA: '\u{1F9D8}', // Person in lotus position
    MIND: '\u{1F9E0}', // Brain
    SLEEP: '\u{1F319}', // Crescent moon
    CREATE: '\u{1F3A8}', // Artist palette
  }

  return (
    <View style={[styles.placeholderThumbnail, { backgroundColor: categoryColor + '40' }]}>
      <Typography variant="h2" style={{ color: categoryColor }}>
        {CATEGORY_ICONS[category] || '\u{2728}'}
      </Typography>
    </View>
  )
}

/**
 * SessionCard component for explore screen
 */
export function SessionCard({
  id: _id,
  title,
  duration,
  mediaType,
  category,
  thumbnailUrl,
  isFavorite,
  isLocked = false,
  onPress,
  onFavoriteToggle,
  testID,
}: SessionCardProps) {
  const { colors, isDark } = useTheme()
  const categoryColor = CATEGORY_COLORS[category] || '#888888'
  const mediaTypeLabel = MEDIA_TYPE_LABELS[mediaType] || mediaType

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.container,
        {
          backgroundColor: colors.surface,
          borderColor: colors.borderColor,
          opacity: pressed ? 0.9 : 1,
          transform: [{ scale: pressed ? 0.98 : 1 }],
        },
      ]}
      accessibilityRole="button"
      accessibilityLabel={`${title}, ${duration} minutes, ${mediaTypeLabel}`}
      testID={testID}
    >
      {/* Thumbnail */}
      <View style={styles.thumbnailContainer}>
        {thumbnailUrl ? (
          <Image
            source={{ uri: thumbnailUrl }}
            style={styles.thumbnail}
            resizeMode="cover"
          />
        ) : (
          <PlaceholderThumbnail category={category} />
        )}

        {/* Duration Badge (on thumbnail) */}
        <View style={styles.durationBadge}>
          <Typography variant="small" weight="medium" style={{ color: '#FFFFFF' }}>
            {duration} min
          </Typography>
        </View>

        {/* Lock Overlay */}
        {isLocked && <LockOverlay />}
      </View>

      {/* Content */}
      <View style={styles.content}>
        {/* Title */}
        <Typography
          variant="body"
          weight="medium"
          numberOfLines={2}
          style={styles.title}
        >
          {title}
        </Typography>

        {/* Badges Row */}
        <View style={styles.badgesRow}>
          {/* Media Type Badge */}
          <View
            style={[
              styles.badge,
              { backgroundColor: isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)' },
            ]}
          >
            <Typography variant="small" color="secondary">
              {mediaTypeLabel}
            </Typography>
          </View>

          {/* Category Badge */}
          <View
            style={[
              styles.badge,
              { backgroundColor: categoryColor + '30' },
            ]}
          >
            <Typography variant="small" style={{ color: categoryColor }}>
              {category}
            </Typography>
          </View>
        </View>
      </View>

      {/* Favorite Button */}
      <FavoriteButton isFavorite={isFavorite} onPress={onFavoriteToggle} />
    </Pressable>
  )
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: BORDER_RADIUS.md,
    borderWidth: StyleSheet.hairlineWidth,
    overflow: 'hidden',
    marginBottom: SPACING.sm,
  },
  thumbnailContainer: {
    width: 80,
    height: 80,
    position: 'relative',
  },
  thumbnail: {
    width: '100%',
    height: '100%',
    backgroundColor: '#2A2A2A',
  },
  placeholderThumbnail: {
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  durationBadge: {
    position: 'absolute',
    bottom: SPACING.xs,
    left: SPACING.xs,
    backgroundColor: 'rgba(0,0,0,0.7)',
    paddingHorizontal: SPACING.xs,
    paddingVertical: 2,
    borderRadius: BORDER_RADIUS.sm / 2,
  },
  lockOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.6)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  lockIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    flex: 1,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
  },
  title: {
    marginBottom: SPACING.xs,
  },
  badgesRow: {
    flexDirection: 'row',
    gap: SPACING.xs,
  },
  badge: {
    paddingHorizontal: SPACING.xs,
    paddingVertical: 2,
    borderRadius: BORDER_RADIUS.sm / 2,
  },
  favoriteButton: {
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    alignSelf: 'stretch',
    justifyContent: 'center',
  },
})

export default SessionCard
