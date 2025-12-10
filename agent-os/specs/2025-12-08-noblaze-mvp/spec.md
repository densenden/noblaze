# Specification: NoBlaze MVP

## Goal
Build a cannabis cessation mobile app that provides real-time alternatives during craving moments, with a 7-day free trial subscription model, bilingual (DE/EN) support, and WebGL breathwork visualization.

## User Stories
- As a person trying to quit cannabis, I want immediate access to calming alternatives when I feel a craving so that I can redirect my urge productively.
- As a user in my trial period, I want full access to all features so that I can evaluate if the app helps me before committing financially.

## Specific Requirements

**4-Screen Onboarding Flow**
- Welcome screen with headline, subtitle, tagline, and "Get Started" button
- Situation screen with 3 radio options: quit, reduce, curious (single selection)
- Consumption times screen with 5 toggle chips: morning, afternoon, evening, night, weekend (multi-select)
- Priorities screen with 4 toggle chips: focus, relaxation, sleep, stress stability (multi-select)
- Use existing `OnboardingContext` from `/contexts/onboarding-context.tsx` for state management
- Navigate sequentially with progress indicator (Step X of 4)
- Save preferences to `user_preferences` table on completion via Supabase

**Home Screen Dashboard**
- Header section with personalized greeting using user's first name from Clerk
- Daily intention text ("Today: Stay clear, don't smoke")
- Trial days remaining badge (pill-shaped, gold accent) if user is in trial period
- Large SOS button using existing `SOSButton` component from `/components/ui/sos-button.tsx`
- Horizontal scroll of 3 `QuickAccessCard` components: 3-min reset, 10-min focus, evening routine
- Daily summary card showing sessions count and latest mood score
- Pull-to-refresh functionality using existing `useHomeData` hook

**SOS Craving Flow**
- Step 1: Mood selection grid with 6 options (stressed, empty, sad, irritable, bored, anxious)
- Step 2: Time availability selection with 3 options (3 min, 10 min, 20+ min)
- Step 3: Display 3 personalized session recommendation cards based on mood-tag correlation
- Use existing `SosContext` from `/contexts/sos-context.tsx` for flow state
- Use existing `useSosRecommendations` hook for fetching and scoring sessions
- Each recommendation card shows: title, duration, category icon, short description
- Tapping a card navigates to Session Player screen

**Session Player Screen**
- Header with session title, duration badge, and category label (BREATH/YOGA/MIND/SLEEP/CREATE)
- YouTube video embed using `expo-av` or WebView for video playback
- "Why this helps" expandable section with bullet points from `session_translations.why_it_helps`
- "Note for this moment" encouragement text below video
- Post-session micro-check modal with two sliders: mood (1-10), craving (1-10)
- Save completed session to `user_sessions` table with mood/craving values
- Success message: "Nice. You chose yourself, not the joint."

**Explore/Library Screen**
- 5 horizontal pill-style tabs using existing `PillTabs` component from `/components/ui/pill-tabs.tsx`
- Tab categories: Quick (<5 min), Focus & Energy, Relaxation & Sleep, Mind & Learning, Creativity
- Session cards in vertical scroll list showing: thumbnail, title, duration, media type badge, favorite star
- Filter sessions by `session_types.key` and `sessions.duration_minutes`
- Tap star to toggle favorite (saves to `user_favorites` table)
- Tap card to navigate to Session Player

**Journey/Profile Screen**
- Weekly overview section with 7-day activity dots (filled = session completed that day)
- Statistics card: total sessions this week, most used category, current streak
- Weekly reflection text input with placeholder question: "What helped you most this week?"
- Save reflections to `user_reflections` table
- Query `user_sessions` grouped by date for weekly stats

**Settings Screen**
- Language toggle section with DE/EN options using `LanguageContext`
- Theme toggle section with Dark/Light/System options using existing `ThemeContext`
- Account section showing email from Clerk, sign out button
- Subscription section showing trial status, days remaining, or active subscription
- Links section: Privacy Policy, Terms of Service, Professional Help resources

**Breathwork WebGL Animation Tool**
- Circular expanding/contracting visualization using Three.js or React Three Fiber
- Four animation states: Inhale (expand, brighten), Hold (gentle pulse), Exhale (contract, dim), Rest (minimal motion)
- Configurable breathing patterns: Box (4-4-4-4), 4-7-8, Coherent (5 breaths/min)
- Smooth organic animation with particle effects or flowing gradients
- Dark background with luminous center glow
- Timer display showing remaining time and current phase text
- Start/Pause/Stop controls below animation

**Subscription System with Stripe**
- 7-day free trial starts on account creation (store `trial_start_date` in `users` table)
- Full feature access during trial period
- After trial expiration, show paywall blocking all features
- Two pricing options: Monthly (EUR 3.99), Annual (EUR 39)
- Stripe Checkout integration for payment processing
- Webhook handler to update `subscription_status` and `subscription_end_date` in users table
- Subscription statuses: TRIAL, ACTIVE, CANCELLED, EXPIRED

**Authentication with Clerk**
- Email-based authentication using `@clerk/clerk-expo` package
- Sign up flow: email, password (min 8 chars), name
- Sign in flow: email, password
- Forgot password flow with email reset link
- Sync Clerk user ID to `users.clerk_id` column
- Use existing `/lib/auth.ts` for auth utilities

## Visual Design
**`planning/visuals/videoframe_4766.png`**
- Dark theme UI with pure black (#0A0A0A) background
- Horizontal pill-style navigation tabs (HOME | CALENDAR | CLIENTS | STATS pattern)
- Gold/amber (#D4A853) accent on active tab state
- White asterisk/star logo mark in header
- Hamburger menu icon on right side of header
- Cards with subtle dark surface (#1A1A1A) backgrounds

**`planning/visuals/videoframe_10148.png`**
- Profile layout pattern with avatar, name, tab bar below
- Gold accent card for highlighted financial data
- OVERVIEW | INFORMATION | REPORTS pill tab pattern (apply to Journey screen)
- Large numeric display for key metrics
- Subtle gold underline/border on data sections

**`planning/visuals/original-a236d3c88731da295d052188b00a8308.webp`**
- Three-screen comparison showing navigation patterns
- Gold card components for calendar events (apply to session cards)
- Week day selector with gold highlight on selected day
- User list with avatar, name, status indicator, and "Active" badge
- Search input with icon and placeholder text

**`planning/visuals/original-54f22d560269f66d730b0849bb014b28.webp`**
- Profile variations with OVERVIEW | INFORMATION tabs
- Activity list with icon + transaction type + timestamp + amount pattern
- Form input styling with label above, dark input field
- Phone number input with country code selector

**`planning/visuals/videoframe_4958.png` and `videoframe_3120.png`**
- Zand brand moodboard showing warm terracotta/orange secondary color (#C97B4A)
- Black and cream/white contrast for card variations
- Premium minimalist aesthetic with generous whitespace
- Physical product mockups showing premium brand positioning

## Existing Code to Leverage

**UI Components (`/components/ui/`)**
- `button.tsx`: Primary/secondary/outline/ghost variants with loading state, uses `COLORS.accent.primary` for gold styling
- `card.tsx`: Surface card with padding and border options, supports dark/light themes via `useTheme`
- `pill-tabs.tsx`: Horizontal scrollable tab component with gold active state, already styled per design system
- `slider.tsx`: Range slider for mood/craving input (1-10 scale), track uses accent colors
- `sos-button.tsx`: Large gold CTA button for craving moments, full-width styling
- `quick-access-card.tsx`: Compact session preview card for home screen with category icon and duration
- `typography.tsx`: Text component with variant/weight/color props (display, h1, h2, h3, body, caption, small)

**Contexts (`/contexts/`)**
- `theme-context.tsx`: Dark/light/system theme with AsyncStorage persistence, provides `colors` object with resolved theme values
- `language-context.tsx`: DE/EN i18n with react-i18next integration, persists preference to AsyncStorage
- `onboarding-context.tsx`: Multi-step onboarding state (situation, times, goals), handles Supabase persistence
- `sos-context.tsx`: SOS flow state management with `MOOD_TAG_MAP` for recommendation scoring

**Hooks (`/hooks/`)**
- `use-home-data.ts`: Fetches trial status, today's session stats, subscription info via TanStack Query
- `use-sos-recommendations.ts`: Fetches SOS sessions, applies `scoreSessionByMood()` algorithm, filters by time range, returns top 3
- `use-language.ts`: Returns current language code and setter function
- `use-session.ts`: Session player state, YouTube URL handling, completion tracking with mood/craving

**Database Schema (`/prisma/schema.prisma`)**
- `users`: Stores clerk_id, trial_start_date, subscription_status, language_preference, theme_preference
- `user_preferences`: Stores situation (QUIT/REDUCE/CURIOUS), consumption_times array, priority_goals array
- `sessions`: Content with type_id, duration_minutes, media_type (VIDEO/AUDIO/TEXT), is_sos flag, tags array
- `session_translations`: Bilingual title, short_description, long_description, why_it_helps per language_id
- `user_sessions`: Tracks completed sessions with mood_before, mood_after, craving_before, craving_after, completed_at

## Out of Scope
- Push notifications and daily reminders
- Offline session downloads and caching
- Multi-week structured programs (4-8 week journeys)
- Community features, forums, or social sharing
- Original video content production (use curated YouTube)
- Advanced analytics beyond weekly stats
- In-app chat or coaching features
- Apple Watch or wearable integration
- Multiple user profiles per account
- Referral or affiliate system

---

## App Store Submission Guide

### Prerequisites Before Submission

**Apple Developer Account**
- Enroll in Apple Developer Program ($99/year)
- Complete tax and banking information in App Store Connect
- Set up App Store Connect team roles if collaborating

**App Preparation Checklist**
- [ ] App icon: 1024x1024px PNG (no transparency, no rounded corners - Apple adds them)
- [ ] Bundle identifier: `com.studiosen.noblaze`
- [ ] Version number: 1.0.0
- [ ] Build number: 1
- [ ] Privacy policy URL (required for subscription apps)
- [ ] Terms of service URL
- [ ] Support URL

### App Store Connect Setup

**App Information**
- Primary language: German (or English)
- Secondary language: English (or German)
- Category: Health & Fitness
- Secondary category: Lifestyle
- Age rating: 17+ (due to substance reference content)
- Content Rights: Confirm you have rights to all content

**Pricing & Availability**
- Price: Free (with in-app purchases)
- Availability: All territories or select (Germany, Austria, Switzerland initially)
- Pre-order: Optional (recommend skip for MVP)

**In-App Purchases Setup (Required for Subscription)**
- Create subscription group: "NoBlaze Premium"
- Product ID: `noblaze.premium.monthly` - €3.99/month
- Product ID: `noblaze.premium.yearly` - €39/year
- Free trial: 7 days (configured per subscription)
- Grace period: Enable 16-day billing grace period
- Subscription description (localized DE/EN)

### Required App Store Assets

**Screenshots (Required)**

| Device | Size | Required Count |
|--------|------|----------------|
| iPhone 6.7" (15 Pro Max) | 1290 x 2796 | 3-10 screenshots |
| iPhone 6.5" (11 Pro Max) | 1242 x 2688 | 3-10 screenshots |
| iPhone 5.5" (8 Plus) | 1242 x 2208 | 3-10 screenshots |
| iPad Pro 12.9" | 2048 x 2732 | Optional |

**App Preview Videos (Optional but Recommended)**
- 15-30 seconds each
- Same sizes as screenshots
- No device frames in video
- Portrait orientation for iPhone

### App Store Description

**Name:** NoBlaze – Quit Weed, Find Clarity

**Subtitle:** Craving Relief & Breathwork Tools

**Promotional Text (170 chars, can be updated without review):**
```
Quit cannabis with real alternatives. Get instant craving relief with breathwork, yoga, and mindset tools. 7-day free trial.
```

**Description (4000 chars max):**
```
NoBlaze – die App für Menschen, die mit Cannabis aufhören wollen.

WARUM NOBLAZE?
Du weißt, dass du aufhören willst. Aber in dem Moment, wenn das Craving kommt, ist alles andere egal. NoBlaze gibt dir genau dann eine bessere Alternative – in 10 Sekunden.

🆘 SOS-BUTTON
Wenn dich das Verlangen überkommt, drück den SOS-Button. Wir fragen dich nach deiner Stimmung und verfügbaren Zeit und zeigen dir passende Alternativen: Atemübungen, kurze Bewegungsroutinen oder Mindset-Tools.

🧘 GEFÜHRTE SESSIONS
• Schnelle Resets (3-5 Min)
• Fokus & Energie (10-15 Min)
• Entspannung & Schlaf (10-20 Min)
• Breathwork mit visueller Animation
• Mindset & Psychologie

📊 DEINE JOURNEY
Verfolge deinen Fortschritt mit sanftem Tracking: Stimmung, Craving-Level, absolvierte Sessions. Keine Schuldgefühle, nur Daten.

🌍 ZWEISPRACHIG
Vollständig auf Deutsch und Englisch verfügbar.

💳 7 TAGE KOSTENLOS
Teste alle Features 7 Tage lang kostenlos. Danach: €3,99/Monat oder €39/Jahr.

---

ENGLISH:

NoBlaze – the app for people who want to quit cannabis.

WHY NOBLAZE?
You know you want to quit. But when the craving hits, nothing else matters. NoBlaze gives you a better alternative in that exact moment – in 10 seconds.

🆘 SOS BUTTON
When the urge strikes, press the SOS button. We'll ask about your mood and available time, then show you matching alternatives: breathing exercises, short movement routines, or mindset tools.

🧘 GUIDED SESSIONS
• Quick resets (3-5 min)
• Focus & energy (10-15 min)
• Relaxation & sleep (10-20 min)
• Breathwork with visual animation
• Mindset & psychology

📊 YOUR JOURNEY
Track your progress with gentle tracking: mood, craving level, completed sessions. No guilt, just data.

💳 7 DAYS FREE
Test all features free for 7 days. After: €3.99/month or €39/year.

—
Privacy Policy: [URL]
Terms of Service: [URL]
```

**Keywords (100 chars max):**
```
weed,cannabis,quit,stop,smoking,marijuana,craving,breathwork,sobriety,recovery,meditation,wellness
```

### App Review Guidelines Considerations

**Potential Review Issues & Solutions**

1. **Substance Reference Content**
   - Age rating: 17+ required
   - Clear messaging that app helps users QUIT, not consume
   - No glorification of cannabis use

2. **Health Claims**
   - Avoid medical claims ("cures addiction")
   - Use supportive language ("helps manage cravings", "wellness tool")
   - Include disclaimer: "Not a medical device or treatment"

3. **Subscription Requirements**
   - Clear pricing visible before purchase
   - Restore purchases button in settings
   - Subscription terms clearly displayed
   - Cancel subscription info accessible

4. **Privacy**
   - Privacy nutrition labels in App Store Connect
   - Data collected: Email, usage data, health & fitness data
   - Data NOT collected: Location, financial data

### Submission Process

1. **Archive & Upload**
   ```bash
   # Build for release
   eas build --platform ios --profile production

   # Or via Xcode
   # Product → Archive → Distribute App → App Store Connect
   ```

2. **TestFlight (Recommended First)**
   - Internal testing: Up to 100 testers, no review needed
   - External testing: Up to 10,000 testers, requires beta review
   - Test subscription flows with sandbox accounts

3. **Submit for Review**
   - Complete all metadata
   - Upload screenshots and preview
   - Answer export compliance (No encryption = No)
   - Answer content rights questions
   - Submit for review

4. **Review Timeline**
   - Average: 24-48 hours for initial review
   - Rejections get specific feedback
   - Can expedite if critical bug fix

### Post-Launch

- Monitor reviews and respond
- Use App Analytics in App Store Connect
- Plan for iOS version updates
- Set up subscription offer codes for marketing

---

## Landing Page & Website Specification

### Purpose
Marketing website for NoBlaze app download with landing page explaining the product, showcasing features, and driving App Store downloads.

### Domain & Hosting
- Suggested domain: `noblaze.app` or `getnoblaze.com`
- Hosting: Vercel (Next.js) or Netlify
- SSL: Required (automatic with Vercel/Netlify)

### Page Structure

**Single Landing Page Sections:**

1. **Hero Section**
   - Headline: "Klar im Kopf. Frei im Leben." / "Clear Mind. Free Life."
   - Subheadline: "Die App für Menschen, die mit Cannabis aufhören wollen."
   - App Store download button (badge)
   - Hero image: Phone mockup showing home screen
   - Language toggle (DE/EN)

2. **Problem Section**
   - Headline: "Du willst aufhören. Aber in dem Moment..."
   - Pain points with icons:
     - "Das Craving kommt – und alles andere ist egal"
     - "Du hast es schon oft versucht"
     - "Es fehlt dir eine echte Alternative"

3. **Solution Section**
   - Headline: "NoBlaze gibt dir bessere Optionen"
   - Feature cards (3 columns):
     - SOS Button + Screenshot
     - Geführte Sessions + Screenshot
     - Breathwork Tool + Screenshot

4. **How It Works**
   - 3-step visual flow:
     1. "Drück den SOS Button wenn das Craving kommt"
     2. "Wähle deine Stimmung und verfügbare Zeit"
     3. "Starte eine passende Alternative"
   - Animated or static illustrations

5. **Features Grid**
   - 6 feature cards with icons:
     - Atemübungen mit visueller Animation
     - Yoga & Bewegung (3-20 Min)
     - Mindset & Psychologie
     - Schlaf & Abendrituale
     - Stimmungs-Tracking
     - 100% Deutsch & Englisch

6. **Screenshots Carousel**
   - Horizontal scrollable gallery
   - Phone mockups with app screens
   - Captions under each screenshot

7. **Pricing Section**
   - "7 Tage kostenlos testen"
   - Pricing cards:
     - Free Trial: €0 (7 Tage)
     - Monthly: €3,99/Monat
     - Annual: €39/Jahr (spare 18%)
   - "Kein Risiko. Jederzeit kündbar."

8. **Social Proof (Phase 2)**
   - Testimonials (when available)
   - App Store rating badge
   - Press mentions (if any)

9. **FAQ Section**
   - "Ist das eine Suchttherapie?" → Nein, ein Wellness-Tool...
   - "Funktioniert NoBlaze offline?" → Nein, Internetverbindung nötig...
   - "Kann ich jederzeit kündigen?" → Ja, im App Store...
   - "In welchen Sprachen gibt es NoBlaze?" → Deutsch und Englisch

10. **Final CTA Section**
    - Headline: "Bereit für Klarheit?"
    - App Store button (large)
    - QR code for easy mobile download

11. **Footer**
    - Links: Impressum, Datenschutz, AGB, Kontakt
    - Social links (if applicable)
    - © 2024 Studio Sen

---

### Required Screenshots for Website

Create professional phone mockups of these screens:

| # | Screen | Description | Purpose |
|---|--------|-------------|---------|
| 1 | **Home Screen (Dark)** | Show SOS button, greeting, quick access cards | Hero image, main showcase |
| 2 | **Home Screen (Light)** | Same as above in light theme | Theme variety |
| 3 | **SOS Flow - Mood Selection** | 6 mood options visible | Explain SOS feature |
| 4 | **SOS Flow - Recommendations** | 3 session cards recommended | Show personalization |
| 5 | **Session Player** | YouTube video, session info, "why it helps" | Session experience |
| 6 | **Breathwork Animation** | WebGL visualization during inhale phase | Standout feature |
| 7 | **Explore/Library** | Pill tabs, session cards grid | Content library |
| 8 | **Journey/Profile** | Weekly dots, statistics | Progress tracking |
| 9 | **Onboarding - Welcome** | Welcome screen with branding | First impression |
| 10 | **Settings** | Language/theme toggles, subscription status | Customization |

**Screenshot Specifications:**
- Format: PNG with transparency or solid background
- Resolution: 1290 x 2796 (iPhone 15 Pro Max native)
- Device frame: Use Apple's official device frames or Figma mockup templates
- Background: Gradient or solid color matching brand (dark recommended)

---

### Required Screen Recordings for Website

Create video captures of these flows:

| # | Recording | Duration | Content | Format |
|---|-----------|----------|---------|--------|
| 1 | **SOS Flow Complete** | 15-20 sec | Tap SOS → Mood → Time → Recommendations → Start session | MP4, 1080p |
| 2 | **Breathwork Animation** | 20-30 sec | Start breathwork → Inhale/Hold/Exhale cycle → Particle effects | MP4, 1080p |
| 3 | **App Overview** | 30-45 sec | Quick tour: Home → SOS → Library → Journey → Settings | MP4, 1080p |
| 4 | **Onboarding Flow** | 15-20 sec | Welcome → Situation → Times → Priorities → Home | MP4, 1080p |
| 5 | **Theme Toggle** | 5-10 sec | Switch from dark to light mode and back | GIF or MP4 |
| 6 | **Language Toggle** | 5-10 sec | Switch from DE to EN showing text change | GIF or MP4 |

**Recording Specifications:**
- Resolution: 1080p minimum, 4K preferred
- Frame rate: 60fps for smooth animations
- No cursor/touch indicators (use clean screen recording)
- Add subtle device frame in post-production
- Optional: Background music (royalty-free, calm/ambient)

**Recording Tools:**
- iOS: Built-in screen recording (Settings → Control Center → Screen Recording)
- Simulator: QuickTime Player → File → New Screen Recording
- Post-production: Add device frames via Rotato, Mockup.io, or After Effects

---

### Website Technical Specifications

**Tech Stack:**
- Framework: Next.js 14 (App Router)
- Styling: Tailwind CSS
- Animations: Framer Motion
- Deployment: Vercel
- Analytics: Vercel Analytics or Plausible

**Performance Requirements:**
- Lighthouse score: 90+ on all metrics
- First Contentful Paint: < 1.5s
- Images: WebP format, lazy loading
- Videos: Lazy load, poster images

**SEO Requirements:**
- Meta title: "NoBlaze – Quit Cannabis, Find Clarity | Free 7-Day Trial"
- Meta description: "Stop smoking weed with NoBlaze. Get instant craving relief with breathwork, yoga, and mindset tools. Available in German and English."
- Open Graph images for social sharing
- Structured data (JSON-LD) for app schema

**Localization:**
- `/de` - German version (default)
- `/en` - English version
- Auto-detect browser language
- hreflang tags for SEO

---

### Asset Checklist Summary

**Screenshots to Create (10 total):**
- [ ] Home Screen (Dark)
- [ ] Home Screen (Light)
- [ ] SOS Mood Selection
- [ ] SOS Recommendations
- [ ] Session Player
- [ ] Breathwork Animation
- [ ] Explore/Library
- [ ] Journey/Profile
- [ ] Onboarding Welcome
- [ ] Settings

**Videos to Record (6 total):**
- [ ] SOS Flow Complete (15-20s)
- [ ] Breathwork Animation (20-30s)
- [ ] App Overview Tour (30-45s)
- [ ] Onboarding Flow (15-20s)
- [ ] Theme Toggle (5-10s)
- [ ] Language Toggle (5-10s)

**Design Assets:**
- [ ] App icon (1024x1024 PNG)
- [ ] Logo (SVG, white & dark versions)
- [ ] Open Graph image (1200x630)
- [ ] Twitter card image (1200x600)
- [ ] Favicon set (16x16, 32x32, apple-touch-icon)

**Legal Pages:**
- [ ] Privacy Policy (Datenschutzerklärung)
- [ ] Terms of Service (AGB)
- [ ] Impressum (required for German sites)

---

## Backdrop & Visual Style Specification

### Style Direction: Synthwave Minimalism

Based on visual references, the app uses a distinctive retro-futuristic aesthetic combining synthwave elements with clean minimalism.

### Visual References Analysis

**`sen_abstract_crest_logo_inspired_by_alpine_peaks_and_heart-ra_5e1c7d4a-1c35-40bd-b169-61b54f60ca77_3.png`**
- Geometric symmetrical crest/emblem shape
- Horizontal scan line texture throughout
- Black background with luminous white/purple/gold tones
- Glitch/digital CRT monitor aesthetic
- Suitable for: Logo mark, loading screens, achievement badges

**`sen_dynamic_sweeping_lines_symbolizing_running_motion_across_a__949c3265-92d0-4f6f-aacc-bdf1cb44db4b.png`**
- Dark mountain silhouette against twilight gradient sky
- Flowing neon lines following terrain contour
- Rainbow gradient: cyan → blue → magenta → orange → yellow
- Motion/energy visualization through parallel lines
- Suitable for: Session completion, journey progress, breathwork backgrounds

**`sen_elegant_abstract_silhouette_of_a_trail_runner_made_from_i_f437930f-2bd7-4814-9ed0-5fc4a260476e_1.png`**
- Human figure constructed from horizontal scan lines
- Chromatic aberration effect (RGB color separation: cyan/magenta/yellow)
- Dark gradient background (teal → red/pink at horizon)
- Sense of forward motion and determination
- Suitable for: Onboarding illustrations, motivation screens, SOS success state

**`sen_ultra-minimal_geometric_mountain_formed_from_overlapping__f6d23987-b83b-446a-a481-c2dbc9e3acab_2.png`**
- Stepped/layered pyramid made of horizontal bands
- Rainbow gradient from warm (top) to cool (bottom)
- Luminous glow emanating from peak
- Mountain landscape framing the geometric form
- Suitable for: Hero images, breathwork visualization base, paywall backgrounds

### Core Visual Elements

**1. Horizontal Scan Lines (Primary Texture)**
```css
/* CSS implementation */
.scanlines {
  background: repeating-linear-gradient(
    0deg,
    transparent,
    transparent 2px,
    rgba(0, 0, 0, 0.3) 2px,
    rgba(0, 0, 0, 0.3) 4px
  );
}
```
- Line spacing: 2-4px
- Opacity: 20-40% over base colors
- Apply to: Hero images, card backgrounds, illustrations

**2. Chromatic Aberration (Accent Effect)**
```css
/* Text/element shadow implementation */
.chromatic {
  text-shadow:
    -2px 0 rgba(0, 255, 255, 0.7),  /* Cyan left */
    2px 0 rgba(255, 0, 255, 0.7);   /* Magenta right */
}
```
- Offset: 1-3px horizontal separation
- Colors: Cyan (#00FFFF), Magenta (#FF00FF), Yellow (#FFFF00)
- Apply to: Headlines, logo, success states, highlighted numbers

**3. Neon Glow (Luminous Elements)**
```css
.neon-glow {
  box-shadow:
    0 0 10px rgba(212, 168, 83, 0.5),
    0 0 20px rgba(212, 168, 83, 0.3),
    0 0 40px rgba(212, 168, 83, 0.1);
}
```
- Primary glow: Gold/amber (#D4A853)
- Secondary glow: Cyan (#00FFFF) or Magenta (#FF00FF)
- Apply to: Active buttons, breathwork circle, progress indicators

**4. Gradient Backgrounds**
```css
/* Twilight sky gradient */
.bg-twilight {
  background: linear-gradient(
    180deg,
    #0A0A0A 0%,
    #1A1A2E 40%,
    #16213E 60%,
    #0F3460 80%,
    #E94560 100%
  );
}

/* Rainbow band gradient (horizontal) */
.rainbow-bands {
  background: linear-gradient(
    180deg,
    #FFE4A0 0%,
    #FFB347 15%,
    #FF6B6B 30%,
    #FF00FF 45%,
    #00FFFF 60%,
    #4ECDC4 75%,
    #45B7D1 100%
  );
}
```

### Application in App Screens

| Screen | Backdrop Style | Key Elements |
|--------|----------------|--------------|
| **Onboarding** | Twilight gradient + geometric mountain | Scan lines overlay, chromatic text |
| **Home** | Solid dark (#0A0A0A) | Neon glow on SOS button |
| **SOS Flow** | Subtle gradient (dark → slightly lighter) | Chromatic aberration on mood icons |
| **Breathwork** | Dynamic gradient synced to breath | Scan lines on visualization, rainbow pulse |
| **Session Player** | Minimal dark | Focus on video content |
| **Journey** | Mountain silhouette background (faded) | Neon progress lines |
| **Paywall** | Geometric pyramid backdrop | Rainbow glow, premium feel |

### Breathwork Animation Integration

The WebGL breathwork visualization should incorporate these style elements:

**Inhale State:**
- Circle expands with rainbow gradient bands
- Scan line texture visible on surface
- Glow intensifies (gold → white center)

**Hold State:**
- Gentle chromatic aberration pulse on edges
- Horizontal lines slowly drift upward
- Ambient particle glow

**Exhale State:**
- Circle contracts, colors shift cooler (cyan/blue)
- Scan lines compress
- Glow fades to ambient

**Visual Config:**
```typescript
const breathworkVisuals = {
  scanlineSpacing: 3,
  scanlineOpacity: 0.25,
  chromaticOffset: 2,
  glowColors: {
    inhale: ['#FFE4A0', '#FFB347', '#FF6B6B'],
    hold: ['#D4A853', '#E5B75F'],
    exhale: ['#00FFFF', '#4ECDC4', '#45B7D1']
  },
  particleCount: 50,
  animationEasing: 'easeInOutSine'
};
```

### Asset Generation Guidelines

**For Backdrop Images:**
1. Start with dark base (#0A0A0A to #1A1A2E)
2. Add geometric/mountain forms in slightly lighter tones
3. Apply horizontal scan line texture (2-4px spacing)
4. Add neon accent lines or glows where needed
5. Optional: subtle chromatic aberration on edges
6. Export as WebP for performance, PNG for transparency

**Color Palette for Backdrops:**
| Name | Hex | Usage |
|------|-----|-------|
| Void Black | #0A0A0A | Primary background |
| Deep Navy | #1A1A2E | Secondary background |
| Twilight Blue | #16213E | Gradient mid-tone |
| Ocean Deep | #0F3460 | Gradient accent |
| Sunset Pink | #E94560 | Horizon glow |
| Neon Cyan | #00FFFF | Chromatic accent |
| Neon Magenta | #FF00FF | Chromatic accent |
| Warm Gold | #D4A853 | Primary accent |
| Soft Cream | #FFE4A0 | Highlight/glow center |

### Implementation Notes

**React Native:**
- Use `expo-linear-gradient` for gradient backgrounds
- Use `react-native-reanimated` for scan line animations
- WebGL via `expo-gl` and `three.js` for breathwork

**Performance:**
- Pre-render scan line textures as PNG overlays
- Use CSS blend modes where possible
- Limit chromatic aberration to key elements (expensive)
- Cache gradient backgrounds

**Accessibility:**
- Ensure sufficient contrast despite effects
- Provide "reduced motion" option that disables scan lines
- Chromatic aberration text should have solid fallback

---

## Email System Specification (Resend)

### Configuration

**Domain:** `noblaze.app`
**API Key:** `re_your-resend-api-key`
**From Address:** `noreply@noblaze.app`
**Reply-To:** `support@noblaze.app`

### Email Types & Templates

#### 1. Authentication Emails

**Welcome Email (on signup)**
```
From: NoBlaze <noreply@noblaze.app>
Subject: Willkommen bei NoBlaze 🌟 / Welcome to NoBlaze 🌟

DE:
Hallo {firstName},

Willkommen bei NoBlaze – du hast den ersten Schritt gemacht.

Deine 7-tägige kostenlose Testphase hat begonnen. Du hast vollen Zugang zu:
• SOS-Button für akute Cravings
• Alle Atem-, Yoga- und Mindset-Sessions
• Breathwork mit visueller Animation
• Stimmungs- und Craving-Tracking

Dein Testzeitraum endet am: {trialEndDate}

[Button: App öffnen]

Bleib stark,
Das NoBlaze Team

---

EN:
Hello {firstName},

Welcome to NoBlaze – you've taken the first step.

Your 7-day free trial has started. You have full access to:
• SOS button for acute cravings
• All breathing, yoga, and mindset sessions
• Breathwork with visual animation
• Mood and craving tracking

Your trial ends on: {trialEndDate}

[Button: Open App]

Stay strong,
The NoBlaze Team
```

**Email Verification**
```
Subject: Bestätige deine E-Mail / Verify your email

DE:
Hallo {firstName},

Bitte bestätige deine E-Mail-Adresse:

[Button: E-Mail bestätigen]

Dieser Link ist 24 Stunden gültig.

---

EN:
Hello {firstName},

Please verify your email address:

[Button: Verify Email]

This link is valid for 24 hours.
```

**Password Reset**
```
Subject: Passwort zurücksetzen / Reset your password

DE:
Hallo {firstName},

Du hast eine Passwort-Zurücksetzung angefordert.

[Button: Neues Passwort setzen]

Falls du das nicht warst, ignoriere diese E-Mail.
Link gültig für 1 Stunde.

---

EN:
Hello {firstName},

You requested a password reset.

[Button: Set New Password]

If this wasn't you, ignore this email.
Link valid for 1 hour.
```

#### 2. Subscription Emails

**Trial Ending Reminder (Day 5)**
```
Subject: Deine Testphase endet in 2 Tagen / Your trial ends in 2 days

DE:
Hallo {firstName},

Deine kostenlose Testphase endet am {trialEndDate}.

In den letzten {daysUsed} Tagen hast du:
• {sessionCount} Sessions absolviert
• {sosCount}x den SOS-Button genutzt
• Deine durchschnittliche Stimmung: {avgMood}/10

Um weiterhin Zugang zu haben, wähle deinen Plan:

[Button: €3,99/Monat] [Button: €39/Jahr (spare 18%)]

Kein Risiko – jederzeit kündbar.

---

EN:
Hello {firstName},

Your free trial ends on {trialEndDate}.

In the last {daysUsed} days you:
• Completed {sessionCount} sessions
• Used the SOS button {sosCount}x
• Your average mood: {avgMood}/10

To keep access, choose your plan:

[Button: €3.99/month] [Button: €39/year (save 18%)]

No risk – cancel anytime.
```

**Trial Expired**
```
Subject: Deine Testphase ist abgelaufen / Your trial has expired

DE:
Hallo {firstName},

Deine 7-tägige Testphase ist abgelaufen.

Um NoBlaze weiter zu nutzen, aktiviere dein Abo:

[Button: Abo aktivieren]

Wir sind hier, wenn du bereit bist.

---

EN:
Hello {firstName},

Your 7-day trial has expired.

To continue using NoBlaze, activate your subscription:

[Button: Activate Subscription]

We're here when you're ready.
```

**Subscription Activated**
```
Subject: Dein NoBlaze Abo ist aktiv ✓ / Your NoBlaze subscription is active ✓

DE:
Hallo {firstName},

Danke für dein Vertrauen! Dein {planName} ist jetzt aktiv.

Plan: {planName}
Preis: {price}
Nächste Abrechnung: {nextBillingDate}

Deine Rechnung findest du im Anhang.

[Button: App öffnen]

---

EN:
Hello {firstName},

Thanks for your trust! Your {planName} is now active.

Plan: {planName}
Price: {price}
Next billing: {nextBillingDate}

Your invoice is attached.

[Button: Open App]
```

**Subscription Cancelled**
```
Subject: Dein Abo wurde gekündigt / Your subscription has been cancelled

DE:
Hallo {firstName},

Dein NoBlaze Abo wurde gekündigt.

Du hast noch Zugang bis: {accessEndDate}

Falls du es dir anders überlegst:
[Button: Abo reaktivieren]

Wir wünschen dir alles Gute auf deinem Weg.

---

EN:
Hello {firstName},

Your NoBlaze subscription has been cancelled.

You still have access until: {accessEndDate}

If you change your mind:
[Button: Reactivate Subscription]

We wish you all the best on your journey.
```

**Payment Failed**
```
Subject: Zahlung fehlgeschlagen – Aktion erforderlich / Payment failed – action required

DE:
Hallo {firstName},

Deine letzte Zahlung für NoBlaze konnte nicht verarbeitet werden.

Bitte aktualisiere deine Zahlungsmethode:
[Button: Zahlungsmethode aktualisieren]

Dein Zugang wird in {gracePeriodDays} Tagen pausiert, wenn keine Zahlung erfolgt.

---

EN:
Hello {firstName},

Your last payment for NoBlaze couldn't be processed.

Please update your payment method:
[Button: Update Payment Method]

Your access will be paused in {gracePeriodDays} days if no payment is received.
```

#### 3. Transactional Emails

**Session Milestone (10, 25, 50, 100)**
```
Subject: 🎉 {count} Sessions geschafft! / 🎉 {count} sessions completed!

DE:
Hallo {firstName},

Wow! Du hast {count} Sessions absolviert.

Das sind {totalMinutes} Minuten, die du in dich selbst investiert hast.

Deine Top-Kategorie: {topCategory}
Dein bester Tag: {bestDay}

Weiter so – jede Session zählt.

[Button: Nächste Session starten]

---

EN:
Hello {firstName},

Wow! You've completed {count} sessions.

That's {totalMinutes} minutes you've invested in yourself.

Your top category: {topCategory}
Your best day: {bestDay}

Keep going – every session counts.

[Button: Start Next Session]
```

**Weekly Summary (Sundays)**
```
Subject: Deine Woche bei NoBlaze / Your week at NoBlaze

DE:
Hallo {firstName},

Hier ist deine Woche (KW {weekNumber}):

📊 Sessions: {sessionCount}
⏱️ Zeit investiert: {totalMinutes} Min
😊 Durchschnittliche Stimmung: {avgMood}/10
🔥 Cravings bewältigt: {sosCount}

{motivationalMessage}

[Button: Neue Woche starten]

---

EN:
Hello {firstName},

Here's your week (Week {weekNumber}):

📊 Sessions: {sessionCount}
⏱️ Time invested: {totalMinutes} min
😊 Average mood: {avgMood}/10
🔥 Cravings managed: {sosCount}

{motivationalMessage}

[Button: Start New Week]
```

### Email Template Design

**Brand Styling:**
```css
/* Email Template CSS */
body {
  background-color: #0A0A0A;
  color: #FFFFFF;
  font-family: Inter, -apple-system, sans-serif;
}

.container {
  max-width: 600px;
  margin: 0 auto;
  padding: 40px 24px;
}

.logo {
  width: 120px;
  margin-bottom: 32px;
}

h1 {
  font-size: 28px;
  font-weight: 600;
  color: #FFFFFF;
  margin-bottom: 16px;
}

p {
  font-size: 16px;
  line-height: 1.6;
  color: #CCCCCC;
}

.button {
  display: inline-block;
  background: linear-gradient(135deg, #D4A853, #E5B75F);
  color: #0A0A0A;
  padding: 14px 28px;
  border-radius: 8px;
  font-weight: 600;
  text-decoration: none;
}

.footer {
  margin-top: 48px;
  padding-top: 24px;
  border-top: 1px solid #333333;
  font-size: 12px;
  color: #666666;
}
```

### Implementation

**Resend SDK Setup:**
```typescript
// lib/email.ts
import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

export async function sendEmail({
  to,
  subject,
  template,
  data,
  language = 'de'
}: {
  to: string;
  subject: string;
  template: EmailTemplate;
  data: Record<string, any>;
  language?: 'de' | 'en';
}) {
  const html = await renderTemplate(template, data, language);

  return resend.emails.send({
    from: 'NoBlaze <noreply@noblaze.app>',
    to,
    subject,
    html,
    replyTo: 'support@noblaze.app'
  });
}

export type EmailTemplate =
  | 'welcome'
  | 'verify-email'
  | 'password-reset'
  | 'trial-ending'
  | 'trial-expired'
  | 'subscription-activated'
  | 'subscription-cancelled'
  | 'payment-failed'
  | 'session-milestone'
  | 'weekly-summary';
```

**API Routes:**
```
POST /api/email/send           - Send single email
POST /api/email/bulk           - Send bulk emails (newsletter)
GET  /api/email/templates      - List templates
POST /api/email/test           - Send test email
```

### Database Schema Addition

```prisma
model EmailLog {
  id          String   @id @default(cuid())
  userId      String
  user        User     @relation(fields: [userId], references: [id])
  template    String
  subject     String
  status      EmailStatus @default(PENDING)
  resendId    String?
  sentAt      DateTime?
  openedAt    DateTime?
  clickedAt   DateTime?
  createdAt   DateTime @default(now())
}

enum EmailStatus {
  PENDING
  SENT
  DELIVERED
  OPENED
  CLICKED
  BOUNCED
  FAILED
}
```

---

## Admin Control Panel Specification

### Access & Authentication

**Admin Route:** `/admin/*`
**Protection:** Clerk organization membership with `admin` role
**Allowed Users:** Manually added via Clerk dashboard

### Admin Dashboard Overview

**Route:** `/admin`

**Layout:**
```
┌─────────────────────────────────────────────────────────┐
│  NoBlaze Admin                    [User Avatar] [Logout]│
├─────────────────────────────────────────────────────────┤
│  Sidebar          │  Main Content Area                  │
│  ─────────────    │                                     │
│  📊 Dashboard     │  ┌─────────┐ ┌─────────┐ ┌────────┐│
│  👥 Users         │  │ Users   │ │ Revenue │ │ Active ││
│  💳 Subscriptions │  │ 1,234   │ │ €4,521  │ │ 892    ││
│  📧 Emails        │  │ +12%    │ │ +8%     │ │ +15%   ││
│  📊 Analytics     │  └─────────┘ └─────────┘ └────────┘│
│  ⚙️ Settings      │                                     │
│                   │  [Chart: Signups over time]         │
│                   │  [Chart: Revenue over time]         │
│                   │  [Recent Activity Feed]             │
└───────────────────┴─────────────────────────────────────┘
```

**Dashboard Metrics:**
- Total users (with growth %)
- Active users (last 7 days)
- Monthly recurring revenue (MRR)
- Trial conversion rate
- Churn rate
- Sessions completed (total/today)

### User Management

**Route:** `/admin/users`

**Features:**
1. **User List**
   - Searchable/filterable table
   - Columns: Name, Email, Status, Plan, Joined, Last Active
   - Bulk actions: Export CSV, Send email

2. **User Detail View** (`/admin/users/[id]`)
   - Profile info (name, email, created, last login)
   - Subscription status & history
   - Session activity (count, categories, streaks)
   - Email history (sent emails, opens, clicks)
   - Manual actions:
     - Extend trial
     - Grant/revoke subscription
     - Send custom email
     - Delete account (GDPR)

**User Table Schema:**
| Column | Data |
|--------|------|
| Avatar | Initials or image |
| Name | Full name |
| Email | Email address |
| Status | Trial / Active / Expired / Cancelled |
| Plan | Free / Monthly / Annual |
| Sessions | Total count |
| Joined | Registration date |
| Last Active | Last app open |
| Actions | View / Email / Edit |

### Subscription Management

**Route:** `/admin/subscriptions`

**Sections:**

1. **Overview Stats**
   - Active subscriptions (Monthly vs Annual)
   - Trial users
   - MRR / ARR
   - Churn this month

2. **Subscription List**
   - Filter by: Status, Plan, Date range
   - Columns: User, Plan, Status, Started, Next billing, Amount
   - Actions: View in Stripe, Cancel, Refund

3. **Stripe Sync**
   - Manual sync button
   - Last sync timestamp
   - Sync errors log

**Stripe Admin Actions:**
```typescript
// Admin actions for subscriptions
interface AdminSubscriptionActions {
  extendTrial(userId: string, days: number): Promise<void>;
  grantSubscription(userId: string, plan: 'monthly' | 'annual', months: number): Promise<void>;
  cancelSubscription(subscriptionId: string, immediate: boolean): Promise<void>;
  refundPayment(paymentIntentId: string, amount?: number): Promise<void>;
  createCoupon(code: string, discount: number, duration: 'once' | 'forever'): Promise<void>;
}
```

### Email Management

**Route:** `/admin/emails`

**Sections:**

1. **Email Overview**
   - Sent today / this week / this month
   - Open rate
   - Click rate
   - Bounce rate

2. **Email Log**
   - Searchable table of all sent emails
   - Columns: Recipient, Template, Subject, Status, Sent, Opened
   - Filter by: Template, Status, Date

3. **Newsletter / Broadcast**
   - Compose new email
   - Select recipients: All users / Active / Trial / Custom segment
   - Schedule send time
   - Preview before sending

4. **Template Management**
   - View all email templates
   - Edit template content (with preview)
   - Test send to admin email

**Newsletter Composer:**
```
┌─────────────────────────────────────────────────────────┐
│  New Broadcast Email                                    │
├─────────────────────────────────────────────────────────┤
│  Recipients: [Dropdown: All / Active / Trial / Custom]  │
│  Segment: [___] users selected                          │
│                                                         │
│  Subject (DE): [________________________________]       │
│  Subject (EN): [________________________________]       │
│                                                         │
│  Content (DE):                                          │
│  ┌─────────────────────────────────────────────────┐   │
│  │ Rich text editor                                 │   │
│  │ - Bold, Italic, Links                            │   │
│  │ - Variables: {firstName}, {email}                │   │
│  │ - Button insertion                               │   │
│  └─────────────────────────────────────────────────┘   │
│                                                         │
│  Content (EN): [Similar editor]                         │
│                                                         │
│  Schedule: [Now ▼] or [Pick date/time]                  │
│                                                         │
│  [Preview] [Send Test] [Schedule Send]                  │
└─────────────────────────────────────────────────────────┘
```

### Analytics Dashboard

**Route:** `/admin/analytics`

**Charts & Data:**
1. User Growth (line chart, daily/weekly/monthly)
2. Revenue (bar chart, MRR over time)
3. Session Analytics (most popular, completion rate)
4. SOS Usage (times of day, moods selected)
5. Retention (cohort analysis)
6. Conversion Funnel (signup → trial → paid)

### Settings

**Route:** `/admin/settings`

**Sections:**
1. **Stripe Configuration**
   - API keys display (masked)
   - Webhook URL
   - Test webhook button
   - Product/Price IDs

2. **Email Configuration**
   - Resend API key (masked)
   - From address
   - Reply-to address
   - Test email button

3. **App Configuration**
   - Trial duration (days)
   - Grace period (days)
   - Feature flags

4. **Admin Users**
   - List of admin users
   - Invite new admin

### Admin API Routes

```
GET    /api/admin/stats              - Dashboard statistics
GET    /api/admin/users              - List users (paginated)
GET    /api/admin/users/[id]         - Single user detail
PATCH  /api/admin/users/[id]         - Update user
DELETE /api/admin/users/[id]         - Delete user (GDPR)
POST   /api/admin/users/[id]/extend-trial
POST   /api/admin/users/[id]/grant-subscription

GET    /api/admin/subscriptions      - List subscriptions
POST   /api/admin/subscriptions/sync - Sync with Stripe
POST   /api/admin/subscriptions/[id]/cancel
POST   /api/admin/subscriptions/[id]/refund

GET    /api/admin/emails             - Email log
POST   /api/admin/emails/send        - Send single email
POST   /api/admin/emails/broadcast   - Send to segment
GET    /api/admin/emails/stats       - Email statistics

GET    /api/admin/analytics/users    - User analytics
GET    /api/admin/analytics/revenue  - Revenue analytics
GET    /api/admin/analytics/sessions - Session analytics
```

### Database Schema Additions

```prisma
model AdminAction {
  id          String   @id @default(cuid())
  adminId     String
  action      String   // e.g., "extend_trial", "grant_subscription"
  targetType  String   // e.g., "user", "subscription"
  targetId    String
  details     Json?
  createdAt   DateTime @default(now())
}

model Newsletter {
  id          String   @id @default(cuid())
  subjectDe   String
  subjectEn   String
  contentDe   String   @db.Text
  contentEn   String   @db.Text
  segment     String   // "all", "active", "trial", "custom"
  segmentData Json?
  status      NewsletterStatus @default(DRAFT)
  scheduledAt DateTime?
  sentAt      DateTime?
  sentCount   Int?
  openCount   Int?
  clickCount  Int?
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt
}

enum NewsletterStatus {
  DRAFT
  SCHEDULED
  SENDING
  SENT
  FAILED
}
```

---

## Stripe Payment Integration Specification

### Configuration

**Environment: Sandbox/Test**
```env
STRIPE_PUBLISHABLE_KEY=pk_test_your-publishable-key
STRIPE_SECRET_KEY=sk_test_your-secret-key
STRIPE_WEBHOOK_SECRET=whsec_your-webhook-secret
```

### Products & Prices Setup

**Create in Stripe Dashboard:**

| Product | Price ID | Amount | Interval | Trial |
|---------|----------|--------|----------|-------|
| NoBlaze Premium | `price_monthly` | €3.99 | month | 7 days |
| NoBlaze Premium | `price_annual` | €39.00 | year | 7 days |
| One-Time Tip | `price_tip_5` | €5.00 | one-time | - |
| One-Time Tip | `price_tip_10` | €10.00 | one-time | - |
| One-Time Tip | `price_tip_25` | €25.00 | one-time | - |

**Stripe Product Setup Script:**
```typescript
// scripts/setup-stripe-products.ts
import Stripe from 'stripe';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!);

async function setupProducts() {
  // Create main product
  const product = await stripe.products.create({
    name: 'NoBlaze Premium',
    description: 'Full access to all NoBlaze features',
    metadata: {
      app: 'noblaze'
    }
  });

  // Monthly subscription price
  const monthlyPrice = await stripe.prices.create({
    product: product.id,
    unit_amount: 399, // €3.99 in cents
    currency: 'eur',
    recurring: {
      interval: 'month',
      trial_period_days: 7
    },
    metadata: {
      plan: 'monthly'
    }
  });

  // Annual subscription price
  const annualPrice = await stripe.prices.create({
    product: product.id,
    unit_amount: 3900, // €39.00 in cents
    currency: 'eur',
    recurring: {
      interval: 'year',
      trial_period_days: 7
    },
    metadata: {
      plan: 'annual'
    }
  });

  // Tip product
  const tipProduct = await stripe.products.create({
    name: 'NoBlaze Tip',
    description: 'Support NoBlaze development'
  });

  // Tip prices
  for (const amount of [500, 1000, 2500]) {
    await stripe.prices.create({
      product: tipProduct.id,
      unit_amount: amount,
      currency: 'eur',
      metadata: {
        type: 'tip'
      }
    });
  }

  console.log('Products created:', { monthlyPrice, annualPrice });
}
```

### Subscription Flow (App + Website)

#### 1. Create Checkout Session

**API Route:** `POST /api/stripe/checkout`

```typescript
// app/api/stripe/checkout/route.ts
import { NextRequest, NextResponse } from 'next/server';
import Stripe from 'stripe';
import { auth } from '@clerk/nextjs';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!);

export async function POST(req: NextRequest) {
  const { userId } = auth();
  if (!userId) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const { priceId, mode = 'subscription' } = await req.json();

  // Get or create Stripe customer
  const user = await prisma.user.findUnique({ where: { clerkId: userId } });
  let customerId = user?.stripeCustomerId;

  if (!customerId) {
    const customer = await stripe.customers.create({
      email: user?.email,
      metadata: { clerkId: userId }
    });
    customerId = customer.id;
    await prisma.user.update({
      where: { id: user.id },
      data: { stripeCustomerId: customerId }
    });
  }

  // Create checkout session
  const session = await stripe.checkout.sessions.create({
    customer: customerId,
    mode: mode as 'subscription' | 'payment',
    payment_method_types: ['card'],
    line_items: [{ price: priceId, quantity: 1 }],
    success_url: `${process.env.NEXT_PUBLIC_APP_URL}/subscription/success?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${process.env.NEXT_PUBLIC_APP_URL}/subscription/cancel`,
    subscription_data: mode === 'subscription' ? {
      trial_period_days: 7,
      metadata: { userId: user?.id }
    } : undefined,
    metadata: { userId: user?.id },
    allow_promotion_codes: true,
    billing_address_collection: 'required',
    customer_update: {
      address: 'auto',
      name: 'auto'
    },
    locale: 'auto', // Auto-detect DE/EN
    invoice_creation: mode === 'payment' ? {
      enabled: true
    } : undefined
  });

  return NextResponse.json({ url: session.url });
}
```

#### 2. Webhook Handler

**API Route:** `POST /api/stripe/webhook`

```typescript
// app/api/stripe/webhook/route.ts
import { NextRequest, NextResponse } from 'next/server';
import Stripe from 'stripe';
import { headers } from 'next/headers';
import { sendEmail } from '@/lib/email';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!);

export async function POST(req: NextRequest) {
  const body = await req.text();
  const signature = headers().get('stripe-signature')!;

  let event: Stripe.Event;

  try {
    event = stripe.webhooks.constructEvent(
      body,
      signature,
      process.env.STRIPE_WEBHOOK_SECRET!
    );
  } catch (err) {
    console.error('Webhook signature verification failed');
    return NextResponse.json({ error: 'Invalid signature' }, { status: 400 });
  }

  switch (event.type) {
    case 'checkout.session.completed':
      await handleCheckoutCompleted(event.data.object as Stripe.Checkout.Session);
      break;

    case 'customer.subscription.created':
      await handleSubscriptionCreated(event.data.object as Stripe.Subscription);
      break;

    case 'customer.subscription.updated':
      await handleSubscriptionUpdated(event.data.object as Stripe.Subscription);
      break;

    case 'customer.subscription.deleted':
      await handleSubscriptionDeleted(event.data.object as Stripe.Subscription);
      break;

    case 'invoice.paid':
      await handleInvoicePaid(event.data.object as Stripe.Invoice);
      break;

    case 'invoice.payment_failed':
      await handlePaymentFailed(event.data.object as Stripe.Invoice);
      break;

    case 'customer.subscription.trial_will_end':
      await handleTrialEnding(event.data.object as Stripe.Subscription);
      break;
  }

  return NextResponse.json({ received: true });
}

async function handleCheckoutCompleted(session: Stripe.Checkout.Session) {
  const userId = session.metadata?.userId;
  if (!userId) return;

  if (session.mode === 'subscription') {
    await prisma.user.update({
      where: { id: userId },
      data: {
        subscriptionStatus: 'ACTIVE',
        stripeSubscriptionId: session.subscription as string,
        subscriptionStartDate: new Date()
      }
    });
  }

  // Send confirmation email
  const user = await prisma.user.findUnique({ where: { id: userId } });
  if (user) {
    await sendEmail({
      to: user.email,
      subject: 'Dein NoBlaze Abo ist aktiv ✓',
      template: 'subscription-activated',
      data: {
        firstName: user.firstName,
        planName: session.mode === 'subscription' ? 'Premium' : 'Tip',
        price: `€${(session.amount_total! / 100).toFixed(2)}`
      }
    });
  }
}

async function handleSubscriptionUpdated(subscription: Stripe.Subscription) {
  const customerId = subscription.customer as string;
  const user = await prisma.user.findFirst({
    where: { stripeCustomerId: customerId }
  });
  if (!user) return;

  const status = mapStripeStatus(subscription.status);

  await prisma.user.update({
    where: { id: user.id },
    data: {
      subscriptionStatus: status,
      subscriptionEndDate: subscription.cancel_at
        ? new Date(subscription.cancel_at * 1000)
        : null
    }
  });
}

async function handleInvoicePaid(invoice: Stripe.Invoice) {
  // Invoice is automatically sent by Stripe
  // Log for admin tracking
  const customerId = invoice.customer as string;
  const user = await prisma.user.findFirst({
    where: { stripeCustomerId: customerId }
  });

  if (user) {
    await prisma.paymentLog.create({
      data: {
        userId: user.id,
        stripeInvoiceId: invoice.id,
        amount: invoice.amount_paid,
        currency: invoice.currency,
        status: 'PAID',
        invoiceUrl: invoice.hosted_invoice_url
      }
    });
  }
}

async function handlePaymentFailed(invoice: Stripe.Invoice) {
  const customerId = invoice.customer as string;
  const user = await prisma.user.findFirst({
    where: { stripeCustomerId: customerId }
  });

  if (user) {
    await sendEmail({
      to: user.email,
      subject: 'Zahlung fehlgeschlagen – Aktion erforderlich',
      template: 'payment-failed',
      data: {
        firstName: user.firstName,
        gracePeriodDays: 16
      }
    });
  }
}

async function handleTrialEnding(subscription: Stripe.Subscription) {
  const customerId = subscription.customer as string;
  const user = await prisma.user.findFirst({
    where: { stripeCustomerId: customerId }
  });

  if (user) {
    await sendEmail({
      to: user.email,
      subject: 'Deine Testphase endet in 3 Tagen',
      template: 'trial-ending',
      data: {
        firstName: user.firstName,
        trialEndDate: new Date(subscription.trial_end! * 1000).toLocaleDateString('de-DE')
      }
    });
  }
}

function mapStripeStatus(status: Stripe.Subscription.Status): string {
  const map: Record<string, string> = {
    'trialing': 'TRIAL',
    'active': 'ACTIVE',
    'canceled': 'CANCELLED',
    'past_due': 'PAST_DUE',
    'unpaid': 'EXPIRED',
    'incomplete': 'INCOMPLETE'
  };
  return map[status] || 'UNKNOWN';
}
```

#### 3. Customer Portal (Manage Subscription)

```typescript
// app/api/stripe/portal/route.ts
export async function POST(req: NextRequest) {
  const { userId } = auth();
  const user = await prisma.user.findUnique({
    where: { clerkId: userId }
  });

  if (!user?.stripeCustomerId) {
    return NextResponse.json({ error: 'No subscription' }, { status: 400 });
  }

  const session = await stripe.billingPortal.sessions.create({
    customer: user.stripeCustomerId,
    return_url: `${process.env.NEXT_PUBLIC_APP_URL}/settings`
  });

  return NextResponse.json({ url: session.url });
}
```

### One-Time Payment (Tip/Donation)

**Use Case:** Website "Support Us" or in-app tip jar

```typescript
// Create one-time payment checkout
const session = await stripe.checkout.sessions.create({
  mode: 'payment',
  payment_method_types: ['card'],
  line_items: [{
    price: 'price_tip_10', // €10 tip
    quantity: 1
  }],
  success_url: `${baseUrl}/tip/thank-you`,
  cancel_url: `${baseUrl}/tip`,
  submit_type: 'donate',
  invoice_creation: {
    enabled: true
  }
});
```

### React Native Integration (Expo)

```typescript
// hooks/use-stripe.ts
import { useAuth } from '@clerk/clerk-expo';
import * as WebBrowser from 'expo-web-browser';

export function useStripe() {
  const { getToken } = useAuth();

  const startCheckout = async (priceId: string) => {
    const token = await getToken();

    const response = await fetch(`${API_URL}/api/stripe/checkout`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ priceId })
    });

    const { url } = await response.json();

    // Open Stripe Checkout in browser
    const result = await WebBrowser.openAuthSessionAsync(
      url,
      'noblaze://subscription/callback'
    );

    return result;
  };

  const openCustomerPortal = async () => {
    const token = await getToken();

    const response = await fetch(`${API_URL}/api/stripe/portal`, {
      method: 'POST',
      headers: { 'Authorization': `Bearer ${token}` }
    });

    const { url } = await response.json();
    await WebBrowser.openBrowserAsync(url);
  };

  return { startCheckout, openCustomerPortal };
}
```

### Website Pricing Component

```tsx
// components/pricing.tsx
'use client';

import { useState } from 'react';
import { useUser } from '@clerk/nextjs';

const PRICES = {
  monthly: {
    id: 'price_monthly_xxx',
    amount: 3.99,
    interval: 'month'
  },
  annual: {
    id: 'price_annual_xxx',
    amount: 39,
    interval: 'year',
    savings: '18%'
  }
};

export function PricingSection() {
  const { isSignedIn } = useUser();
  const [loading, setLoading] = useState(false);

  const handleSubscribe = async (priceId: string) => {
    setLoading(true);

    if (!isSignedIn) {
      // Redirect to sign up first
      window.location.href = '/sign-up?redirect=/pricing';
      return;
    }

    const response = await fetch('/api/stripe/checkout', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ priceId })
    });

    const { url } = await response.json();
    window.location.href = url;
  };

  return (
    <section className="py-20">
      <h2>7 Tage kostenlos testen</h2>

      <div className="grid grid-cols-2 gap-6">
        {/* Monthly */}
        <div className="card">
          <h3>Monatlich</h3>
          <p className="text-4xl font-bold">€3,99<span>/Monat</span></p>
          <ul>
            <li>✓ 7 Tage kostenlos</li>
            <li>✓ Alle Features</li>
            <li>✓ Jederzeit kündbar</li>
          </ul>
          <button
            onClick={() => handleSubscribe(PRICES.monthly.id)}
            disabled={loading}
          >
            Jetzt starten
          </button>
        </div>

        {/* Annual */}
        <div className="card featured">
          <span className="badge">Spare 18%</span>
          <h3>Jährlich</h3>
          <p className="text-4xl font-bold">€39<span>/Jahr</span></p>
          <p className="text-sm">= €3,25/Monat</p>
          <ul>
            <li>✓ 7 Tage kostenlos</li>
            <li>✓ Alle Features</li>
            <li>✓ Jederzeit kündbar</li>
          </ul>
          <button
            onClick={() => handleSubscribe(PRICES.annual.id)}
            disabled={loading}
          >
            Jetzt starten
          </button>
        </div>
      </div>
    </section>
  );
}
```

### Database Schema Additions

```prisma
model User {
  // ... existing fields
  stripeCustomerId     String?   @unique
  stripeSubscriptionId String?   @unique
  subscriptionStatus   SubscriptionStatus @default(TRIAL)
  subscriptionStartDate DateTime?
  subscriptionEndDate  DateTime?
  trialStartDate       DateTime  @default(now())
  trialEndDate         DateTime?
  payments             PaymentLog[]
}

model PaymentLog {
  id              String   @id @default(cuid())
  userId          String
  user            User     @relation(fields: [userId], references: [id])
  stripeInvoiceId String   @unique
  stripePaymentId String?
  amount          Int      // in cents
  currency        String   @default("eur")
  status          PaymentStatus
  invoiceUrl      String?
  receiptUrl      String?
  createdAt       DateTime @default(now())
}

enum SubscriptionStatus {
  TRIAL
  ACTIVE
  PAST_DUE
  CANCELLED
  EXPIRED
  INCOMPLETE
}

enum PaymentStatus {
  PENDING
  PAID
  FAILED
  REFUNDED
}
```

### Stripe Invoice Configuration

**Stripe Dashboard Settings:**
1. Settings → Billing → Customer emails → Enable invoice emails
2. Settings → Billing → Invoice template → Add NoBlaze logo
3. Settings → Branding → Add company details for invoices

**Invoice Auto-Send:**
Stripe automatically sends invoices to customers when:
- Subscription renews
- One-time payment completes
- Payment method updated

No additional code needed - Stripe handles invoice delivery.
