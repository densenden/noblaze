# Product Roadmap

1. [ ] User Onboarding Flow — Build the 4-screen onboarding sequence: welcome screen, current situation selection (quit/reduce/curious), typical consumption times (morning/afternoon/evening/night/weekend), and priority goals (focus/relaxation/sleep/stress). Store preferences for personalized recommendations. `M`

2. [ ] Database Schema & Seed Data — Create relational database tables for sessions, session_types, languages, session_translations, and user_preferences. Seed with initial session data (20-30 sessions) covering all content categories in German and English. `M`

3. [ ] Session Library UI — Build the Explore/Library screen with tab navigation (Quick <5min, Focus & Energy, Relaxation & Sleep, Mind & Learning, Creativity). Display session cards with title, duration, media type label, and favorite toggle. `M`

4. [ ] Session Player Screen — Implement the session playback screen with video/audio player integration (YouTube embed for MVP, HTML5 audio). Include session header (title, duration, category), "Why this helps" section, and usage hints. `S`

5. [ ] Post-Session Micro-Check — Add post-session feedback flow with mood slider and craving intensity slider. Save responses to user journey data for tracking and future personalization. `S`

6. [ ] Home Screen Dashboard — Create the main home screen with personalized greeting, daily intention message, prominent SOS button, quick-access session cards (3-min reset, 10-min focus, evening routine), and daily summary (sessions completed, mood score). `M`

7. [ ] SOS Craving Flow — Build the complete SOS intervention flow: mood selection screen (stressed/empty/sad/irritable/bored), time availability selection (3min/10min/20+min), and personalized 3-card recommendation view. Each card links to the session player. `M`

8. [ ] Language Toggle & i18n — Implement language switching (German/English) in settings with full UI string localization. Ensure session content loads from correct translation based on user preference. `S`

9. [ ] User Authentication — Add user registration and login with Supabase Auth. Implement persistent sessions, password reset, and secure token management. `M`

10. [ ] Mood & Craving Tracking — Build daily tracking interface for mood (1-10), craving intensity (1-10), and alternative used (text input). Store entries with timestamps for journey visualization. `S`

11. [ ] Journey/Profile Screen — Create the user profile screen with weekly overview visualization (sessions completed, most-used category), streak/consistency indicators (soft, non-punitive), and weekly reflection question prompt. `M`

12. [ ] Settings & Preferences — Build settings screen with language toggle, notification preferences, consumption time preferences (for smart reminders), data/privacy information, and links to professional help resources. `S`

13. [ ] Push Notifications — Implement scheduled notifications based on user's typical consumption times (set during onboarding). Send gentle prompts with quick-access to relevant sessions. `M`

14. [ ] Breathwork Animation Component — Create reusable breath animation component (expanding/contracting circle) with configurable timing patterns (box breathing, 4-7-8, coherent breathing). Use for guided breathing sessions. `S`

15. [ ] Offline Audio Downloads — Enable premium users to download audio sessions for offline use. Implement download management, storage, and offline playback. `M`

16. [ ] Guided Programs — Build structured multi-week programs ("30 Days Clear", "8 Weeks Focus & Sleep") with daily session recommendations, progress tracking, and milestone celebrations. `L`

17. [ ] Extended Statistics Dashboard — Create detailed analytics view for premium users: mood/craving trends over time, session completion patterns, most effective content categories, personal insights. `M`

18. [ ] Content Expansion — Produce and integrate original audio guides and video content. Replace curated YouTube content with owned media for core sessions. `XL`

19. [ ] Subscription System — Implement Stripe integration for NoBlaze Plus (monthly subscription) and Supporter Tier. Handle subscription lifecycle, feature gating, and payment management. `L`

20. [ ] Community Features — Add anonymized community elements: shared milestone celebrations, optional accountability partners, moderated discussion forums (phase 2 scope). `XL`

> Notes
> - Order items by technical dependencies and product architecture
> - Each item should represent an end-to-end (frontend + backend) functional and testable feature
> - Items 1-12 constitute the MVP scope
> - Items 13-17 represent the Plus subscription feature set
> - Items 18-20 are Phase 2/3 expansion features
> - Effort scale: XS (1 day), S (2-3 days), M (1 week), L (2 weeks), XL (3+ weeks)
