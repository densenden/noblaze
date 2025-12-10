# Spec Requirements: NoBlaze MVP

## Initial Description

Building the NoBlaze MVP - a cannabis cessation app focused on providing real-time alternatives during craving moments. The MVP includes:
- 4-screen onboarding flow
- Home screen with SOS button
- SOS craving flow (mood -> time -> recommendations)
- Session player with YouTube embeds
- Explore/Library with 5 category tabs
- Journey/Profile screen with weekly stats
- Settings with language toggle
- Bilingual DE/EN support
- React Native + Expo with Supabase backend

---

## Requirements Discussion

### User Responses

| Question | Answer |
|----------|--------|
| **1. Theme** | Both dark and light themes |
| **2. Content sourcing** | Implement dynamic YouTube research/integration method |
| **3. Authentication** | Clerk (email auth) |
| **4. Mood options** | Add "anxious" to list (6 total: stressed, empty, sad, irritable, bored, anxious) |
| **5. Push notifications** | No reminders for MVP |
| **6. Breathwork tool** | Include - make it graphic, appealing with WebGL |
| **7. Subscription** | **IN SCOPE** - 7-day free trial, €3.99/month, €39/year via Stripe |

---

## Design Specifications

### Extracted from Visual References

**Color Palette:**
- **Background (Dark):** `#000000` or `#0A0A0A` (pure/near black)
- **Background (Light):** `#FFFFFF` or `#F5F5F5`
- **Surface (Dark):** `#1A1A1A` / `#2A2A2A` (card backgrounds)
- **Accent Primary:** `#D4A853` / `#E5B75F` (gold/amber)
- **Accent Secondary:** `#C97B4A` (terracotta/warm orange - subtle)
- **Text Primary:** `#FFFFFF` (dark mode) / `#000000` (light mode)
- **Text Secondary:** `#888888` / `#666666` (muted)
- **Success/Active:** `#4CAF50` (green dot indicators)
- **Border:** `rgba(255,255,255,0.1)` (subtle dividers)

**Typography:**
- **Font Family:** Inter (primary)
- **Weights:** 400 (regular), 500 (medium), 600 (semibold), 700 (bold)
- **Scale:**
  - Display/Hero: 32-40px, bold
  - H1: 28px, semibold
  - H2: 22px, semibold
  - H3: 18px, medium
  - Body: 16px, regular
  - Caption: 14px, regular
  - Small: 12px, regular

**Spacing System (8px base):**
- `xs`: 4px
- `sm`: 8px
- `md`: 16px
- `lg`: 24px
- `xl`: 32px
- `2xl`: 48px
- `3xl`: 64px

**Border Radius:**
- Small (buttons, inputs): 8px
- Medium (cards): 12px
- Large (modals, sheets): 16px
- Full (pills, avatars): 9999px

**UI Patterns from References:**
1. **Navigation:** Horizontal pill-style tabs (HOME | CALENDAR | CLIENTS | STATS pattern)
2. **Cards:** Dark surface with subtle border, generous padding (16-24px)
3. **Profile Layout:** Avatar circle + Name + Tab bar below
4. **Accent Cards:** Gold/amber background for highlighted content
5. **Lists:** Clean rows with icon + text + metadata + arrow
6. **Data Display:** Large numbers, small labels above
7. **Grid Background:** Subtle grid lines (potential WebGL effect)
8. **Buttons:** Primary (gold fill), Secondary (dark fill with border)

**Logo/Brand Mark:** Abstract asterisk/star symbol (✳ style)

---

## Breathwork Animation Specs (WebGL)

**Visual Requirements:**
- Expanding/contracting circular visualization
- Smooth, organic animation (not mechanical)
- Particle effects or flowing gradients
- Responds to breathing phase (inhale/hold/exhale)
- Ambient glow effect
- Dark background with luminous center

**Technical Approach:**
- Three.js or React Three Fiber for WebGL
- Shader-based animations for smoothness
- Configurable timing (4-7-8, box breathing, etc.)
- Audio sync capability (optional beeps/tones)

**Animation States:**
1. **Inhale:** Circle expands, particles flow inward, brightness increases
2. **Hold:** Gentle pulse, particles orbit, steady glow
3. **Exhale:** Circle contracts, particles disperse outward, brightness fades
4. **Rest:** Minimal movement, subtle ambient motion

---

## Subscription Model (IN SCOPE)

**Pricing:**
- **Free Trial:** 7 days **full access to all features**
- **Monthly:** €3.99/month
- **Annual:** €39/year (save ~18%)

**Model: Trial → Paid (not freemium)**
- Day 1-7: Full access, no restrictions
- Day 8+: Paywall - must subscribe to continue

**Integration:**
- Stripe for payment processing
- Clerk for auth (user management)
- Webhook handling for subscription events
- Trial tracking (start date stored on user record)

**Paywall Placement:**
- After 7-day trial expires
- Shown when user tries to access any feature post-trial
- Clear messaging: "Your 7-day trial has ended"

**Trial Period Access:**
| Feature | Trial (Day 1-7) | Expired (No Sub) | Subscribed |
|---------|-----------------|------------------|------------|
| SOS Button | ✅ | ❌ | ✅ |
| All sessions (20-30) | ✅ | ❌ | ✅ |
| Breathwork WebGL tool | ✅ | ❌ | ✅ |
| Full tracking/journey | ✅ | ❌ | ✅ |
| Language toggle | ✅ | ❌ | ✅ |
| Explore/Library | ✅ | ❌ | ✅ |

---

## Updated MVP Scope

### IN SCOPE ✅
1. Onboarding flow (4 screens)
2. Home screen with SOS button
3. SOS craving flow (6 moods → time → recommendations)
4. Session player (YouTube dynamic integration)
5. Explore/Library (5 category tabs)
6. Journey/Profile (weekly stats)
7. Settings (language toggle DE/EN)
8. Database schema (sessions, translations, users, tracking)
9. Clerk authentication (email)
10. Dark + Light theme
11. **Breathwork WebGL animation tool**
12. **Stripe subscription (7-day trial, €3.99/mo, €39/yr)**
13. Bilingual content (DE/EN)

### OUT OF SCOPE ❌
- Push notifications / reminders
- Offline downloads
- Multi-week guided programs
- Community features
- Original video content production
- Extended/advanced statistics

---

## Visual Assets

**7 reference files in `/planning/visuals/`:**
1. `videoframe_4766.png` - Dark calendar UI, gold accent, pill tabs
2. `videoframe_10148.png` - Profile with gold card, asset display
3. `videoframe_14353.png` - Data grid, gold buttons, form inputs
4. `original-a236d3c88731da295d052188b00a8308.webp` - 3-screen comparison, tabs, lists
5. `original-54f22d560269f66d730b0849bb014b28.webp` - Profile variations, overview/info tabs
6. `videoframe_4958.png` - Zand brand moodboard, orange/terracotta, cards
7. `videoframe_3120.png` - Zand brand continued, warm tones

**Design Direction Summary:**
- Minimal, premium aesthetic
- Dark-first with light mode support
- Gold/amber as primary accent (not orange)
- Clean typography hierarchy
- Generous whitespace
- Card-based layouts
- Subtle borders and shadows
- WebGL for breathwork (graphic, appealing)

