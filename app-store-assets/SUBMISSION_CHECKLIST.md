# NoBlaze - App Store Submission Checklist

## Overview

Complete this checklist before submitting NoBlaze to the App Store. Check off each item as completed.

---

## Phase 1: Assets Preparation

### App Icon & Branding
- [ ] **App icon created** (1024x1024 PNG)
  - No transparency
  - No rounded corners
  - Simple, recognizable design
  - File: `/app-store-assets/icons/app-icon/app-icon-1024.png`

- [ ] **Logo SVG files created**
  - White version for dark backgrounds
  - Dark version for light backgrounds
  - Files: `/app-store-assets/icons/logo/`

- [ ] **Open Graph image** (1200x630)
  - For social media sharing
  - File: `/app-store-assets/icons/social/og-image.png`

- [ ] **Twitter card image** (1200x600)
  - File: `/app-store-assets/icons/social/twitter-card.png`

- [ ] **Favicon set created**
  - 16x16, 32x32, 48x48, 96x96, 144x144, 192x192, 512x512
  - apple-touch-icon.png (180x180)
  - favicon.ico
  - Files: `/app-store-assets/icons/favicons/`

### Screenshots (10 Required)
- [ ] Home Screen (Dark) - 1290x2796
- [ ] Home Screen (Light) - 1290x2796
- [ ] SOS Flow: Mood Selection - 1290x2796
- [ ] SOS Flow: Recommendations - 1290x2796
- [ ] Session Player - 1290x2796
- [ ] Breathwork Animation - 1290x2796
- [ ] Explore/Library - 1290x2796
- [ ] Journey/Profile - 1290x2796
- [ ] Onboarding Welcome - 1290x2796
- [ ] Settings - 1290x2796

- [ ] **Device frames added** to all screenshots
- [ ] **German localization** screenshots created
- [ ] **English localization** screenshots created

Files: `/app-store-assets/screenshots/`

### Screen Recordings (6 Required)
- [ ] SOS Flow Complete (15-20s)
- [ ] Breathwork Animation (20-30s)
- [ ] App Overview Tour (30-45s)
- [ ] Onboarding Flow (15-20s)
- [ ] Theme Toggle (5-10s)
- [ ] Language Toggle (5-10s)

- [ ] **Device frames added** in post-production
- [ ] **Duration within limits** (15-30s for App Store)

Files: `/app-store-assets/videos/`

---

## Phase 2: Metadata Preparation

### App Store Listing
- [ ] **App name finalized**: "NoBlaze - Quit Weed, Find Clarity"
- [ ] **Subtitle finalized**: "Craving Relief & Breathwork Tools"
- [ ] **Description written** (4000 chars max)
  - German version
  - English version
  - See: `/app-store-assets/metadata/app-store-description.md`

- [ ] **Keywords optimized** (100 chars max)
  - German keywords
  - English keywords

- [ ] **Promotional text** (170 chars)
  - German version
  - English version

- [ ] **What's New text** for v1.0.0

### Legal Pages
- [ ] **Privacy Policy** live at https://noblaze.app/privacy
- [ ] **Terms of Service** live at https://noblaze.app/terms
- [ ] **Impressum** (for German legal compliance)
- [ ] **Support page** live at https://noblaze.app/support

### Review Notes
- [ ] **Demo account created**
  - Email: reviewer@noblaze.app
  - Password: ReviewerTest2024!
  - Account has sample data for demonstration

- [ ] **Review notes written** explaining:
  - Substance reference content (for 17+ rating)
  - Health claims disclaimer
  - Subscription details

---

## Phase 3: App Store Connect Configuration

### App Record
- [ ] **App created** in App Store Connect
- [ ] **Bundle ID** matches app.json: `com.studiosen.noblaze`
- [ ] **SKU** set: `noblaze-ios-001`

### Categories
- [ ] **Primary category**: Health & Fitness
- [ ] **Secondary category**: Lifestyle

### Age Rating
- [ ] **Age rating questionnaire** completed
- [ ] **Result**: 17+ (substance reference)

### Pricing
- [ ] **Base price**: Free
- [ ] **Availability**: Selected territories

### In-App Purchases
- [ ] **Subscription group created**: "NoBlaze Premium"
- [ ] **Monthly subscription configured**
  - Product ID: `noblaze.premium.monthly`
  - Price: EUR 3.99
  - 7-day free trial
  - 16-day grace period
  - German + English descriptions

- [ ] **Annual subscription configured**
  - Product ID: `noblaze.premium.yearly`
  - Price: EUR 39
  - 7-day free trial
  - 16-day grace period
  - German + English descriptions

See: `/app-store-assets/metadata/in-app-purchases.md`

### Privacy Nutrition Labels
- [ ] **Data collection declared**:
  - Email address (contact info)
  - Name (contact info)
  - Health data (mood tracking)
  - Product interaction (usage data)
  - User ID (identifiers)

- [ ] **Data NOT collected** confirmed:
  - Location
  - Financial info
  - Contacts
  - Browsing history

See: `/app-store-assets/metadata/privacy-nutrition-labels.md`

---

## Phase 4: Build & Testing

### Production Build
- [ ] **EAS configured**: `/eas.json`
- [ ] **Build command executed**:
  ```bash
  eas build --platform ios --profile production
  ```
- [ ] **Build completed** without errors
- [ ] **Build uploaded** to App Store Connect

### TestFlight Internal Testing
- [ ] **Build processed** in App Store Connect
- [ ] **Internal testers added** (up to 100)
- [ ] **Testing completed**:

#### Core Functionality Tests
- [ ] Authentication (sign up/in/out)
- [ ] Onboarding flow
- [ ] Home screen loads
- [ ] SOS flow end-to-end
- [ ] Session player works
- [ ] Breathwork animation runs
- [ ] Explore screen loads
- [ ] Journey stats display
- [ ] Settings work (theme, language)

#### Subscription Tests (Sandbox)
- [ ] Sandbox account created
- [ ] Trial starts correctly
- [ ] Purchase completes
- [ ] Restore purchases works
- [ ] Subscription status updates

#### Edge Cases
- [ ] No internet handling
- [ ] App backgrounding/foregrounding
- [ ] Large text accessibility
- [ ] Multiple device sizes tested

See: `/app-store-assets/TESTFLIGHT_GUIDE.md`

---

## Phase 5: Final Verification

### Content Review
- [ ] **All German text proofread**
- [ ] **All English text proofread**
- [ ] **No placeholder text** remaining
- [ ] **All YouTube links valid**
- [ ] **All session content loads**

### Technical Verification
- [ ] **No debug logs** in production build
- [ ] **No test data** in production
- [ ] **API keys secured** (not in client)
- [ ] **Error messages** user-friendly

### Performance
- [ ] **App loads** in < 3 seconds
- [ ] **Animations smooth** (60fps)
- [ ] **No memory leaks** detected
- [ ] **Battery usage** reasonable

---

## Phase 6: Submission

### Upload Screenshots & Videos
- [ ] iPhone 6.7" screenshots (10)
- [ ] iPhone 6.5" screenshots (10) - if different
- [ ] iPhone 5.5" screenshots (10) - if different
- [ ] App preview videos (optional)

### Complete Metadata
- [ ] Description pasted (DE + EN)
- [ ] Keywords added
- [ ] Promotional text added
- [ ] What's New text added
- [ ] Support URL verified
- [ ] Marketing URL verified
- [ ] Privacy Policy URL verified

### Review Information
- [ ] Contact info provided
- [ ] Demo account credentials added
- [ ] Review notes written

### Compliance Questions
- [ ] **Export compliance**: No (no custom encryption)
- [ ] **Content rights**: Yes (own all content)
- [ ] **Advertising identifier**: No

### Submit
- [ ] **Click "Add for Review"**
- [ ] **Click "Submit to App Review"**
- [ ] **Status**: Waiting for Review

---

## Phase 7: Post-Submission

### Monitoring
- [ ] Check App Store Connect daily for status updates
- [ ] Monitor email for Apple communications
- [ ] Prepare responses for potential questions

### If Rejected
- [ ] Read rejection reason carefully
- [ ] Address each issue mentioned
- [ ] Resubmit with resolution description

### If Approved
- [ ] Verify app appears in App Store
- [ ] Test download on real device
- [ ] Announce launch
- [ ] Monitor first reviews
- [ ] Track initial metrics

---

## Quick Reference

### Important URLs
- App Store Connect: https://appstoreconnect.apple.com
- EAS Dashboard: https://expo.dev
- Privacy Policy: https://noblaze.app/privacy
- Support: https://noblaze.app/support

### Key Files
- App config: `/app.json`
- EAS config: `/eas.json`
- Metadata: `/app-store-assets/metadata/`
- Screenshots: `/app-store-assets/screenshots/`
- Videos: `/app-store-assets/videos/`

### Support Contacts
- Apple Developer Support: https://developer.apple.com/contact/
- Expo/EAS Support: https://expo.dev/support

---

## Timeline Estimate

| Phase | Duration |
|-------|----------|
| Assets Preparation | 2-3 days |
| Metadata & Configuration | 1 day |
| Build & Internal Testing | 2-3 days |
| Bug Fixes | 1-2 days |
| Final Submission | 1 day |
| App Review | 1-3 days |
| **Total** | **8-13 days** |

---

## Notes

- Keep all original/source files for future updates
- Document any issues encountered for future reference
- Save rejection reasons and resolutions if applicable
- Update this checklist for v1.1 submission
