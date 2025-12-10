-- NoBlaze MVP Initial Migration
-- Database: PostgreSQL (Supabase)
-- Created: 2024-12-08

-- ============================================
-- ENUMS
-- ============================================

-- User subscription status
CREATE TYPE "SubscriptionStatus" AS ENUM ('TRIAL', 'ACTIVE', 'CANCELLED', 'EXPIRED');

-- User onboarding situation
CREATE TYPE "UserSituation" AS ENUM ('QUIT', 'REDUCE', 'CURIOUS');

-- Session category types
CREATE TYPE "SessionTypeKey" AS ENUM ('YOGA', 'BREATH', 'MIND', 'SLEEP', 'CREATE');

-- Media format for sessions
CREATE TYPE "MediaType" AS ENUM ('VIDEO', 'AUDIO', 'TEXT');

-- ============================================
-- TABLES
-- ============================================

-- User accounts synced from Clerk authentication
CREATE TABLE "users" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "email" VARCHAR(255) NOT NULL,
    "clerk_id" VARCHAR(255),
    "trial_start_date" TIMESTAMPTZ(6),
    "subscription_status" "SubscriptionStatus" NOT NULL DEFAULT 'TRIAL',
    "subscription_end_date" TIMESTAMPTZ(6),
    "language_preference" VARCHAR(5) NOT NULL DEFAULT 'de',
    "theme_preference" VARCHAR(10) NOT NULL DEFAULT 'dark',
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT now(),
    "updated_at" TIMESTAMPTZ(6) NOT NULL DEFAULT now(),

    CONSTRAINT "users_pkey" PRIMARY KEY ("id")
);

-- User onboarding preferences and personalization settings
CREATE TABLE "user_preferences" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "user_id" UUID NOT NULL,
    "situation" "UserSituation" NOT NULL DEFAULT 'QUIT',
    "consumption_times" TEXT[] DEFAULT '{}',
    "priority_goals" TEXT[] DEFAULT '{}',
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT now(),
    "updated_at" TIMESTAMPTZ(6) NOT NULL DEFAULT now(),

    CONSTRAINT "user_preferences_pkey" PRIMARY KEY ("id")
);

-- Supported languages for content translations
CREATE TABLE "languages" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "code" VARCHAR(5) NOT NULL,
    "name" VARCHAR(50) NOT NULL,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT now(),

    CONSTRAINT "languages_pkey" PRIMARY KEY ("id")
);

-- Categories for session content
CREATE TABLE "session_types" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "key" "SessionTypeKey" NOT NULL,
    "name" VARCHAR(50) NOT NULL,
    "icon" VARCHAR(50),
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT now(),

    CONSTRAINT "session_types_pkey" PRIMARY KEY ("id")
);

-- Yoga, breathwork, mindset, sleep, and creativity sessions
CREATE TABLE "sessions" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "type_id" UUID NOT NULL,
    "duration_minutes" INTEGER NOT NULL,
    "difficulty" SMALLINT NOT NULL DEFAULT 1,
    "media_type" "MediaType" NOT NULL DEFAULT 'VIDEO',
    "media_url" TEXT NOT NULL,
    "thumbnail_url" TEXT,
    "is_sos" BOOLEAN NOT NULL DEFAULT false,
    "tags" TEXT[] DEFAULT '{}',
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT now(),
    "updated_at" TIMESTAMPTZ(6) NOT NULL DEFAULT now(),

    CONSTRAINT "sessions_pkey" PRIMARY KEY ("id")
);

-- Bilingual content for sessions (DE/EN)
CREATE TABLE "session_translations" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "session_id" UUID NOT NULL,
    "language_id" UUID NOT NULL,
    "title" VARCHAR(200) NOT NULL,
    "short_description" VARCHAR(500) NOT NULL,
    "long_description" TEXT,
    "why_it_helps" TEXT[] DEFAULT '{}',
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT now(),
    "updated_at" TIMESTAMPTZ(6) NOT NULL DEFAULT now(),

    CONSTRAINT "session_translations_pkey" PRIMARY KEY ("id")
);

-- Completed session records with mood/craving tracking
CREATE TABLE "user_sessions" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "user_id" UUID NOT NULL,
    "session_id" UUID NOT NULL,
    "mood_before" SMALLINT,
    "mood_after" SMALLINT,
    "craving_before" SMALLINT,
    "craving_after" SMALLINT,
    "completed_at" TIMESTAMPTZ(6) NOT NULL DEFAULT now(),

    CONSTRAINT "user_sessions_pkey" PRIMARY KEY ("id")
);

-- User favorite sessions for quick access
CREATE TABLE "user_favorites" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "user_id" UUID NOT NULL,
    "session_id" UUID NOT NULL,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT now(),

    CONSTRAINT "user_favorites_pkey" PRIMARY KEY ("id")
);

-- Weekly reflection entries from users
CREATE TABLE "user_reflections" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "user_id" UUID NOT NULL,
    "week_start" DATE NOT NULL,
    "reflection_text" TEXT NOT NULL,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT now(),
    "updated_at" TIMESTAMPTZ(6) NOT NULL DEFAULT now(),

    CONSTRAINT "user_reflections_pkey" PRIMARY KEY ("id")
);

-- ============================================
-- UNIQUE CONSTRAINTS
-- ============================================

ALTER TABLE "users" ADD CONSTRAINT "users_email_key" UNIQUE ("email");
ALTER TABLE "users" ADD CONSTRAINT "users_clerk_id_key" UNIQUE ("clerk_id");
ALTER TABLE "user_preferences" ADD CONSTRAINT "user_preferences_user_id_key" UNIQUE ("user_id");
ALTER TABLE "languages" ADD CONSTRAINT "languages_code_key" UNIQUE ("code");
ALTER TABLE "session_types" ADD CONSTRAINT "session_types_key_key" UNIQUE ("key");
ALTER TABLE "session_translations" ADD CONSTRAINT "session_translations_session_id_language_id_key" UNIQUE ("session_id", "language_id");
ALTER TABLE "user_favorites" ADD CONSTRAINT "user_favorites_user_id_session_id_key" UNIQUE ("user_id", "session_id");
ALTER TABLE "user_reflections" ADD CONSTRAINT "user_reflections_user_id_week_start_key" UNIQUE ("user_id", "week_start");

-- ============================================
-- FOREIGN KEYS
-- ============================================

ALTER TABLE "user_preferences" ADD CONSTRAINT "user_preferences_user_id_fkey"
    FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE "sessions" ADD CONSTRAINT "sessions_type_id_fkey"
    FOREIGN KEY ("type_id") REFERENCES "session_types"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

ALTER TABLE "session_translations" ADD CONSTRAINT "session_translations_session_id_fkey"
    FOREIGN KEY ("session_id") REFERENCES "sessions"("id") ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE "session_translations" ADD CONSTRAINT "session_translations_language_id_fkey"
    FOREIGN KEY ("language_id") REFERENCES "languages"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

ALTER TABLE "user_sessions" ADD CONSTRAINT "user_sessions_user_id_fkey"
    FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE "user_sessions" ADD CONSTRAINT "user_sessions_session_id_fkey"
    FOREIGN KEY ("session_id") REFERENCES "sessions"("id") ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE "user_favorites" ADD CONSTRAINT "user_favorites_user_id_fkey"
    FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE "user_favorites" ADD CONSTRAINT "user_favorites_session_id_fkey"
    FOREIGN KEY ("session_id") REFERENCES "sessions"("id") ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE "user_reflections" ADD CONSTRAINT "user_reflections_user_id_fkey"
    FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- ============================================
-- INDEXES
-- ============================================

CREATE INDEX "users_clerk_id_idx" ON "users"("clerk_id");
CREATE INDEX "users_email_idx" ON "users"("email");
CREATE INDEX "sessions_type_id_idx" ON "sessions"("type_id");
CREATE INDEX "sessions_is_sos_idx" ON "sessions"("is_sos");
CREATE INDEX "sessions_duration_minutes_idx" ON "sessions"("duration_minutes");
CREATE INDEX "session_translations_language_id_idx" ON "session_translations"("language_id");
CREATE INDEX "user_sessions_user_id_idx" ON "user_sessions"("user_id");
CREATE INDEX "user_sessions_session_id_idx" ON "user_sessions"("session_id");
CREATE INDEX "user_sessions_completed_at_idx" ON "user_sessions"("completed_at");
CREATE INDEX "user_favorites_user_id_idx" ON "user_favorites"("user_id");
CREATE INDEX "user_reflections_user_id_idx" ON "user_reflections"("user_id");
CREATE INDEX "user_reflections_week_start_idx" ON "user_reflections"("week_start");

-- ============================================
-- UPDATED_AT TRIGGER FUNCTION
-- ============================================

CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = now();
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Apply trigger to tables with updated_at
CREATE TRIGGER update_users_updated_at BEFORE UPDATE ON "users"
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_user_preferences_updated_at BEFORE UPDATE ON "user_preferences"
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_sessions_updated_at BEFORE UPDATE ON "sessions"
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_session_translations_updated_at BEFORE UPDATE ON "session_translations"
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_user_reflections_updated_at BEFORE UPDATE ON "user_reflections"
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
