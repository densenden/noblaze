/**
 * Paywall Screen
 * Displays subscription options when trial expires or user needs to upgrade
 *
 * Features:
 * - Header explaining trial ended
 * - Benefits list (5 bullets)
 * - Pricing cards: Monthly (EUR 3.99/mo), Annual (EUR 39/yr - save 18%)
 * - Subscribe button with Stripe Payment Sheet integration
 * - Restore Purchase link
 */

import { useState, useCallback, useMemo } from 'react'
import {
  View,
  ScrollView,
  Pressable,
  Alert,
  StyleSheet,
  ActivityIndicator,
} from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { useRouter } from 'expo-router'
import { useTranslation } from 'react-i18next'
import { useQueryClient } from '@tanstack/react-query'
import { useTheme } from '@/contexts/theme-context'
import { usePayment } from '@/contexts/stripe-context'
import { useAuth } from '@/lib/auth'
import { Typography } from '@/components/ui/typography'
import { Button } from '@/components/ui/button'
import { COLORS, SPACING, BORDER_RADIUS } from '@/constants/theme'
import { PRODUCTS, formatPrice, type ProductId } from '@/lib/stripe'

/**
 * Benefit item component with checkmark icon
 */
interface BenefitItemProps {
  text: string
}

function BenefitItem({ text }: BenefitItemProps) {
  return (
    <View style={styles.benefitRow}>
      <View
        style={[
          styles.benefitIcon,
          { backgroundColor: `${COLORS.accent.primary}20` },
        ]}
      >
        <Typography
          variant="small"
          weight="bold"
          style={{ color: COLORS.accent.primary }}
        >
          +
        </Typography>
      </View>
      <Typography variant="body" color="primary" style={styles.benefitText}>
        {text}
      </Typography>
    </View>
  )
}

/**
 * Pricing card component
 */
interface PricingCardProps {
  id: ProductId
  title: string
  price: string
  interval: string
  isPopular?: boolean
  savingsText?: string
  isSelected: boolean
  onSelect: () => void
}

function PricingCard({
  id,
  title,
  price,
  interval,
  isPopular = false,
  savingsText,
  isSelected,
  onSelect,
}: PricingCardProps) {
  const { colors, isDark } = useTheme()

  return (
    <Pressable
      onPress={onSelect}
      accessibilityRole="button"
      accessibilityState={{ selected: isSelected }}
      accessibilityLabel={`${title} plan: ${price} per ${interval}`}
    >
      <View
        style={[
          styles.pricingCard,
          {
            backgroundColor: isSelected
              ? `${COLORS.accent.primary}15`
              : isDark
                ? colors.surface
                : colors.background,
            borderColor: isSelected
              ? COLORS.accent.primary
              : colors.borderColor,
            borderWidth: isSelected ? 2 : 1,
          },
        ]}
      >
        {isPopular && (
          <View style={styles.popularBadge}>
            <Typography
              variant="small"
              weight="semibold"
              style={{ color: '#000000' }}
            >
              {savingsText}
            </Typography>
          </View>
        )}

        <View style={styles.pricingContent}>
          <Typography variant="h3" weight="semibold" color="primary">
            {title}
          </Typography>

          <View style={styles.priceRow}>
            <Typography
              variant="display"
              weight="bold"
              style={{ color: COLORS.accent.primary }}
            >
              {price}
            </Typography>
            <Typography
              variant="body"
              color="secondary"
              style={styles.intervalText}
            >
              /{interval}
            </Typography>
          </View>
        </View>

        {/* Selection indicator */}
        <View
          style={[
            styles.selectionIndicator,
            {
              borderColor: isSelected
                ? COLORS.accent.primary
                : colors.borderColor,
              backgroundColor: isSelected ? COLORS.accent.primary : 'transparent',
            },
          ]}
        >
          {isSelected && <View style={styles.checkMark} />}
        </View>
      </View>
    </Pressable>
  )
}

/**
 * Paywall Screen Component
 */
export default function PaywallScreen() {
  const { t, i18n } = useTranslation()
  const router = useRouter()
  const { user } = useAuth()
  const { colors } = useTheme()
  const { initializePayment, presentCheckout, isProcessing } = usePayment()
  const queryClient = useQueryClient()

  const [selectedPlan, setSelectedPlan] = useState<ProductId>('annual')
  const [isSubscribing, setIsSubscribing] = useState(false)
  const [isRestoring, setIsRestoring] = useState(false)

  // Get locale for price formatting
  const locale = i18n.language === 'de' ? 'de-DE' : 'en-US'

  // Format prices for display
  const monthlyPrice = formatPrice(PRODUCTS.monthly.price, 'EUR', locale)
  const annualPrice = formatPrice(PRODUCTS.annual.price, 'EUR', locale)

  // Benefits list
  const benefits = useMemo(
    () => [
      t('paywall.benefits.unlimited'),
      t('paywall.benefits.programs'),
      t('paywall.benefits.offline'),
      t('paywall.benefits.stats'),
      t('paywall.benefits.priority'),
    ],
    [t]
  )

  /**
   * Handle subscription with Stripe Payment Sheet
   */
  const handleSubscribe = useCallback(async () => {
    if (!user?.email) {
      Alert.alert(t('common.error'), t('errors.auth'))
      return
    }

    setIsSubscribing(true)

    try {
      // Initialize payment sheet for selected plan
      const initialized = await initializePayment(selectedPlan)

      if (!initialized) {
        // User was shown an error or cancelled
        return
      }

      // Present payment sheet
      const result = await presentCheckout()

      if (result.success) {
        // Payment successful!
        Alert.alert(
          t('success.saved'),
          t('paywall.benefits.unlimited'),
          [
            {
              text: t('common.ok'),
              onPress: () => {
                // Invalidate subscription data to refetch
                queryClient.invalidateQueries({ queryKey: ['subscription'] })
                queryClient.invalidateQueries({ queryKey: ['homeData'] })
                router.back()
              },
            },
          ]
        )
      } else if (result.error && result.error !== 'cancelled') {
        // Show error (but not if user just cancelled)
        Alert.alert(t('common.error'), result.error)
      }
    } catch (error) {
      console.error('Subscription error:', error)
      Alert.alert(t('common.error'), t('errors.generic'))
    } finally {
      setIsSubscribing(false)
    }
  }, [
    user,
    selectedPlan,
    initializePayment,
    presentCheckout,
    queryClient,
    router,
    t,
  ])

  /**
   * Handle restore purchase
   * Note: For Stripe, this would typically involve checking the backend
   * for existing subscriptions linked to the user's email
   */
  const handleRestore = useCallback(async () => {
    if (!user?.email) {
      Alert.alert(t('common.error'), t('errors.auth'))
      return
    }

    setIsRestoring(true)

    try {
      // In production, call your backend to check for existing subscriptions
      // The backend would:
      // 1. Look up Stripe customer by email
      // 2. Check for active subscriptions
      // 3. Update user record if subscription found

      // For now, show placeholder
      Alert.alert(
        t('settings.subscription.restore'),
        'Checking for existing subscription...',
        [
          {
            text: t('common.ok'),
            onPress: () => {
              // Refresh subscription data
              queryClient.invalidateQueries({ queryKey: ['subscription'] })
              queryClient.invalidateQueries({ queryKey: ['homeData'] })
            },
          },
        ]
      )
    } catch (error) {
      console.error('Restore error:', error)
      Alert.alert(t('common.error'), t('errors.generic'))
    } finally {
      setIsRestoring(false)
    }
  }, [user, queryClient, t])

  // Handle close/dismiss
  const handleClose = useCallback(() => {
    router.back()
  }, [router])

  const isLoading = isSubscribing || isProcessing

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: colors.background }]}
    >
      {/* Header */}
      <View style={styles.header}>
        <Pressable
          onPress={handleClose}
          style={styles.closeButton}
          accessibilityRole="button"
          accessibilityLabel={t('common.close')}
        >
          <Typography variant="h3" color="secondary">
            X
          </Typography>
        </Pressable>
      </View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Title Section */}
        <View style={styles.titleSection}>
          <Typography variant="display" weight="bold" center>
            {t('paywall.title')}
          </Typography>
          <Typography
            variant="body"
            color="secondary"
            center
            style={styles.subtitle}
          >
            {t('paywall.subtitle')}
          </Typography>
        </View>

        {/* Benefits Section */}
        <View style={styles.benefitsSection}>
          <Typography
            variant="h3"
            weight="semibold"
            style={styles.benefitsTitle}
          >
            {t('paywall.benefits.title')}
          </Typography>

          {benefits.map((benefit, index) => (
            <BenefitItem key={index} text={benefit} />
          ))}
        </View>

        {/* Pricing Section */}
        <View style={styles.pricingSection}>
          <Typography
            variant="h3"
            weight="semibold"
            center
            style={styles.pricingTitle}
          >
            {t('paywall.pricing.title')}
          </Typography>

          {/* Annual Plan (recommended) */}
          <PricingCard
            id="annual"
            title={t('paywall.pricing.annual.title')}
            price={annualPrice}
            interval={i18n.language === 'de' ? 'Jahr' : 'year'}
            isPopular={true}
            savingsText={t('paywall.pricing.annual.save')}
            isSelected={selectedPlan === 'annual'}
            onSelect={() => setSelectedPlan('annual')}
          />

          {/* Monthly Plan */}
          <PricingCard
            id="monthly"
            title={t('paywall.pricing.monthly.title')}
            price={monthlyPrice}
            interval={i18n.language === 'de' ? 'Monat' : 'month'}
            isSelected={selectedPlan === 'monthly'}
            onSelect={() => setSelectedPlan('monthly')}
          />
        </View>

        {/* Subscribe Button */}
        <View style={styles.ctaSection}>
          <Button
            variant="primary"
            size="lg"
            onPress={handleSubscribe}
            disabled={isLoading}
            style={styles.subscribeButton}
          >
            {isLoading ? (
              <ActivityIndicator size="small" color="#000000" />
            ) : (
              t('paywall.subscribe')
            )}
          </Button>

          {/* Restore Purchase */}
          <Pressable
            onPress={handleRestore}
            disabled={isRestoring}
            style={({ pressed }) => [
              styles.restoreButton,
              pressed && { opacity: 0.7 },
            ]}
            accessibilityRole="button"
            accessibilityLabel={t('paywall.restore')}
          >
            {isRestoring ? (
              <ActivityIndicator size="small" color={colors.textSecondary} />
            ) : (
              <Typography variant="body" color="secondary" center>
                {t('paywall.restore')}
              </Typography>
            )}
          </Pressable>
        </View>

        {/* Terms */}
        <View style={styles.termsSection}>
          <Typography variant="small" color="secondary" center>
            {t('paywall.terms')}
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
    justifyContent: 'flex-end',
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
  },
  closeButton: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: BORDER_RADIUS.full,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: SPACING.lg,
    paddingBottom: SPACING['2xl'],
  },
  titleSection: {
    marginBottom: SPACING.xl,
    marginTop: SPACING.md,
  },
  subtitle: {
    marginTop: SPACING.sm,
  },
  benefitsSection: {
    marginBottom: SPACING.xl,
  },
  benefitsTitle: {
    marginBottom: SPACING.md,
  },
  benefitRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SPACING.sm,
  },
  benefitIcon: {
    width: 24,
    height: 24,
    borderRadius: BORDER_RADIUS.full,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: SPACING.sm,
  },
  benefitText: {
    flex: 1,
  },
  pricingSection: {
    marginBottom: SPACING.lg,
  },
  pricingTitle: {
    marginBottom: SPACING.md,
  },
  pricingCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: SPACING.md,
    borderRadius: BORDER_RADIUS.md,
    marginBottom: SPACING.sm,
    position: 'relative',
    overflow: 'hidden',
  },
  popularBadge: {
    position: 'absolute',
    top: 0,
    right: 0,
    backgroundColor: COLORS.accent.primary,
    paddingHorizontal: SPACING.sm,
    paddingVertical: SPACING.xs,
    borderBottomLeftRadius: BORDER_RADIUS.sm,
  },
  pricingContent: {
    flex: 1,
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    marginTop: SPACING.xs,
  },
  intervalText: {
    marginLeft: SPACING.xs,
  },
  selectionIndicator: {
    width: 24,
    height: 24,
    borderRadius: BORDER_RADIUS.full,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: SPACING.md,
  },
  checkMark: {
    width: 8,
    height: 8,
    borderRadius: BORDER_RADIUS.full,
    backgroundColor: '#FFFFFF',
  },
  ctaSection: {
    marginBottom: SPACING.md,
  },
  subscribeButton: {
    width: '100%',
  },
  restoreButton: {
    paddingVertical: SPACING.md,
    alignItems: 'center',
  },
  termsSection: {
    paddingHorizontal: SPACING.md,
  },
})
