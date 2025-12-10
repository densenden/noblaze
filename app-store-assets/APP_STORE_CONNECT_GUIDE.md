# NoBlaze - App Store Connect Configuration Guide

## Prerequisites

Before starting, ensure you have:

- [ ] Apple Developer Program membership ($99/year)
- [ ] App Store Connect access
- [ ] Tax and banking information completed
- [ ] All assets ready (icons, screenshots, videos)
- [ ] Privacy policy URL live
- [ ] Support URL live

---

## Step 1: Create App Record

### 1.1 Access App Store Connect

1. Go to [App Store Connect](https://appstoreconnect.apple.com)
2. Sign in with your Apple Developer account
3. Click **My Apps**
4. Click the **+** button -> **New App**

### 1.2 App Information

| Field | Value |
|-------|-------|
| Platforms | iOS |
| Name | NoBlaze - Quit Weed, Find Clarity |
| Primary Language | German (or English) |
| Bundle ID | com.studiosen.noblaze |
| SKU | noblaze-ios-001 |
| User Access | Full Access |

**Note:** Bundle ID must match `app.json` -> `expo.ios.bundleIdentifier`

---

## Step 2: App Store Listing

### 2.1 App Information

Navigate to **App Store** -> **App Information**

| Field | German | English |
|-------|--------|---------|
| Name | NoBlaze - Quit Weed, Find Clarity | NoBlaze - Quit Weed, Find Clarity |
| Subtitle | Craving Relief & Breathwork Tools | Craving Relief & Breathwork Tools |
| Category | Health & Fitness | Health & Fitness |
| Secondary Category | Lifestyle | Lifestyle |
| Content Rights | I own or have rights to all content | - |

### 2.2 Privacy Policy

| Field | Value |
|-------|-------|
| Privacy Policy URL | https://noblaze.app/privacy |

### 2.3 Age Rating

Click **Edit** next to Age Rating and answer:

| Question | Answer |
|----------|--------|
| Cartoon or Fantasy Violence | None |
| Realistic Violence | None |
| Prolonged Graphic or Sadistic Violence | None |
| Profanity or Crude Humor | None |
| Mature/Suggestive Themes | None |
| Horror/Fear Themes | None |
| Medical/Treatment Information | None |
| Alcohol, Tobacco, or Drug Use or References | **Frequent/Intense** |
| Simulated Gambling | None |
| Sexual Content or Nudity | None |
| Unrestricted Web Access | None |
| Gambling and Contests | None |

**Result:** 17+ rating (due to drug/substance reference)

---

## Step 3: Pricing and Availability

Navigate to **Pricing and Availability**

### 3.1 Price

| Field | Value |
|-------|-------|
| Price | Free |
| In-App Purchases | Yes (subscriptions) |

### 3.2 Availability

**Recommended Initial Territories:**
- [ ] Germany
- [ ] Austria
- [ ] Switzerland
- [ ] United States
- [ ] United Kingdom
- [ ] Canada
- [ ] Australia

Or select **All territories available with iOS App Store**

### 3.3 Pre-Order

| Field | Value |
|-------|-------|
| Pre-Order | No (skip for MVP) |

---

## Step 4: In-App Purchases (Subscriptions)

Navigate to **In-App Purchases** -> **Subscriptions**

### 4.1 Create Subscription Group

1. Click **+** next to Subscription Groups
2. **Reference Name:** NoBlaze Premium
3. Click **Create**

### 4.2 Create Monthly Subscription

Click **+** in the subscription group -> **Create Subscription**

| Field | Value |
|-------|-------|
| Reference Name | NoBlaze Premium Monthly |
| Product ID | noblaze.premium.monthly |
| Subscription Duration | 1 Month |
| Price | EUR 3.99 (Tier 4) |
| Free Trial | 7 Days |
| Grace Period | 16 Days |

**Localization (German):**
| Field | Value |
|-------|-------|
| Display Name | NoBlaze Premium |
| Description | Voller Zugang zu allen Sessions, Breathwork-Animationen und Tracking-Features. Jederzeit kundbar. |

**Localization (English):**
| Field | Value |
|-------|-------|
| Display Name | NoBlaze Premium |
| Description | Full access to all sessions, breathwork animations, and tracking features. Cancel anytime. |

### 4.3 Create Annual Subscription

Click **+** in the subscription group -> **Create Subscription**

| Field | Value |
|-------|-------|
| Reference Name | NoBlaze Premium Annual |
| Product ID | noblaze.premium.yearly |
| Subscription Duration | 1 Year |
| Price | EUR 39 (Tier 39) |
| Free Trial | 7 Days |
| Grace Period | 16 Days |

**Localization (German):**
| Field | Value |
|-------|-------|
| Display Name | NoBlaze Premium Jahresabo |
| Description | Spare 18%! Voller Zugang fur ein Jahr. Alle Sessions, Breathwork und Tracking. Jederzeit kundbar. |

**Localization (English):**
| Field | Value |
|-------|-------|
| Display Name | NoBlaze Premium Annual |
| Description | Save 18%! Full access for one year. All sessions, breathwork, and tracking. Cancel anytime. |

### 4.4 Subscription Group Details

In the subscription group settings:

| Field | Value |
|-------|-------|
| App Store Promotion | Optional (can add later) |
| Offer Codes | Enable (for marketing) |

---

## Step 5: App Privacy (Nutrition Labels)

Navigate to **App Privacy**

### 5.1 Data Collection

**Does your app collect data?** Yes

### 5.2 Data Types Collected

| Data Type | Collected | Linked to Identity | Used for Tracking |
|-----------|-----------|-------------------|-------------------|
| **Contact Info** | | | |
| - Email Address | Yes | Yes | No |
| - Name | Yes | Yes | No |
| **Health & Fitness** | | | |
| - Health | Yes (mood data) | Yes | No |
| **Usage Data** | | | |
| - Product Interaction | Yes | Yes | No |
| **Identifiers** | | | |
| - User ID | Yes | Yes | No |

### 5.3 Data NOT Collected

- Location
- Financial Info
- Contacts
- Browsing History
- Search History
- Sensitive Info
- Photos or Videos
- Audio Data

### 5.4 Data Use Purposes

For each collected data type, select:
- **App Functionality** (primary)
- **Analytics** (for usage data)

Do NOT select:
- Third-Party Advertising
- Developer's Advertising
- Data Broker

---

## Step 6: App Store Version

Navigate to **App Store** -> **iOS App** -> **1.0 Prepare for Submission**

### 6.1 Screenshots

Upload screenshots in order of impact:

**iPhone 6.7" Display (Required)**
1. home-dark.png
2. sos-recommendations.png
3. breathwork.png
4. session-player.png
5. explore.png
6. sos-mood.png
7. journey.png
8. home-light.png
9. onboarding-welcome.png
10. settings.png

Repeat for iPhone 6.5" and 5.5" if different sizes created.

### 6.2 App Preview (Videos)

Upload in order:
1. App Overview Tour (30-45s)
2. SOS Flow Complete (15-20s)
3. Breathwork Animation (20-30s)

### 6.3 Promotional Text

```
Mit Cannabis aufhoren - echte Alternativen. Soforthilfe bei Craving mit Atemubungen, Yoga & Mindset-Tools. 7 Tage kostenlos.
```

### 6.4 Description

Paste full description from `metadata/app-store-description.md`

### 6.5 Keywords

```
weed,cannabis,aufhoren,kiffen,craving,atemubung,breathwork,nuchtern,recovery,meditation,wellness
```

### 6.6 Support URL

```
https://noblaze.app/support
```

### 6.7 Marketing URL

```
https://noblaze.app
```

### 6.8 Version Information

| Field | Value |
|-------|-------|
| Version | 1.0.0 |
| Copyright | 2024 Studio Sen |

### 6.9 App Review Information

**Contact Information:**
| Field | Value |
|-------|-------|
| First Name | [Your Name] |
| Last Name | [Your Last Name] |
| Phone Number | [Your Phone] |
| Email | support@noblaze.app |

**Demo Account:**
| Field | Value |
|-------|-------|
| Required | Yes |
| Username | reviewer@noblaze.app |
| Password | ReviewerTest2024! |

**Notes for Reviewer:**
```
NoBlaze is a wellness app designed to help users who want to reduce or quit cannabis consumption by providing alternative coping strategies during craving moments.

KEY POINTS:
1. SUBSTANCE REFERENCE: App references cannabis to help users QUIT, not consume.
2. AGE RATING: 17+ selected due to substance reference.
3. HEALTH CLAIMS: No medical claims. Positioned as wellness tool.
4. SUBSCRIPTION: 7-day free trial, then EUR 3.99/month or EUR 39/year.

Thank you for reviewing NoBlaze.
```

---

## Step 7: Build Upload

### 7.1 EAS Build Command

```bash
# Production build for iOS
eas build --platform ios --profile production

# Or for App Store submission specifically
eas build --platform ios --profile production --auto-submit
```

### 7.2 Xcode Archive (Alternative)

If using Xcode directly:
1. Product -> Archive
2. Window -> Organizer
3. Select archive -> Distribute App
4. App Store Connect -> Upload

### 7.3 Processing

After upload:
- Wait for processing (5-30 minutes)
- Check for any processing errors
- Build appears in "TestFlight" tab when ready

---

## Step 8: TestFlight Testing

### 8.1 Internal Testing

1. Go to **TestFlight** tab
2. Click build number
3. Add internal testers (up to 100)
4. Internal testing = no review required

### 8.2 Testing Checklist

- [ ] App launches without crash
- [ ] Onboarding flow completes
- [ ] SOS flow works end-to-end
- [ ] Session player loads videos
- [ ] Breathwork animation runs smoothly
- [ ] Explore screen loads sessions
- [ ] Journey shows stats correctly
- [ ] Settings toggles work (theme, language)
- [ ] Subscription sandbox purchase works
- [ ] Restore purchases works
- [ ] Sign out/sign in works

### 8.3 Sandbox Testing (Subscriptions)

1. Create sandbox tester account in App Store Connect
2. On test device: Settings -> App Store -> sign out
3. Launch app, attempt purchase
4. Sign in with sandbox account when prompted
5. Verify subscription activates
6. Test trial, renewal, cancellation

---

## Step 9: Submit for Review

### 9.1 Pre-Submission Checklist

- [ ] All metadata complete
- [ ] All screenshots uploaded
- [ ] App preview videos uploaded (optional)
- [ ] Privacy policy live and accessible
- [ ] Support URL live and accessible
- [ ] In-app purchases configured
- [ ] Privacy nutrition labels complete
- [ ] Build uploaded and processed
- [ ] TestFlight testing complete
- [ ] Demo account works

### 9.2 Submit

1. Go to **App Store** -> **iOS App** -> **1.0**
2. Click **Add for Review**
3. Answer compliance questions:
   - **Export Compliance:** No (unless using custom encryption)
   - **Content Rights:** Yes, I own or have rights
   - **Advertising Identifier:** No (unless using ads)
4. Click **Submit to App Review**

### 9.3 Review Timeline

| Status | Typical Duration |
|--------|-----------------|
| Waiting for Review | 0-24 hours |
| In Review | 1-24 hours |
| Pending Developer Release | Immediate (if set) |
| Ready for Sale | After approval |

**Total:** Usually 24-48 hours for new apps

---

## Step 10: Post-Approval

### 10.1 Release Options

- **Manual Release:** You control when it goes live
- **Automatic Release:** Goes live immediately after approval
- **Scheduled Release:** Goes live on specific date

### 10.2 First Week Actions

- [ ] Monitor crash reports (Xcode Organizer)
- [ ] Respond to user reviews
- [ ] Check analytics in App Store Connect
- [ ] Monitor subscription metrics
- [ ] Prepare 1.0.1 hotfix if needed

---

## Troubleshooting Common Rejections

### Metadata Rejections

| Issue | Solution |
|-------|----------|
| Screenshots show placeholder data | Use real/realistic data |
| Description mentions other platforms | Remove Android/web references |
| Keywords include competitor names | Remove competitor references |

### Binary Rejections

| Issue | Solution |
|-------|----------|
| Crash on launch | Test on physical device |
| Login not working | Verify demo account works |
| Subscription issues | Test with sandbox account |
| Missing privacy policy | Ensure URL is accessible |

### Guideline Rejections

| Issue | Solution |
|-------|----------|
| 4.3 Spam (similar to existing) | Highlight unique features |
| 4.2 Minimum Functionality | Ensure app provides value |
| 5.1 Privacy concerns | Complete privacy labels |
| 3.1.1 In-App Purchase | Verify restore purchases works |

---

## Quick Reference Links

- [App Store Connect](https://appstoreconnect.apple.com)
- [App Store Review Guidelines](https://developer.apple.com/app-store/review/guidelines/)
- [Human Interface Guidelines](https://developer.apple.com/design/human-interface-guidelines/)
- [App Store Screenshots Specs](https://developer.apple.com/help/app-store-connect/reference/screenshot-specifications)
- [EAS Build Documentation](https://docs.expo.dev/build/introduction/)
