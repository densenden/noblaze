# NoBlaze - In-App Purchase Configuration

## Subscription Group

**Group Name:** NoBlaze Premium
**Group Reference Name:** noblaze_premium_group

---

## Product 1: Monthly Subscription

### Basic Information

| Field | Value |
|-------|-------|
| Reference Name | NoBlaze Premium Monthly |
| Product ID | noblaze.premium.monthly |
| Type | Auto-Renewable Subscription |
| Duration | 1 Month |
| Family Sharing | No |

### Pricing

| Territory | Price | Tier |
|-----------|-------|------|
| Germany (EUR) | 3,99 | Tier 4 |
| United States (USD) | $3.99 | Tier 4 |
| United Kingdom (GBP) | £3.49 | Tier 4 |
| Switzerland (CHF) | CHF 4.00 | Tier 4 |
| Austria (EUR) | 3,99 | Tier 4 |

### Free Trial

| Field | Value |
|-------|-------|
| Offer Type | Free Trial |
| Duration | 7 Days |
| Eligible Users | New subscribers only |

### Grace Period

| Field | Value |
|-------|-------|
| Billing Grace Period | 16 Days |
| Description | Users retain access while payment issues are resolved |

### Localization - German

| Field | Value |
|-------|-------|
| Display Name | NoBlaze Premium |
| Description | Voller Zugang zu allen Features: SOS-Sessions, Breathwork-Animationen, Tracking und mehr. Monatlich kundbar. Erste 7 Tage kostenlos. |

### Localization - English

| Field | Value |
|-------|-------|
| Display Name | NoBlaze Premium |
| Description | Full access to all features: SOS sessions, breathwork animations, tracking, and more. Cancel monthly. First 7 days free. |

---

## Product 2: Annual Subscription

### Basic Information

| Field | Value |
|-------|-------|
| Reference Name | NoBlaze Premium Annual |
| Product ID | noblaze.premium.yearly |
| Type | Auto-Renewable Subscription |
| Duration | 1 Year |
| Family Sharing | No |

### Pricing

| Territory | Price | Tier |
|-----------|-------|------|
| Germany (EUR) | 39,00 | Tier 39 |
| United States (USD) | $39.99 | Tier 39 |
| United Kingdom (GBP) | £34.99 | Tier 39 |
| Switzerland (CHF) | CHF 39.00 | Tier 39 |
| Austria (EUR) | 39,00 | Tier 39 |

**Savings:** ~18% compared to monthly (12 x 3.99 = 47.88)

### Free Trial

| Field | Value |
|-------|-------|
| Offer Type | Free Trial |
| Duration | 7 Days |
| Eligible Users | New subscribers only |

### Grace Period

| Field | Value |
|-------|-------|
| Billing Grace Period | 16 Days |
| Description | Users retain access while payment issues are resolved |

### Localization - German

| Field | Value |
|-------|-------|
| Display Name | NoBlaze Premium Jahresabo |
| Description | Spare 18%! Voller Zugang fur ein Jahr zu allen Features: SOS-Sessions, Breathwork-Animationen, Tracking und mehr. Jederzeit kundbar. Erste 7 Tage kostenlos. |

### Localization - English

| Field | Value |
|-------|-------|
| Display Name | NoBlaze Premium Annual |
| Description | Save 18%! Full access for one year to all features: SOS sessions, breathwork animations, tracking, and more. Cancel anytime. First 7 days free. |

---

## Subscription Benefits (Marketing)

### What's Included in Premium

**Features Available:**
- Unlimited SOS sessions
- All breathwork patterns and animations
- Full session library access
- Mood and craving tracking
- Weekly statistics and insights
- Personalized recommendations
- Dark and light themes
- German and English languages

**Free Tier Limitations (if implementing):**
- Limited to 3 SOS uses per day
- Basic breathwork only
- No advanced tracking

---

## App Store Subscription Terms

### Required Disclosures

In app, display before purchase:

```
Subscription Terms:

- Free Trial: 7 days, full access
- After Trial: Auto-renews at selected price
- Monthly: EUR 3.99 per month
- Annual: EUR 39 per year (save 18%)
- Cancel anytime in App Store settings
- Unused portion of trial forfeited upon purchase
- Subscription auto-renews unless cancelled 24 hours before end of current period
- Account will be charged for renewal within 24 hours prior to end of current period
- Manage subscriptions in Account Settings after purchase
```

### Privacy Policy Link

Include in subscription flow:
- Privacy Policy: https://noblaze.app/privacy
- Terms of Service: https://noblaze.app/terms

---

## Implementation Code Reference

### Product IDs

```typescript
// constants/subscription.ts
export const SUBSCRIPTION_PRODUCTS = {
  MONTHLY: 'noblaze.premium.monthly',
  YEARLY: 'noblaze.premium.yearly',
} as const;

export const SUBSCRIPTION_PRICES = {
  MONTHLY: {
    amount: 3.99,
    currency: 'EUR',
    period: 'month',
  },
  YEARLY: {
    amount: 39,
    currency: 'EUR',
    period: 'year',
    savings: '18%',
  },
} as const;

export const TRIAL_DURATION_DAYS = 7;
export const GRACE_PERIOD_DAYS = 16;
```

### Stripe Price IDs (for Web)

```typescript
// For web checkout via Stripe
export const STRIPE_PRICES = {
  MONTHLY: process.env.STRIPE_PRICE_MONTHLY_ID,
  YEARLY: process.env.STRIPE_PRICE_YEARLY_ID,
} as const;
```

---

## Offer Codes (Optional)

### Promotional Offers

Create offer codes in App Store Connect for marketing:

| Code | Type | Duration | Discount |
|------|------|----------|----------|
| LAUNCH30 | Free Trial Extension | 30 days | 100% |
| FRIEND25 | Discount | 3 months | 25% off |
| ANNUAL20 | Discount | 1 year | 20% off |

### Redemption

Users redeem in App Store:
1. App Store -> Account -> Redeem Gift Card or Code
2. Enter offer code
3. Subscription applied with discount

---

## Testing Subscriptions

### Sandbox Account Setup

1. App Store Connect -> Users and Access -> Sandbox
2. Create test account (use fake email)
3. On device: Settings -> App Store -> Sign out
4. In app, purchase triggers sandbox login

### Sandbox Time Acceleration

| Real Duration | Sandbox Duration |
|---------------|-----------------|
| 3 minutes | 1 day |
| 1 hour | 1 month |
| 2 hours | 2 months |
| 6 hours | 6 months |
| 12 hours | 1 year |

### Test Scenarios

1. **New User Trial**
   - Create new sandbox account
   - Start subscription (should show 7-day trial)
   - Wait 3 minutes (1 day in sandbox)
   - Verify trial status

2. **Trial to Paid**
   - Wait for trial to expire
   - Verify automatic charge
   - Check subscription status updates

3. **Cancel Subscription**
   - Settings -> [Sandbox Account] -> Subscriptions
   - Cancel subscription
   - Verify app shows cancelled status
   - Access continues until period end

4. **Restore Purchases**
   - Install on new device/fresh install
   - Tap "Restore Purchases"
   - Verify subscription restores

5. **Payment Failure**
   - Trigger payment failure in sandbox settings
   - Verify grace period handling
   - Test payment retry flow

---

## Revenue Reporting

### App Store Connect Analytics

View in App Store Connect -> Sales and Trends:
- Active subscriptions
- Trials started
- Conversions
- Churn rate
- Revenue by country

### Key Metrics to Track

| Metric | Target |
|--------|--------|
| Trial Conversion | > 40% |
| Monthly Retention | > 85% |
| Annual Retention | > 70% |
| Churn Rate | < 10% |

---

## Support Flows

### Subscription Issues

1. **Can't Purchase**
   - Verify App Store signed in
   - Check payment method valid
   - Try different network
   - Contact Apple Support

2. **Restore Not Working**
   - Verify same Apple ID
   - Check subscription active in App Store settings
   - Force quit and retry
   - Contact support@noblaze.app

3. **Charged but No Access**
   - Check receipt validation
   - Force refresh subscription status
   - Contact support with Apple receipt

### Refund Process

Refunds handled by Apple:
1. User requests via App Store -> Purchase History
2. Apple reviews and processes
3. App receives webhook notification
4. Access revoked accordingly
