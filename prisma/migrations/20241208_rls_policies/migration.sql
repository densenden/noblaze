-- NoBlaze MVP Row Level Security (RLS) Policies
-- Database: PostgreSQL (Supabase)
-- Created: 2024-12-08
--
-- These policies ensure:
-- 1. Users can only read/write their own data
-- 2. Sessions and translations are readable by all authenticated users
-- 3. Admin-only write access to sessions

-- ============================================
-- ENABLE RLS ON ALL TABLES
-- ============================================

ALTER TABLE "users" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "user_preferences" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "languages" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "session_types" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "sessions" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "session_translations" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "user_sessions" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "user_favorites" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "user_reflections" ENABLE ROW LEVEL SECURITY;

-- ============================================
-- HELPER FUNCTIONS
-- ============================================

-- Function to get current user ID from JWT claims
CREATE OR REPLACE FUNCTION auth.user_id()
RETURNS UUID AS $$
  SELECT COALESCE(
    (current_setting('request.jwt.claims', true)::json->>'sub')::uuid,
    (current_setting('request.jwt.claim.sub', true))::uuid
  );
$$ LANGUAGE SQL STABLE;

-- Function to check if current user is admin
CREATE OR REPLACE FUNCTION auth.is_admin()
RETURNS BOOLEAN AS $$
  SELECT COALESCE(
    (current_setting('request.jwt.claims', true)::json->>'role') = 'admin',
    false
  );
$$ LANGUAGE SQL STABLE;

-- ============================================
-- USERS TABLE POLICIES
-- ============================================

-- Users can read their own record
CREATE POLICY "users_select_own" ON "users"
    FOR SELECT
    USING (id = auth.user_id());

-- Users can update their own record
CREATE POLICY "users_update_own" ON "users"
    FOR UPDATE
    USING (id = auth.user_id())
    WITH CHECK (id = auth.user_id());

-- Allow insert during registration (service role or authenticated)
CREATE POLICY "users_insert" ON "users"
    FOR INSERT
    WITH CHECK (true);

-- ============================================
-- USER_PREFERENCES TABLE POLICIES
-- ============================================

-- Users can read their own preferences
CREATE POLICY "user_preferences_select_own" ON "user_preferences"
    FOR SELECT
    USING (user_id = auth.user_id());

-- Users can insert their own preferences
CREATE POLICY "user_preferences_insert_own" ON "user_preferences"
    FOR INSERT
    WITH CHECK (user_id = auth.user_id());

-- Users can update their own preferences
CREATE POLICY "user_preferences_update_own" ON "user_preferences"
    FOR UPDATE
    USING (user_id = auth.user_id())
    WITH CHECK (user_id = auth.user_id());

-- ============================================
-- LANGUAGES TABLE POLICIES
-- ============================================

-- All authenticated users can read languages
CREATE POLICY "languages_select_all" ON "languages"
    FOR SELECT
    USING (true);

-- Only admins can modify languages
CREATE POLICY "languages_admin_all" ON "languages"
    FOR ALL
    USING (auth.is_admin())
    WITH CHECK (auth.is_admin());

-- ============================================
-- SESSION_TYPES TABLE POLICIES
-- ============================================

-- All authenticated users can read session types
CREATE POLICY "session_types_select_all" ON "session_types"
    FOR SELECT
    USING (true);

-- Only admins can modify session types
CREATE POLICY "session_types_admin_all" ON "session_types"
    FOR ALL
    USING (auth.is_admin())
    WITH CHECK (auth.is_admin());

-- ============================================
-- SESSIONS TABLE POLICIES
-- ============================================

-- All authenticated users can read sessions
CREATE POLICY "sessions_select_all" ON "sessions"
    FOR SELECT
    USING (true);

-- Only admins can insert sessions
CREATE POLICY "sessions_admin_insert" ON "sessions"
    FOR INSERT
    WITH CHECK (auth.is_admin());

-- Only admins can update sessions
CREATE POLICY "sessions_admin_update" ON "sessions"
    FOR UPDATE
    USING (auth.is_admin())
    WITH CHECK (auth.is_admin());

-- Only admins can delete sessions
CREATE POLICY "sessions_admin_delete" ON "sessions"
    FOR DELETE
    USING (auth.is_admin());

-- ============================================
-- SESSION_TRANSLATIONS TABLE POLICIES
-- ============================================

-- All authenticated users can read translations
CREATE POLICY "session_translations_select_all" ON "session_translations"
    FOR SELECT
    USING (true);

-- Only admins can insert translations
CREATE POLICY "session_translations_admin_insert" ON "session_translations"
    FOR INSERT
    WITH CHECK (auth.is_admin());

-- Only admins can update translations
CREATE POLICY "session_translations_admin_update" ON "session_translations"
    FOR UPDATE
    USING (auth.is_admin())
    WITH CHECK (auth.is_admin());

-- Only admins can delete translations
CREATE POLICY "session_translations_admin_delete" ON "session_translations"
    FOR DELETE
    USING (auth.is_admin());

-- ============================================
-- USER_SESSIONS TABLE POLICIES
-- ============================================

-- Users can read their own session history
CREATE POLICY "user_sessions_select_own" ON "user_sessions"
    FOR SELECT
    USING (user_id = auth.user_id());

-- Users can insert their own session records
CREATE POLICY "user_sessions_insert_own" ON "user_sessions"
    FOR INSERT
    WITH CHECK (user_id = auth.user_id());

-- Users can update their own session records
CREATE POLICY "user_sessions_update_own" ON "user_sessions"
    FOR UPDATE
    USING (user_id = auth.user_id())
    WITH CHECK (user_id = auth.user_id());

-- ============================================
-- USER_FAVORITES TABLE POLICIES
-- ============================================

-- Users can read their own favorites
CREATE POLICY "user_favorites_select_own" ON "user_favorites"
    FOR SELECT
    USING (user_id = auth.user_id());

-- Users can insert their own favorites
CREATE POLICY "user_favorites_insert_own" ON "user_favorites"
    FOR INSERT
    WITH CHECK (user_id = auth.user_id());

-- Users can delete their own favorites
CREATE POLICY "user_favorites_delete_own" ON "user_favorites"
    FOR DELETE
    USING (user_id = auth.user_id());

-- ============================================
-- USER_REFLECTIONS TABLE POLICIES
-- ============================================

-- Users can read their own reflections
CREATE POLICY "user_reflections_select_own" ON "user_reflections"
    FOR SELECT
    USING (user_id = auth.user_id());

-- Users can insert their own reflections
CREATE POLICY "user_reflections_insert_own" ON "user_reflections"
    FOR INSERT
    WITH CHECK (user_id = auth.user_id());

-- Users can update their own reflections
CREATE POLICY "user_reflections_update_own" ON "user_reflections"
    FOR UPDATE
    USING (user_id = auth.user_id())
    WITH CHECK (user_id = auth.user_id());

-- ============================================
-- GRANT PERMISSIONS
-- ============================================

-- Grant usage on schema
GRANT USAGE ON SCHEMA public TO authenticated;
GRANT USAGE ON SCHEMA public TO anon;

-- Grant select on reference tables to anon for public content
GRANT SELECT ON "languages" TO anon;
GRANT SELECT ON "session_types" TO anon;
GRANT SELECT ON "sessions" TO anon;
GRANT SELECT ON "session_translations" TO anon;

-- Grant all operations on user-owned tables to authenticated users
GRANT ALL ON "users" TO authenticated;
GRANT ALL ON "user_preferences" TO authenticated;
GRANT ALL ON "user_sessions" TO authenticated;
GRANT ALL ON "user_favorites" TO authenticated;
GRANT ALL ON "user_reflections" TO authenticated;

-- Grant select on reference tables to authenticated users
GRANT SELECT ON "languages" TO authenticated;
GRANT SELECT ON "session_types" TO authenticated;
GRANT SELECT ON "sessions" TO authenticated;
GRANT SELECT ON "session_translations" TO authenticated;
