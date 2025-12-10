# NoBlaze - TestFlight Testing Guide

## Overview

This guide covers TestFlight setup, tester management, and testing procedures for NoBlaze before App Store submission.

---

## Build Upload Process

### Step 1: Create Production Build

```bash
# Navigate to project directory
cd /Users/densen/Dropbox/sen_dev/NoBlaze

# Build for iOS production
eas build --platform ios --profile production
```

### Step 2: Wait for Build

- Build typically takes 10-20 minutes
- Check status at: https://expo.dev/accounts/[your-account]/projects/noblaze/builds

### Step 3: Submit to App Store Connect

Option A - Automatic submission:
```bash
eas submit --platform ios --latest
```

Option B - Manual via EAS:
```bash
# After build completes, note the build URL
# Submit specific build
eas submit --platform ios --id [BUILD_ID]
```

Option C - Download and upload via Xcode:
1. Download the .ipa from EAS dashboard
2. Open Xcode -> Window -> Organizer
3. Click "Distribute App" (even without an archive)
4. Drag .ipa to upload

### Step 4: Processing

- Upload takes 5-15 minutes
- Processing takes 10-30 minutes
- Build appears in TestFlight tab when ready

---

## TestFlight Configuration

### Internal Testing (No Review Required)

1. Go to [App Store Connect](https://appstoreconnect.apple.com)
2. Select NoBlaze app
3. Click **TestFlight** tab
4. Under **Internal Testing**, click **+**
5. Create group: "Internal Team"
6. Add testers by Apple ID email (up to 100)

**Benefits:**
- No beta review required
- Instant access to new builds
- Full access to all features
- Best for team/developer testing

### External Testing (Requires Beta Review)

1. In TestFlight tab, click **External Testing** -> **+**
2. Create group: "Beta Testers"
3. Add testers by email (up to 10,000)
4. Submit build for beta review

**Note:** External testing requires:
- Beta review (usually 24 hours)
- Complete TestFlight information
- All required metadata

---

## Tester Management

### Adding Internal Testers

1. **Users and Access** -> **People** in App Store Connect
2. Add team member with appropriate role
3. They automatically get TestFlight access
4. Or add directly in TestFlight -> Internal Testing group

### Adding External Testers

1. TestFlight -> External Testing -> Select group
2. Click **+** next to Testers
3. Enter email addresses (one per line)
4. Or import CSV with email column

### Tester Roles

| Role | Access |
|------|--------|
| Admin | Full App Store Connect access |
| App Manager | App-specific access |
| Developer | Upload builds, view crashes |
| Marketing | View app info, respond to reviews |
| Sales | View financial reports |

---

## Testing Checklist

### Core Functionality

#### Authentication
- [ ] Fresh install shows onboarding
- [ ] Sign up creates account successfully
- [ ] Sign in works with correct credentials
- [ ] Sign in shows error with wrong password
- [ ] Forgot password sends reset email
- [ ] Sign out clears session

#### Onboarding
- [ ] Welcome screen displays correctly
- [ ] Situation selection (quit/reduce/curious) works
- [ ] Consumption times multi-select works
- [ ] Priorities multi-select works
- [ ] Progress indicator shows correct step
- [ ] Completing onboarding navigates to Home

#### Home Screen
- [ ] Personalized greeting shows user's name
- [ ] Daily intention text displays
- [ ] Trial badge shows if in trial
- [ ] SOS button is prominent and tappable
- [ ] Quick access cards show correct sessions
- [ ] Daily summary shows accurate data
- [ ] Pull-to-refresh updates data

#### SOS Flow
- [ ] SOS button opens flow
- [ ] All 6 mood options visible and tappable
- [ ] Time selection (3/10/20+ min) works
- [ ] Recommendations load based on selections
- [ ] 3 session cards display with correct info
- [ ] Tapping card navigates to session player

#### Session Player
- [ ] Session title and info display
- [ ] Video/audio loads and plays
- [ ] "Why this helps" section expandable
- [ ] Post-session modal appears on completion
- [ ] Mood slider (1-10) works
- [ ] Craving slider (1-10) works
- [ ] Saving records session correctly
- [ ] Success message displays

#### Breathwork
- [ ] Animation loads without errors
- [ ] WebGL visualization renders correctly
- [ ] Inhale/Hold/Exhale/Rest phases work
- [ ] Timer counts down accurately
- [ ] Pattern selection changes rhythm
- [ ] Controls (start/pause/stop) work
- [ ] Smooth animation (no jank)

#### Explore/Library
- [ ] Pill tabs show all categories
- [ ] Switching tabs filters sessions
- [ ] Session cards display correctly
- [ ] Thumbnail, title, duration visible
- [ ] Favorite star toggles on tap
- [ ] Tapping card opens session player

#### Journey/Profile
- [ ] Weekly dots show activity
- [ ] Statistics calculate correctly
- [ ] Reflection text input works
- [ ] Saving reflection persists data
- [ ] Stats update after completing sessions

#### Settings
- [ ] Language toggle (DE/EN) changes UI
- [ ] Theme toggle (Dark/Light/System) works
- [ ] User email displays correctly
- [ ] Subscription status shows accurately
- [ ] Sign out works
- [ ] Privacy/Terms links open correctly

### Subscription Testing

#### Sandbox Account Setup

1. **Create Sandbox Tester:**
   - App Store Connect -> Users and Access -> Sandbox
   - Click **+** -> Add new sandbox tester
   - Use unique email (can be fake)
   - Set password

2. **Use on Test Device:**
   - Settings -> App Store -> Sign Out
   - Launch NoBlaze app
   - Attempt purchase
   - Sign in with sandbox account when prompted

#### Subscription Tests

- [ ] Paywall shows after trial expiry
- [ ] Price displays correctly (EUR 3.99/month, EUR 39/year)
- [ ] Tapping subscribe opens Apple sheet
- [ ] Sandbox purchase completes
- [ ] App unlocks after purchase
- [ ] Subscription status updates in Settings
- [ ] Restore purchases works
- [ ] Cancel subscription (via Settings -> Subscriptions)

**Sandbox Time Acceleration:**
| Real Time | Sandbox Duration |
|-----------|-----------------|
| 1 hour | 1 month subscription |
| 2 hours | 2 months (renewal) |
| 3 min | 1 day (trial) |

### Edge Cases

- [ ] App handles no internet gracefully
- [ ] App handles slow network
- [ ] App recovers from backgrounding
- [ ] App handles interruption (call, notification)
- [ ] Deep links work correctly
- [ ] Large text accessibility mode

### Device Testing

Test on multiple devices/iOS versions:

- [ ] iPhone 15 Pro Max (latest)
- [ ] iPhone 13/14 (common devices)
- [ ] iPhone SE (smaller screen)
- [ ] iOS 17 (latest)
- [ ] iOS 16 (previous major)
- [ ] iOS 15 (if supporting)

---

## Bug Reporting

### For Internal Team

Use the built-in TestFlight feedback:
1. Screenshot in app -> Share -> TestFlight Feedback
2. Add description of bug
3. Automatic device info included

### Bug Report Template

```
**Device:** iPhone 14 Pro
**iOS Version:** 17.1
**App Version:** 1.0.0 (build 5)

**Steps to Reproduce:**
1. Open app
2. Tap SOS button
3. Select "stressed" mood
4. [Continue steps]

**Expected Behavior:**
[What should happen]

**Actual Behavior:**
[What actually happened]

**Screenshots/Video:**
[Attach if available]

**Reproducible:** Always / Sometimes / Once
```

---

## Crash Monitoring

### In Xcode

1. Window -> Organizer
2. Select NoBlaze app
3. Click "Crashes" tab
4. View crash logs by build/version

### In App Store Connect

1. My Apps -> NoBlaze
2. Analytics -> Metrics -> Crashes
3. Filter by build/version

### Common Crash Causes

| Crash Type | Likely Cause | Fix |
|------------|--------------|-----|
| EXC_BAD_ACCESS | Memory issue | Check for force unwrapping |
| SIGABRT | Assertion failure | Check for nil optionals |
| Out of Memory | Memory leak | Profile with Instruments |
| Watchdog Timeout | Main thread blocked | Move work to background |

---

## Pre-Submission Final Checklist

Before submitting to App Store Review:

### Functionality
- [ ] All core flows work without crashes
- [ ] Subscription purchase works (sandbox)
- [ ] Restore purchases works
- [ ] Sign up/in/out works
- [ ] All screens load correctly

### Data
- [ ] User data persists between sessions
- [ ] Session completion records correctly
- [ ] Mood/craving tracking saves
- [ ] Favorites sync correctly

### UI/UX
- [ ] No placeholder text visible
- [ ] No debug logs in production
- [ ] All images load
- [ ] Animations smooth (60fps)
- [ ] Dark/Light themes consistent

### Content
- [ ] All session videos play
- [ ] YouTube links valid
- [ ] Translations complete (DE/EN)
- [ ] No lorem ipsum text

### Legal
- [ ] Privacy policy URL works
- [ ] Terms of service URL works
- [ ] Demo account works for reviewer

---

## TestFlight Build Notes Template

When distributing new builds, include notes:

```
Build 1.0.0 (5)

NEW IN THIS BUILD:
- Fixed crash on SOS flow completion
- Improved breathwork animation performance
- Added missing German translations

KNOWN ISSUES:
- Video may take longer to load on slow connections

TESTING FOCUS:
- Please test the SOS flow end-to-end
- Verify subscription purchase in sandbox
- Check breathwork on older devices

FEEDBACK:
Use TestFlight feedback or email bugs@noblaze.app
```

---

## Timeline

| Phase | Duration | Activities |
|-------|----------|------------|
| Internal Testing | 3-5 days | Core team tests all features |
| Bug Fixes | 2-3 days | Address critical issues |
| External Beta | 5-7 days | Wider testing, feedback |
| Final Fixes | 1-2 days | Polish before submission |
| App Review | 1-3 days | Apple reviews app |

**Total:** ~2 weeks from first TestFlight build to App Store release
