# NoBlaze Launch Checklist

> Final verification checklist before App Store submission and public launch.

---

## Pre-Launch Verification Status

| Category | Status | Notes |
|----------|--------|-------|
| Performance | [ ] Pending | Verify load times and animations |
| Accessibility | [ ] Pending | VoiceOver and contrast verification |
| Error Handling | [ ] Pending | API error and offline behavior |
| Security | [ ] Pending | API keys and RLS policies |
| Analytics | [ ] Pending | Event tracking and crash reporting |
| Content | [ ] Pending | DE/EN proofreading |
| Launch Materials | [ ] Pending | Social media and announcements |

---

## 1. Performance Optimization Checklist

### 1.1 Load Time Verification

- [ ] **Initial app load < 3 seconds** on WiFi
  - Test on iPhone 15 Pro: _____ seconds
  - Test on iPhone 12: _____ seconds
  - Test on iPhone 8: _____ seconds

- [ ] **Time to interactive < 5 seconds**
  - Home screen fully interactive: _____ seconds
  - SOS flow responsive: _____ seconds

### 1.2 Image Optimization

- [ ] All images converted to WebP format
- [ ] Image dimensions appropriate for display size (no oversized assets)
- [ ] Lazy loading implemented for off-screen images
- [ ] Thumbnails use appropriate resolution (not full-size images)

**Asset Locations to Verify:**
```
/assets/images/ - App images
/assets/icons/ - Icon assets
/website/public/ - Website images
```

### 1.3 Animation Performance

- [ ] **60fps animations verified** using React Native Performance Monitor
- [ ] Breathwork WebGL animation smooth on target devices
- [ ] Scan line effects performant (no jank)
- [ ] Tab navigation transitions smooth
- [ ] Card press animations responsive

**Test on these devices:**
- [ ] iPhone 15 Pro Max (high-end)
- [ ] iPhone 12 (mid-range)
- [ ] iPhone 8 (minimum supported)
- [ ] iPhone SE (small screen)

### 1.4 Memory Usage

- [ ] No memory leaks during extended use (30+ minutes)
- [ ] Memory usage stable during breathwork sessions
- [ ] App properly releases resources when backgrounded

---

## 2. Accessibility Audit Checklist

### 2.1 Color Contrast Verification

**Design System Colors:**
| Element | Background | Foreground | Ratio | WCAG AA (4.5:1) |
|---------|------------|------------|-------|-----------------|
| Primary Text | #0A0A0A | #FFFFFF | 21:1 | [x] Pass |
| Secondary Text | #0A0A0A | #888888 | 7.5:1 | [x] Pass |
| Gold on Black | #0A0A0A | #D4A853 | 8.4:1 | [x] Pass |
| Text on Gold | #D4A853 | #000000 | 8.4:1 | [x] Pass |
| Surface Text | #1A1A1A | #FFFFFF | 16.1:1 | [x] Pass |

- [ ] All text meets WCAG AA contrast ratio (4.5:1 minimum)
- [ ] Interactive elements distinguishable without color alone
- [ ] Focus indicators visible in both themes

### 2.2 Touch Target Sizes

**Minimum: 44x44pt (iOS) / 48x48dp (Android)**

- [ ] SOS Button: 72pt height (meets requirement)
- [ ] Navigation tabs: Verify 44pt minimum
- [ ] Session cards: Verify tappable area
- [ ] Mood selection buttons: Verify 44x44pt
- [ ] Slider thumb: 20pt (with expanded touch area)
- [ ] Settings toggles: Verify 44pt minimum
- [ ] Close/back buttons: Verify 44pt minimum

### 2.3 VoiceOver / TalkBack Compatibility

- [ ] **All interactive elements have accessibility labels**
  - [ ] SOSButton: `accessibilityLabel={label}`
  - [ ] Button component: `accessibilityRole="button"`
  - [ ] Session cards: Labels include title and duration
  - [ ] Mood buttons: Labels describe mood option
  - [ ] Sliders: Labels describe purpose and current value

- [ ] **Logical navigation order** with VoiceOver
  - [ ] Home screen: Greeting -> SOS -> Quick Access -> Summary
  - [ ] SOS flow: Step indicator -> Content -> Actions
  - [ ] Settings: Sections read in logical order

- [ ] **Screen reader announcements**
  - [ ] Loading states announced
  - [ ] Error states announced
  - [ ] Success states announced
  - [ ] Navigation changes announced

### 2.4 Accessibility Labels Required

**Components to verify:**
```tsx
// SOSButton - DONE
accessibilityRole="button"
accessibilityLabel={label}
accessibilityHint="Tap to get help with your craving"

// Button - DONE
accessibilityRole="button"
accessibilityState={{ disabled: disabled || loading }}

// Add labels to:
- QuickAccessCard
- SessionCard
- MoodSelectionButton
- TimeSelectionButton
- Slider (mood/craving)
- PillTabs
```

### 2.5 Reduced Motion Support

- [ ] Respect `prefers-reduced-motion` system setting
- [ ] Scan line animations can be disabled
- [ ] Breathwork animation has simplified mode
- [ ] Transition animations respect setting

---

## 3. Error Handling Review Checklist

### 3.1 API Error Messages

**User-Friendly Error Messages:**

| Error Type | Technical | User-Facing (DE) | User-Facing (EN) |
|------------|-----------|------------------|------------------|
| Network | `NETWORK_ERROR` | "Keine Internetverbindung. Bitte versuche es erneut." | "No internet connection. Please try again." |
| Server | `500 Internal Error` | "Etwas ist schiefgelaufen. Wir arbeiten daran." | "Something went wrong. We're working on it." |
| Auth | `401 Unauthorized` | "Bitte melde dich erneut an." | "Please sign in again." |
| Not Found | `404 Not Found` | "Inhalt nicht gefunden." | "Content not found." |
| Rate Limit | `429 Too Many Requests` | "Zu viele Anfragen. Bitte warte einen Moment." | "Too many requests. Please wait a moment." |

- [ ] All API calls wrapped in try-catch
- [ ] Error messages localized (DE/EN)
- [ ] No technical details exposed to users
- [ ] Error states have retry options

### 3.2 Offline Behavior

- [ ] **Graceful degradation when offline:**
  - [ ] Home screen shows cached data if available
  - [ ] SOS flow shows offline message
  - [ ] Sessions show "Requires internet" message
  - [ ] Settings remain accessible
  - [ ] No app crashes when offline

- [ ] **Network status detection:**
  - [ ] App detects when connection lost
  - [ ] User notified of offline state
  - [ ] Auto-retry when connection restored

### 3.3 Error Boundaries

- [ ] Root error boundary in `_layout.tsx`
- [ ] Error boundaries around:
  - [ ] Breathwork WebGL component
  - [ ] Session player/video
  - [ ] Charts and analytics
  - [ ] Third-party integrations

- [ ] Error boundary shows:
  - [ ] User-friendly message
  - [ ] Retry button
  - [ ] Option to go back

### 3.4 Session Recovery

- [ ] App state persists when backgrounded
- [ ] Breathwork session can resume after backgrounding
- [ ] Onboarding progress saved between sessions
- [ ] Auth tokens refresh automatically
- [ ] No data loss on unexpected termination

---

## 4. Security Checklist

### 4.1 API Key Protection

- [ ] **No API keys in client code:**
  - [ ] `STRIPE_SECRET_KEY` - Server only
  - [ ] `RESEND_API_KEY` - Server only
  - [ ] `CLERK_SECRET_KEY` - Server only
  - [ ] `DATABASE_URL` - Server only

- [ ] **Only public keys in client:**
  - [ ] `EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY` - OK for client
  - [ ] `EXPO_PUBLIC_STRIPE_PUBLISHABLE_KEY` - OK for client
  - [ ] `SUPABASE_ANON_KEY` - OK for client (with RLS)

- [ ] **Verify with grep:**
  ```bash
  # Should return no results for secret keys in client code
  grep -r "sk_live\|sk_test" --include="*.tsx" --include="*.ts" app/ components/
  grep -r "re_" --include="*.tsx" --include="*.ts" app/ components/
  ```

### 4.2 Row Level Security (RLS)

- [ ] **Supabase RLS policies verified:**
  - [ ] `users` table: Users can only read/update own record
  - [ ] `user_preferences` table: Users can only access own data
  - [ ] `user_sessions` table: Users can only access own sessions
  - [ ] `user_favorites` table: Users can only access own favorites
  - [ ] `sessions` table: Read-only for all authenticated users
  - [ ] `session_translations` table: Read-only for all

- [ ] **RLS enabled on all tables** containing user data
- [ ] **Tested with different user accounts** to verify isolation

### 4.3 Authentication Security

- [ ] Auth tokens stored securely (Expo SecureStore)
- [ ] Token expiry handled gracefully (auto-refresh)
- [ ] Expired tokens redirect to sign-in
- [ ] Session invalidation on sign-out
- [ ] No sensitive data in local storage

### 4.4 Stripe Webhook Security

- [ ] **Webhook signature validation implemented:**
  ```typescript
  // Verify this code exists in /app/api/stripe/webhook/route.ts
  stripe.webhooks.constructEvent(body, signature, STRIPE_WEBHOOK_SECRET)
  ```

- [ ] Webhook endpoint uses HTTPS
- [ ] Webhook secret stored in environment variable
- [ ] Invalid signatures rejected with 400 status
- [ ] Webhook events logged for audit

### 4.5 Input Validation

- [ ] All user inputs sanitized
- [ ] Email format validated
- [ ] Password requirements enforced (min 8 chars)
- [ ] No SQL injection vulnerabilities (Prisma ORM)
- [ ] XSS prevention in user-generated content

---

## 5. Analytics Setup Checklist

### 5.1 Event Tracking

**Core Events to Track:**

| Event | Properties | Verified |
|-------|------------|----------|
| `app_open` | `timestamp`, `version` | [ ] |
| `signup_started` | `method` | [ ] |
| `signup_completed` | `user_id` | [ ] |
| `onboarding_step` | `step_number`, `selection` | [ ] |
| `onboarding_completed` | `time_to_complete` | [ ] |
| `sos_triggered` | `mood`, `time_available` | [ ] |
| `session_started` | `session_id`, `category` | [ ] |
| `session_completed` | `session_id`, `duration`, `mood_after` | [ ] |
| `breathwork_started` | `pattern`, `duration` | [ ] |
| `breathwork_completed` | `pattern`, `duration` | [ ] |
| `subscription_viewed` | `source` | [ ] |
| `subscription_started` | `plan`, `trial` | [ ] |
| `subscription_completed` | `plan`, `revenue` | [ ] |

### 5.2 Funnel Tracking

- [ ] **User Acquisition Funnel:**
  1. App Open -> Sign Up Start
  2. Sign Up Start -> Sign Up Complete
  3. Sign Up Complete -> Onboarding Complete
  4. Onboarding Complete -> First SOS Use
  5. First SOS Use -> First Session Complete

- [ ] **Conversion Funnel:**
  1. Trial Start -> Day 3 Active
  2. Day 3 Active -> Day 7 Active
  3. Day 7 Active -> Subscription Started
  4. Subscription Started -> Subscription Paid

### 5.3 Crash Reporting

- [ ] **Sentry integration configured:**
  ```typescript
  // Verify in app/_layout.tsx or entry point
  import * as Sentry from '@sentry/react-native';

  Sentry.init({
    dsn: process.env.EXPO_PUBLIC_SENTRY_DSN,
    environment: __DEV__ ? 'development' : 'production',
  });
  ```

- [ ] Source maps uploaded for symbolication
- [ ] Release version tagged correctly
- [ ] Error alerts configured
- [ ] Performance monitoring enabled

### 5.4 Analytics Dashboard

- [ ] Real-time user count visible
- [ ] Daily/weekly/monthly active users
- [ ] Session completion rates
- [ ] SOS usage patterns
- [ ] Subscription conversion metrics

---

## 6. Content Review Checklist

### 6.1 German Content Proofreading

- [ ] **App Copy:**
  - [ ] Onboarding screens
  - [ ] Home screen
  - [ ] SOS flow
  - [ ] Session descriptions
  - [ ] Settings screen
  - [ ] Error messages
  - [ ] Success messages

- [ ] **Legal Documents:**
  - [ ] Datenschutzerklaerung (Privacy Policy)
  - [ ] Nutzungsbedingungen (Terms of Service)
  - [ ] Impressum

- [ ] **Email Templates:**
  - [ ] Welcome email
  - [ ] Trial ending email
  - [ ] Subscription confirmation
  - [ ] Password reset

### 6.2 English Content Proofreading

- [ ] **App Copy:**
  - [ ] Onboarding screens
  - [ ] Home screen
  - [ ] SOS flow
  - [ ] Session descriptions
  - [ ] Settings screen
  - [ ] Error messages
  - [ ] Success messages

- [ ] **Legal Documents:**
  - [ ] Privacy Policy
  - [ ] Terms of Service

- [ ] **Email Templates:**
  - [ ] Welcome email
  - [ ] Trial ending email
  - [ ] Subscription confirmation
  - [ ] Password reset

### 6.3 Session Content Verification

- [ ] All session translations present (DE/EN)
- [ ] Session thumbnails load correctly
- [ ] Session durations accurate
- [ ] Category assignments correct
- [ ] Tags properly assigned

### 6.4 YouTube Links Validation

**Test each embedded video:**

| Session | YouTube ID | Status |
|---------|------------|--------|
| Box Breathing | _________ | [ ] Valid |
| Morning Yoga | _________ | [ ] Valid |
| Evening Routine | _________ | [ ] Valid |
| Urge Surfing | _________ | [ ] Valid |
| Focus Flow | _________ | [ ] Valid |

- [ ] All YouTube links accessible
- [ ] No geo-restricted content
- [ ] Videos not deleted/private
- [ ] Appropriate content (no ads mid-roll)

---

## 7. Launch Day Preparation

### 7.1 Social Media Announcements

**Twitter/X:**
```
NoBlaze is here.

The app for people who want to quit cannabis and find clarity.

- SOS button for cravings
- Breathwork & yoga sessions
- Mood tracking
- 7 days free

Available now on the App Store.

#NoBlaze #QuitCannabis #MentalHealth

[App Store Link]
```

**Instagram:**
```
Introducing NoBlaze

Clear mind. Free life.

When the craving hits, you need a better option. NoBlaze gives you exactly that - in 10 seconds.

- SOS button for acute cravings
- Breathwork with visual animation
- Yoga & movement sessions
- Gentle mood tracking

7 days free. Link in bio.

#NoBlaze #ClearMind #FreeLiving #QuitWeed #MentalWellness
```

**LinkedIn:**
```
Excited to announce the launch of NoBlaze!

After months of development, we're releasing an app designed to help people transition away from cannabis use with practical, immediate alternatives.

Key features:
- SOS intervention system
- Guided breathwork with WebGL visualization
- Curated yoga and mindset sessions
- Bilingual (DE/EN) support
- Privacy-first design

Available now with a 7-day free trial.

#HealthTech #MentalHealth #StartupLaunch
```

### 7.2 Product Hunt Post (Optional)

**Title:** NoBlaze - Quit cannabis with real alternatives

**Tagline:** Clear mind. Free life. Get craving relief in 10 seconds.

**Description:**
NoBlaze is a mobile app for people who want to quit or reduce cannabis use. When a craving hits, the app provides immediate alternatives - breathwork, movement, mindset tools - customized to your mood and available time.

**Key Features:**
- SOS button for acute cravings
- Personalized session recommendations
- WebGL breathwork visualization
- Mood and craving tracking
- Bilingual (German & English)

### 7.3 Early User Email

**Subject (DE):** NoBlaze ist da - Dein Zugang wartet

**Subject (EN):** NoBlaze is here - Your access awaits

**Body:**
```
Hi {firstName},

Thank you for signing up early for NoBlaze!

The app is now live on the App Store. As an early supporter, you have:
- Full access to all features
- 7-day free trial
- Priority support

Download now: [App Store Link]

Your journey to clarity starts today.

Best,
The NoBlaze Team
```

### 7.4 Monitoring Dashboards

- [ ] **Vercel/Hosting Dashboard:**
  - Deployment status
  - Error rates
  - Response times

- [ ] **Sentry Dashboard:**
  - Error tracking
  - Performance monitoring
  - Release health

- [ ] **Stripe Dashboard:**
  - Subscription signups
  - Revenue metrics
  - Failed payments

- [ ] **Supabase Dashboard:**
  - Database connections
  - API requests
  - Storage usage

- [ ] **App Store Connect:**
  - Download metrics
  - Crash reports
  - User reviews

---

## Launch Day Runbook

### T-24 Hours (Day Before)

- [ ] Final production build verified
- [ ] All TestFlight issues resolved
- [ ] Team notified of launch time
- [ ] Support email monitored
- [ ] Monitoring dashboards bookmarked

### T-0 (Launch Time)

- [ ] App Store listing goes live
- [ ] Social media posts published
- [ ] Early user email sent
- [ ] Product Hunt launched (if applicable)
- [ ] Team on standby for issues

### T+1 Hour

- [ ] Verify app downloadable
- [ ] Check for initial errors in Sentry
- [ ] Monitor social media mentions
- [ ] Respond to any support requests

### T+24 Hours

- [ ] Review download metrics
- [ ] Check crash reports
- [ ] Respond to App Store reviews
- [ ] Team debrief meeting

---

## Sign-Off

| Role | Name | Date | Signature |
|------|------|------|-----------|
| Developer | | | |
| Designer | | | |
| QA | | | |
| Product | | | |

---

**Document Version:** 1.0
**Last Updated:** 2024-12-10
**Next Review:** Before App Store submission
