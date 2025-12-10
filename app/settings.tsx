/**
 * Settings Screen
 * Provides user preferences, account info, subscription status, and support links
 * Includes Stripe Customer Portal link for subscription management
 */

import { useState, useCallback, useMemo } from 'react'
import {
  View,
  ScrollView,
  Pressable,
  Alert,
  Linking,
  StyleSheet,
  ActivityIndicator,
} from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { useRouter } from 'expo-router'
import { useTranslation } from 'react-i18next'
import { useAuth } from '@/lib/auth'
import { useTheme, type ThemeMode } from '@/contexts/theme-context'
import { useLanguage, type Language } from '@/hooks/use-language'
import { useSubscription } from '@/hooks/use-subscription'
import { Typography } from '@/components/ui/typography'
import { Card } from '@/components/ui/card'
import { COLORS, SPACING, BORDER_RADIUS } from '@/constants/theme'

// External URLs for footer links
const PRIVACY_POLICY_URL = 'https://noblaze.app/privacy'
const TERMS_OF_SERVICE_URL = 'https://noblaze.app/terms'
const PROFESSIONAL_HELP_URL = 'https://noblaze.app/help-resources'

/**
 * Settings row component with label and control
 */
interface SettingsRowProps {
  label: string
  children: React.ReactNode
  onPress?: () => void
}

function SettingsRow({ label, children, onPress }: SettingsRowProps) {
  const content = (
    <View style={styles.row}>
      <Typography variant="body" color="primary">
        {label}
      </Typography>
      <View style={styles.rowControl}>{children}</View>
    </View>
  )

  if (onPress) {
    return (
      <Pressable
        onPress={onPress}
        style={({ pressed }) => [pressed && { opacity: 0.7 }]}
        accessibilityRole="button"
        accessibilityLabel={label}
      >
        {content}
      </Pressable>
    )
  }

  return content
}

/**
 * Section header component
 */
function SectionHeader({ title }: { title: string }) {
  return (
    <Typography
      variant="caption"
      color="secondary"
      weight="medium"
      style={styles.sectionHeader}
    >
      {title.toUpperCase()}
    </Typography>
  )
}

/**
 * Toggle button group for theme/language selection
 */
interface ToggleGroupProps<T extends string> {
  options: { value: T; label: string }[]
  value: T
  onChange: (value: T) => void
}

function ToggleGroup<T extends string>({
  options,
  value,
  onChange,
}: ToggleGroupProps<T>) {
  const { colors, isDark } = useTheme()

  return (
    <View style={styles.toggleGroup}>
      {options.map((option) => {
        const isSelected = option.value === value
        return (
          <Pressable
            key={option.value}
            onPress={() => onChange(option.value)}
            style={[
              styles.toggleButton,
              {
                backgroundColor: isSelected
                  ? COLORS.accent.primary
                  : isDark
                    ? colors.surfaceAlt
                    : colors.surface,
                borderColor: isSelected
                  ? COLORS.accent.primary
                  : colors.borderColor,
              },
            ]}
            accessibilityRole="button"
            accessibilityState={{ selected: isSelected }}
            accessibilityLabel={option.label}
          >
            <Typography
              variant="caption"
              weight={isSelected ? 'semibold' : 'regular'}
              style={{
                color: isSelected
                  ? '#000000'
                  : isDark
                    ? colors.textPrimary
                    : colors.textSecondary,
              }}
            >
              {option.label}
            </Typography>
          </Pressable>
        )
      })}
    </View>
  )
}

/**
 * Settings Screen Component
 */
export default function SettingsScreen() {
  const { t } = useTranslation()
  const router = useRouter()
  const { user, signOut, isSignedIn } = useAuth()
  const { themeMode, setThemeMode, colors } = useTheme()
  const { language, setLanguage } = useLanguage()
  const [isSigningOut, setIsSigningOut] = useState(false)

  // Use subscription hook for status and portal access
  const {
    statusLabel,
    statusDetail,
    status,
    daysRemaining,
    canAccessFeatures,
    isLoading: isLoadingSubscription,
    openCustomerPortal,
    showPaywall,
  } = useSubscription()

  // Theme options
  const themeOptions: { value: ThemeMode; label: string }[] = [
    { value: 'dark', label: t('settings.theme.dark') },
    { value: 'light', label: t('settings.theme.light') },
    { value: 'system', label: t('settings.theme.system') },
  ]

  // Language options
  const languageOptions: { value: Language; label: string }[] = [
    { value: 'de', label: t('settings.language.de') },
    { value: 'en', label: t('settings.language.en') },
  ]

  // Handle theme change
  const handleThemeChange = useCallback(
    async (newTheme: ThemeMode) => {
      await setThemeMode(newTheme)
    },
    [setThemeMode]
  )

  // Handle language change
  const handleLanguageChange = useCallback(
    async (newLanguage: Language) => {
      await setLanguage(newLanguage)
    },
    [setLanguage]
  )

  // Handle sign out
  const handleSignOut = useCallback(async () => {
    Alert.alert(
      t('settings.account.signOut'),
      t('settings.account.signOutConfirm'),
      [
        { text: t('common.cancel'), style: 'cancel' },
        {
          text: t('settings.account.signOut'),
          style: 'destructive',
          onPress: async () => {
            setIsSigningOut(true)
            try {
              await signOut()
              router.replace('/')
            } catch (error) {
              console.error('Sign out error:', error)
              Alert.alert(t('common.error'), t('errors.generic'))
            } finally {
              setIsSigningOut(false)
            }
          },
        },
      ]
    )
  }, [signOut, router, t])

  // Handle manage subscription - opens Stripe Customer Portal
  const handleManageSubscription = useCallback(async () => {
    // If no active subscription, show paywall instead
    if (status === 'EXPIRED' || (status === 'TRIAL' && daysRemaining === 0)) {
      showPaywall()
      return
    }

    // Open Stripe Customer Portal
    await openCustomerPortal()
  }, [status, daysRemaining, showPaywall, openCustomerPortal])

  // Handle external link
  const handleExternalLink = useCallback(
    async (url: string) => {
      try {
        const supported = await Linking.canOpenURL(url)
        if (supported) {
          await Linking.openURL(url)
        } else {
          Alert.alert(t('common.error'), t('errors.generic'))
        }
      } catch (error) {
        console.error('Error opening link:', error)
        Alert.alert(t('common.error'), t('errors.generic'))
      }
    },
    [t]
  )

  // Handle back navigation
  const handleBack = useCallback(() => {
    router.back()
  }, [router])

  // Determine subscription badge color
  const subscriptionBadgeColor = useMemo(() => {
    if (status === 'ACTIVE') return COLORS.success
    if (status === 'TRIAL' && daysRemaining > 0) return COLORS.accent.primary
    return COLORS.error
  }, [status, daysRemaining])

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Header */}
      <View style={styles.header}>
        <Pressable
          onPress={handleBack}
          style={styles.backButton}
          accessibilityRole="button"
          accessibilityLabel={t('common.back')}
        >
          <Typography variant="body" color="accent">
            {t('common.back')}
          </Typography>
        </Pressable>
        <Typography variant="h2" weight="semibold">
          {t('settings.title')}
        </Typography>
        <View style={styles.backButton} />
      </View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Preferences Section */}
        <SectionHeader title={t('settings.sections.preferences')} />
        <Card variant="default" padding="none" style={styles.card}>
          {/* Language Toggle */}
          <View style={[styles.cardRow, { borderBottomColor: colors.borderColor }]}>
            <SettingsRow label={t('settings.language.title')}>
              <ToggleGroup
                options={languageOptions}
                value={language}
                onChange={handleLanguageChange}
              />
            </SettingsRow>
          </View>

          {/* Theme Toggle */}
          <View style={styles.cardRowLast}>
            <SettingsRow label={t('settings.theme.title')}>
              <ToggleGroup
                options={themeOptions}
                value={themeMode}
                onChange={handleThemeChange}
              />
            </SettingsRow>
          </View>
        </Card>

        {/* Account Section */}
        <SectionHeader title={t('settings.sections.account')} />
        <Card variant="default" padding="none" style={styles.card}>
          {/* Email Display */}
          <View style={[styles.cardRow, { borderBottomColor: colors.borderColor }]}>
            <SettingsRow label={t('settings.account.signedInAs')}>
              <Typography variant="caption" color="secondary">
                {user?.email || 'Not signed in'}
              </Typography>
            </SettingsRow>
          </View>

          {/* Sign Out Button */}
          <View style={styles.cardRowLast}>
            <Pressable
              onPress={handleSignOut}
              disabled={isSigningOut || !isSignedIn}
              style={({ pressed }) => [
                styles.row,
                pressed && { opacity: 0.7 },
              ]}
              accessibilityRole="button"
              accessibilityLabel={t('settings.account.signOut')}
            >
              {isSigningOut ? (
                <ActivityIndicator size="small" color={COLORS.error} />
              ) : (
                <Typography variant="body" style={{ color: COLORS.error }}>
                  {t('settings.account.signOut')}
                </Typography>
              )}
            </Pressable>
          </View>
        </Card>

        {/* Subscription Section */}
        <SectionHeader title={t('settings.sections.subscription')} />
        <Card variant="default" padding="none" style={styles.card}>
          {/* Subscription Status */}
          <View style={[styles.cardRow, { borderBottomColor: colors.borderColor }]}>
            <SettingsRow label={t('settings.subscription.status')}>
              <View style={styles.subscriptionStatus}>
                {isLoadingSubscription ? (
                  <ActivityIndicator size="small" color={COLORS.accent.primary} />
                ) : (
                  <>
                    <View
                      style={[
                        styles.statusBadge,
                        { backgroundColor: subscriptionBadgeColor },
                      ]}
                    >
                      <Typography
                        variant="small"
                        weight="semibold"
                        style={{ color: '#000000' }}
                      >
                        {statusLabel}
                      </Typography>
                    </View>
                    {statusDetail && (
                      <Typography
                        variant="small"
                        color="secondary"
                        style={styles.statusDetail}
                      >
                        {statusDetail}
                      </Typography>
                    )}
                  </>
                )}
              </View>
            </SettingsRow>
          </View>

          {/* Manage Subscription Button - Opens Stripe Customer Portal */}
          <View style={styles.cardRowLast}>
            <Pressable
              onPress={handleManageSubscription}
              style={({ pressed }) => [
                styles.row,
                pressed && { opacity: 0.7 },
              ]}
              accessibilityRole="button"
              accessibilityLabel={t('settings.subscription.manage')}
            >
              <Typography variant="body" color="accent">
                {canAccessFeatures
                  ? t('settings.subscription.manage')
                  : t('paywall.subscribe')}
              </Typography>
              <Typography variant="body" color="secondary">
                {'>'}
              </Typography>
            </Pressable>
          </View>
        </Card>

        {/* Support & Info Section */}
        <SectionHeader title={t('settings.sections.support')} />
        <Card variant="default" padding="none" style={styles.card}>
          {/* Privacy Policy */}
          <View style={[styles.cardRow, { borderBottomColor: colors.borderColor }]}>
            <Pressable
              onPress={() => handleExternalLink(PRIVACY_POLICY_URL)}
              style={({ pressed }) => [
                styles.row,
                pressed && { opacity: 0.7 },
              ]}
              accessibilityRole="link"
              accessibilityLabel={t('settings.links.privacy')}
            >
              <Typography variant="body" color="primary">
                {t('settings.links.privacy')}
              </Typography>
              <Typography variant="body" color="secondary">
                {'>'}
              </Typography>
            </Pressable>
          </View>

          {/* Terms of Service */}
          <View style={[styles.cardRow, { borderBottomColor: colors.borderColor }]}>
            <Pressable
              onPress={() => handleExternalLink(TERMS_OF_SERVICE_URL)}
              style={({ pressed }) => [
                styles.row,
                pressed && { opacity: 0.7 },
              ]}
              accessibilityRole="link"
              accessibilityLabel={t('settings.links.terms')}
            >
              <Typography variant="body" color="primary">
                {t('settings.links.terms')}
              </Typography>
              <Typography variant="body" color="secondary">
                {'>'}
              </Typography>
            </Pressable>
          </View>

          {/* Professional Help Resources */}
          <View style={styles.cardRowLast}>
            <Pressable
              onPress={() => handleExternalLink(PROFESSIONAL_HELP_URL)}
              style={({ pressed }) => [
                styles.row,
                pressed && { opacity: 0.7 },
              ]}
              accessibilityRole="link"
              accessibilityLabel={t('settings.links.help')}
            >
              <View>
                <Typography variant="body" color="primary">
                  {t('settings.links.help')}
                </Typography>
                <Typography variant="small" color="secondary">
                  {t('settings.links.helpDesc')}
                </Typography>
              </View>
              <Typography variant="body" color="secondary">
                {'>'}
              </Typography>
            </Pressable>
          </View>
        </Card>

        {/* App Version */}
        <View style={styles.versionContainer}>
          <Typography variant="small" color="secondary" center>
            {t('settings.links.version', { version: '1.0.0' })}
          </Typography>
        </View>
      </ScrollView>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.md,
  },
  backButton: {
    width: 60,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: SPACING.md,
    paddingBottom: SPACING['2xl'],
  },
  sectionHeader: {
    marginTop: SPACING.lg,
    marginBottom: SPACING.sm,
    marginLeft: SPACING.xs,
  },
  card: {
    overflow: 'hidden',
  },
  cardRow: {
    borderBottomWidth: StyleSheet.hairlineWidth,
    paddingHorizontal: SPACING.md,
  },
  cardRowLast: {
    paddingHorizontal: SPACING.md,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: SPACING.md,
    minHeight: 52,
  },
  rowControl: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  toggleGroup: {
    flexDirection: 'row',
    borderRadius: BORDER_RADIUS.sm,
    overflow: 'hidden',
  },
  toggleButton: {
    paddingHorizontal: SPACING.sm,
    paddingVertical: SPACING.xs + 2,
    borderWidth: 1,
    marginLeft: -1,
  },
  subscriptionStatus: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statusBadge: {
    paddingHorizontal: SPACING.sm,
    paddingVertical: SPACING.xs,
    borderRadius: BORDER_RADIUS.sm,
  },
  statusDetail: {
    marginLeft: SPACING.sm,
  },
  versionContainer: {
    marginTop: SPACING.xl,
    marginBottom: SPACING.lg,
  },
})
