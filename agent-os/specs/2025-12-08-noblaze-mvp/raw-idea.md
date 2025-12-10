# NoBlaze MVP - Raw Idea

## Overview
A simple, focused cannabis cessation app with deep content. Core features for MVP.

## Tech Stack
- React Native + Expo
- Supabase (Database)
- Bilingual: DE/EN

## Core Features

### 1. Onboarding Flow
4 screens:
- **Welcome** - Introduction to NoBlaze
- **Situation** - quit/reduce/curious
- **Typical consumption times** - morning/afternoon/evening/night/weekends
- **Priorities** - focus/relaxation/sleep/stress management

### 2. Home Screen
- Personal greeting
- Large SOS button: "Ich habe gerade Lust zu kiffen"
- Quick access shortcuts:
  - 3-min reset
  - 10-min focus flow
  - Evening routine
- Daily summary (sessions completed, mood)

### 3. SOS Craving Flow
- **Mood selection**: stressed/empty/sad/irritated/bored
- **Time available**: 3/10/20+ min
- **Output**: 3 personalized session recommendations

### 4. Session Player
- Video/audio player with YouTube embeds for MVP
- Session info: "Why it helps" (bullet points)
- Post-session micro-check:
  - Mood slider (1-10)
  - Craving slider (1-10)

### 5. Explore/Library
Tabs:
- Quick (<5min)
- Focus & Energy
- Relaxation & Sleep
- Mind & Learning
- Creativity

Session cards display:
- Name
- Duration
- Type label (Video/Audio/Guide)
- Favorite star

### 6. Journey/Profile
- Weekly overview visualization
- Session count
- Most-used category
- Reflection question: "Was hat dir diese Woche am meisten geholfen?"

### 7. Settings
- Language toggle (Deutsch/English)
- Data information
- Optional: Professional help links

### 8. Database Schema
Core tables:
- `languages` (id, code, name)
- `session_types` (id, key: YOGA, BREATH, MIND, SLEEP, CREATE)
- `sessions` (id, type_id, duration_minutes, difficulty, media_type, media_url, thumbnail_url, is_sos, tags)
- `session_translations` (id, session_id, language_id, title, short_description, long_description, why_it_helps)
- `user_preferences` (consumption patterns, priorities)
- `tracking_data` (mood, craving levels, sessions completed)

## Content Categories

### Yoga & Movement
- Quick Flows (<7 min)
- Focus Flows (10-15 min)
- Yin/Rest (10-20 min)

### Breathwork
- Box Breathing
- 4-7-8 Technique
- Kapalabhati Light
- Coherent Breathing
- Power Breaths (Wim Hof inspired)

### Mindset & Psychology
- Mini-lessons (brain after quitting, understanding cravings)
- CBT-Light (thought pattern recognition, reframes)
- Identity work (positive statements)

### Creativity & Flow
- Micro-creativity sessions (5-10 min)
- Brain dump prompts
- Photo/sketch challenges

### Sleep & Evening Rituals
- Sleep breathwork (8-15 min)
- Body scan (10 min)
- Day release routine (3 questions)

## MVP Goal
Simple app with rich, curated content: 20-30 sessions covering all categories above.

## Tone & Copy
- Direct, friendly, non-preachy
- Focus on empowerment and self-efficacy
- Respect for user's journey
- Zero stigmatization

## Business Model (Future)
- Freemium: Core features free
- NoBlaze Plus (4.99-7.99 EUR/month): Programs, offline audio, deep stats
- Supporter Tier (12.99 EUR/month): Funds free access for others
