# Tech Stack

## Overview

NoBlaze is a cross-platform mobile and web application built with React Native (Expo) for mobile and a shared codebase approach for web. The architecture prioritizes code reuse, rapid development, and a consistent user experience across platforms.

## Frontend

### Mobile Application
- **Framework:** React Native with Expo SDK
- **Platforms:** iOS and Android from single codebase
- **Navigation:** Expo Router (file-based routing)

### Web Application
- **Framework:** Next.js 14+ (App Router) with react-native-web for component sharing
- **Alternative:** Expo Web for maximum code reuse with mobile

### UI & Styling
- **CSS Framework:** Tailwind CSS with CSS variables for theming (web), NativeWind (React Native)
- **UI Components:** Custom components following "Vibe Coding" principles, inspired by shadcn/ui patterns
- **Typography:** Inter (primary sans-serif), system fonts as fallback
- **Design System:**
  - Light and dark theme support
  - Minimalist, lifestyle-oriented aesthetic
  - Smooth animations with cubic-bezier transitions
  - Border radius: 0.75rem default

### State Management
- **Local State:** React Context for app-wide state (language, theme, user preferences)
- **Server State:** TanStack Query for data fetching, caching, and synchronization
- **Complex State:** Zustand for complex client-side state if needed

### Media Playback
- **Video:** expo-av (React Native), HTML5 video / YouTube embed (web)
- **Audio:** expo-av (React Native), HTML5 audio (web)
- **Animations:** React Native Reanimated for breath animations and UI transitions

## Backend & Database

### Database
- **Primary:** PostgreSQL via Supabase
- **ORM:** Prisma for type-safe database access
- **Schema Design:** Relational tables for sessions, translations, user data, and tracking

### Backend Services
- **BaaS:** Supabase (database, authentication, storage, realtime)
- **API Layer:** Supabase client libraries (direct database access with Row Level Security)
- **Custom API:** Next.js API routes for complex business logic if needed

### Authentication
- **Provider:** Supabase Auth
- **Methods:** Email/password, magic link, social providers (optional)
- **Session Management:** Supabase session handling with secure token refresh

### Storage
- **Media Assets:** Supabase Storage for audio files, thumbnails
- **User Data:** PostgreSQL via Supabase
- **Offline Storage:** AsyncStorage (React Native), localStorage (web)

## Third-Party Integrations

### Payments
- **Provider:** Stripe
- **Integration:** Stripe Elements (web), Stripe React Native SDK (mobile)
- **Features:** Subscription management, payment intents, customer portal

### Push Notifications
- **Service:** Expo Push Notifications
- **Scheduling:** Server-side scheduling via Supabase Edge Functions or external service

### Analytics
- **Primary:** Vercel Analytics (web), Expo Analytics
- **Optional:** Google Analytics for cross-platform insights

### Content Delivery
- **MVP Phase:** YouTube embeds for video content
- **Production Phase:** Self-hosted video via Supabase Storage or dedicated CDN

## Development Tools

### Language & Runtime
- **Language:** TypeScript (strict mode)
- **Runtime:** Node.js 20+
- **Package Manager:** npm (preferred)

### Code Quality
- **Linting:** ESLint with TypeScript rules
- **Formatting:** Prettier (2-space indentation, single quotes, no semicolons, trailing commas)
- **Type Checking:** TypeScript strict mode, tsc --noEmit in CI

### Testing
- **Unit Tests:** Vitest
- **E2E Tests:** Playwright (web), Detox (mobile, if needed)
- **Test Strategy:** Unit tests for utilities and hooks, e2e tests for critical user flows (onboarding, SOS flow, session playback)

### Version Control
- **Platform:** GitHub
- **Branching:** Feature branches from main (feature/*, fix/*)
- **Commit Style:** Short, imperative messages listing all changes

## Deployment & Infrastructure

### Hosting
- **Web:** Vercel (Next.js deployment)
- **Mobile:** Expo Application Services (EAS) for builds and submissions
- **Database:** Supabase managed PostgreSQL

### CI/CD
- **Platform:** GitHub Actions
- **Web Pipeline:** Lint, type-check, test, deploy to Vercel
- **Mobile Pipeline:** Lint, type-check, test, EAS build, TestFlight/Play Store submission

### Environment Management
- **Local:** .env.local (gitignored)
- **Production:** Vercel environment variables, Supabase secrets
- **Template:** .env.example with placeholder values

### Monitoring
- **Web:** Vercel monitoring, Vercel Analytics
- **Error Tracking:** Sentry (when needed)
- **Database:** Supabase dashboard metrics

## Architecture Decisions

### Code Sharing Strategy
- Shared business logic, hooks, and utilities between mobile and web
- Platform-specific components where needed (navigation, native features)
- Shared TypeScript types and API interfaces

### Internationalization
- Database-driven translations for content (session_translations table)
- react-i18next or similar for UI strings
- Language preference stored in user settings and persisted

### Offline Support
- Downloaded audio sessions stored locally (premium feature)
- Offline-first tracking with sync when online
- Graceful degradation when network unavailable

### Security
- Row Level Security (RLS) on all Supabase tables
- Server-side validation for all user input
- Secure authentication token handling
- No sensitive data in client-side storage
