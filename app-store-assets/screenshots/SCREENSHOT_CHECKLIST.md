# NoBlaze - Screenshot Capture Checklist

## Required Screenshots (10 Total)

All screenshots must be captured at **1290 x 2796** (iPhone 15 Pro Max native resolution).

### Capture Instructions

1. **Device:** iPhone 15 Pro Max (or iOS Simulator set to this device)
2. **Method:** iOS built-in screen recording or Xcode Simulator screenshot
3. **Format:** PNG with high quality
4. **Post-processing:** Add device frames using mockup tools

---

## Screenshot List

### 1. Home Screen (Dark Mode)
- [ ] **File:** `01-home-dark.png`
- **Screen:** Home Dashboard
- **Theme:** Dark mode enabled
- **Content to show:**
  - Personalized greeting ("Hi [Name]")
  - Daily intention text
  - Trial badge (if applicable)
  - Large SOS button
  - Quick access cards (3-min reset, 10-min focus, evening routine)
  - Daily summary card

**Capture steps:**
1. Launch app in dark mode
2. Navigate to Home screen
3. Ensure all elements are loaded
4. Take screenshot

---

### 2. Home Screen (Light Mode)
- [ ] **File:** `02-home-light.png`
- **Screen:** Home Dashboard
- **Theme:** Light mode enabled
- **Content to show:** Same as dark mode

**Capture steps:**
1. Switch to light mode in Settings
2. Navigate to Home screen
3. Take screenshot

---

### 3. SOS Flow - Mood Selection
- [ ] **File:** `03-sos-mood.png`
- **Screen:** SOS Flow Step 1
- **Content to show:**
  - Header: "What's going on right now?" / "Was geht gerade ab?"
  - 6 mood options: stressed, empty, sad, irritable, bored, anxious
  - Clear visual distinction between options
  - Progress indicator

**Capture steps:**
1. Tap SOS button on Home
2. Wait for mood selection screen to load
3. Take screenshot (before selecting any mood)

---

### 4. SOS Flow - Recommendations
- [ ] **File:** `04-sos-recommendations.png`
- **Screen:** SOS Flow Step 3 (after mood & time selection)
- **Content to show:**
  - 3 personalized session cards
  - Each card showing: title, duration, category, short description
  - "Start" or action button on each card

**Capture steps:**
1. Complete SOS flow: select mood (e.g., "stressed")
2. Select time availability (e.g., "10 min")
3. Wait for recommendations to load
4. Take screenshot

---

### 5. Session Player
- [ ] **File:** `05-session-player.png`
- **Screen:** Session Player
- **Content to show:**
  - Session title and duration badge
  - Category label (BREATH/YOGA/MIND/SLEEP/CREATE)
  - Video/audio player area
  - "Why this helps" section (expanded if possible)
  - Encouragement note

**Capture steps:**
1. Start any session from SOS recommendations or Explore
2. Wait for video to load
3. Optionally expand "Why this helps" section
4. Take screenshot

---

### 6. Breathwork Animation
- [ ] **File:** `06-breathwork.png`
- **Screen:** Breathwork Tool
- **Content to show:**
  - WebGL breathing visualization (during inhale or hold phase)
  - Timer display
  - Current phase text ("Inhale", "Hold", "Exhale")
  - Controls (play/pause)
  - Pattern selector visible or showing current pattern

**Capture steps:**
1. Navigate to Breathwork screen
2. Start a breathing session (Box Breathing recommended)
3. Wait for inhale phase (circle expanded, glowing)
4. Take screenshot at peak of inhale

---

### 7. Explore/Library
- [ ] **File:** `07-explore.png`
- **Screen:** Explore/Library
- **Content to show:**
  - Pill tab navigation (Quick, Focus & Energy, Relaxation, Mind, Creativity)
  - Session cards in grid or list view
  - Each card showing: thumbnail, title, duration, type badge, favorite star
  - Mix of different session types visible

**Capture steps:**
1. Navigate to Explore tab
2. Select "Quick (<5 min)" tab
3. Scroll to show 3-4 session cards
4. Take screenshot

---

### 8. Journey/Profile
- [ ] **File:** `08-journey.png`
- **Screen:** Journey/Profile
- **Content to show:**
  - Weekly overview with activity dots
  - Statistics: total sessions, most used category, streak
  - Weekly reflection prompt
  - Clean, data-focused layout

**Capture steps:**
1. Navigate to Journey tab
2. Ensure some session data exists (complete 1-2 sessions first)
3. Take screenshot showing stats

**Note:** If no data, use seed data or mock data for realistic display.

---

### 9. Onboarding - Welcome
- [ ] **File:** `09-onboarding-welcome.png`
- **Screen:** Onboarding Step 1
- **Content to show:**
  - NoBlaze logo/branding
  - Headline: "Welcome to NoBlaze" / "Willkommen bei NoBlaze"
  - Subtitle with value proposition
  - "Get Started" / "Los geht's" button
  - Visual backdrop (synthwave/geometric elements)

**Capture steps:**
1. Log out or use fresh install
2. Open app to see welcome screen
3. Take screenshot

---

### 10. Settings
- [ ] **File:** `10-settings.png`
- **Screen:** Settings
- **Content to show:**
  - Language toggle (DE/EN)
  - Theme toggle (Dark/Light/System)
  - Account section (email, subscription status)
  - Links: Privacy Policy, Terms, Support
  - Clean organization

**Capture steps:**
1. Navigate to Settings tab
2. Ensure all sections visible
3. Take screenshot

---

## Post-Processing Checklist

After capturing all screenshots:

- [ ] Add iPhone 15 Pro Max device frames
- [ ] Use consistent background (dark gradient recommended)
- [ ] Add marketing text/captions if desired
- [ ] Export at required sizes:
  - iPhone 6.7" (15 Pro Max): 1290 x 2796
  - iPhone 6.5" (11 Pro Max): 1242 x 2688
  - iPhone 5.5" (8 Plus): 1242 x 2208

## Recommended Tools

- **Device Frames:**
  - Rotato (https://rotato.app)
  - Mockup.io
  - Apple's official device images
  - Figma device mockup plugins

- **Background:**
  - Solid dark: #0A0A0A
  - Gradient: Linear from #0A0A0A to #1A1A2E
  - Use brand visuals from `/planning/visuals/`

- **Captions (optional):**
  - Font: Inter or SF Pro
  - Color: White (#FFFFFF) or Gold (#D4A853)
  - Keep text minimal and impactful

---

## Screenshot Order in App Store

Recommended order for maximum impact:

1. Home Screen (Dark) - Shows main value prop
2. SOS Recommendations - Shows personalization
3. Breathwork Animation - Unique feature
4. Session Player - Content quality
5. Explore Library - Content depth
6. SOS Mood Selection - User journey
7. Journey/Profile - Progress tracking
8. Home Screen (Light) - Theme options
9. Onboarding Welcome - First impression
10. Settings - Customization

---

## Localization

Create two sets of screenshots:
- `/screenshots/de/` - German UI
- `/screenshots/en/` - English UI

Both sets required for App Store localization.
