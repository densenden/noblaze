# NoBlaze

![React Native](https://img.shields.io/badge/React_Native-Expo-blue?logo=expo)
![Next.js](https://img.shields.io/badge/Next.js-15-black?logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5.3-blue?logo=typescript)
![License](https://img.shields.io/badge/License-Proprietary-red)
![Tests](https://img.shields.io/badge/Tests-233_passing-brightgreen)

**Quit weed. Find clarity.**

NoBlaze is a cannabis cessation app that gives you real alternatives in the moments that matter. When cravings hit, get instant access to breathwork, movement, and mindset tools — not lectures.

---

## What It Does

- **SOS Button** — Tap when cravings hit, get personalized recommendations in seconds
- **Breathwork Tools** — Interactive breathing exercises with visual guides
- **Curated Sessions** — Yoga, meditation, and mindset content (3-20 min)
- **Mood Tracking** — Simple daily check-ins without shame
- **Bilingual** — Full German and English support

## Screenshots

*Coming soon — see `/app-store-assets/screenshots/` for checklist*

---

## Tech Stack

| Layer | Technology |
|-------|------------|
| Mobile App | React Native + Expo |
| Landing Page | Next.js 15 |
| Styling | NativeWind (Tailwind) |
| Database | Supabase + Prisma |
| Auth | Clerk |
| Payments | Stripe |
| Email | Resend |

---

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn
- Expo CLI (`npm install -g expo-cli`)

### Installation

```bash
# Clone the repo
git clone https://github.com/densenden/noblaze.git
cd noblaze

# Install dependencies
npm install

# Copy environment file
cp .env.example .env
# Fill in your API keys

# Start the app
npx expo start
```

### Environment Variables

See `.env.example` for required variables:
- Clerk (authentication)
- Supabase (database)
- Stripe (payments)
- Resend (email)

---

## Project Structure

```
noblaze/
├── app/                    # Expo Router screens
│   ├── (auth)/            # Sign in, sign up, reset
│   ├── (onboarding)/      # Welcome flow
│   ├── (sos)/             # Craving intervention flow
│   └── session/           # Content player
├── components/            # Reusable UI components
├── contexts/              # React contexts (theme, language, etc.)
├── hooks/                 # Custom hooks
├── lib/                   # Utilities (auth, email, stripe)
├── locales/               # i18n translations (de, en)
├── prisma/                # Database schema & migrations
├── tests/                 # Vitest test suites
└── website/               # Next.js landing page
```

---

## Running Tests

```bash
# Run all tests
npm test

# Run with coverage
npm run test:coverage
```

---

## Landing Page

The marketing website is in `/website`:

```bash
cd website
npm install
npm run dev
```

---

## Deployment

### Mobile App (iOS/Android)
```bash
# Build for iOS
eas build --platform ios --profile production

# Build for Android
eas build --platform android --profile production
```

See `/app-store-assets/` for submission guides and checklists.

### Website
Deploy `/website` to Vercel:
```bash
cd website
npx vercel
```

---

## Design System

| Element | Value |
|---------|-------|
| Primary Font | Inter |
| Background | #0A0A0A (Void Black) |
| Accent | #D4A853 (Warm Gold) |
| Border Radius | 8-16px |
| Spacing Base | 8px |

Dark mode by default. Light mode available.

---

## Contributing

This is currently a private project. For inquiries, contact the maintainer.

---

## License

Proprietary. All rights reserved.

---

**Built by [Studio Sen](https://studiosen.de)**
