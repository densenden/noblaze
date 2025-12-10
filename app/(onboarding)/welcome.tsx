/**
 * Screen 1: Welcome
 * First screen of the onboarding flow
 * Shows NoBlaze brand mark, headline, tagline, and start button
 */

import { View, StyleSheet } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { useRouter, Href } from 'expo-router'
import { useTranslation } from 'react-i18next'
import { Typography } from '@/components/ui/typography'
import { Button } from '@/components/ui/button'
import { useTheme } from '@/contexts/theme-context'
import { SPACING, COLORS } from '@/constants/theme'

/**
 * NoBlaze asterisk-style brand mark component
 */
function NoBlazeLogoMark() {
  return (
    <View style={styles.logoContainer}>
      <View style={styles.logoInner}>
        {/* Asterisk-style brand mark using lines */}
        <View style={[styles.logoLine, styles.logoLineVertical]} />
        <View style={[styles.logoLine, styles.logoLineHorizontal]} />
        <View style={[styles.logoLine, styles.logoLineDiagonal1]} />
        <View style={[styles.logoLine, styles.logoLineDiagonal2]} />
        {/* Center dot */}
        <View style={styles.logoCenterDot} />
      </View>
    </View>
  )
}

export default function WelcomeScreen() {
  const router = useRouter()
  const { t } = useTranslation()
  const { colors } = useTheme()

  const handleStart = () => {
    router.push('/(onboarding)/situation' as Href)
  }

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={styles.content}>
        {/* Logo / Brand Mark */}
        <View style={styles.logoSection}>
          <NoBlazeLogoMark />
        </View>

        {/* Text Content */}
        <View style={styles.textSection}>
          <Typography
            variant="display"
            weight="bold"
            center
            style={styles.headline}
          >
            {t('onboarding.welcome.title')}
          </Typography>

          <Typography
            variant="body"
            color="secondary"
            center
            style={styles.subtitle}
          >
            {t('onboarding.welcome.subtitle')}
          </Typography>

          <Typography
            variant="h3"
            color="accent"
            center
            style={styles.tagline}
          >
            {t('onboarding.welcome.tagline')}
          </Typography>
        </View>

        {/* Spacer */}
        <View style={styles.spacer} />

        {/* Start Button */}
        <View style={styles.buttonSection}>
          <Button
            variant="primary"
            size="lg"
            fullWidth
            onPress={handleStart}
            accessibilityLabel={t('common.start')}
            accessibilityHint="Tap to begin the onboarding process"
          >
            {t('common.start')}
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
    paddingTop: SPACING['3xl'],
    paddingBottom: SPACING.xl,
  },
  logoSection: {
    alignItems: 'center',
    marginBottom: SPACING['2xl'],
  },
  logoContainer: {
    width: 120,
    height: 120,
    justifyContent: 'center',
    alignItems: 'center',
  },
  logoInner: {
    width: 80,
    height: 80,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  logoLine: {
    position: 'absolute',
    backgroundColor: COLORS.accent.primary,
  },
  logoLineVertical: {
    width: 4,
    height: 80,
  },
  logoLineHorizontal: {
    width: 80,
    height: 4,
  },
  logoLineDiagonal1: {
    width: 4,
    height: 80,
    transform: [{ rotate: '45deg' }],
  },
  logoLineDiagonal2: {
    width: 4,
    height: 80,
    transform: [{ rotate: '-45deg' }],
  },
  logoCenterDot: {
    position: 'absolute',
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: COLORS.accent.primary,
  },
  textSection: {
    alignItems: 'center',
  },
  headline: {
    marginBottom: SPACING.md,
  },
  subtitle: {
    marginBottom: SPACING.lg,
    paddingHorizontal: SPACING.md,
  },
  tagline: {
    marginTop: SPACING.sm,
  },
  spacer: {
    flex: 1,
  },
  buttonSection: {
    paddingTop: SPACING.lg,
  },
})
