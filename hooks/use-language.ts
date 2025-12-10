/**
 * useLanguage Hook
 * Provides language state and switching functionality
 *
 * This hook wraps the LanguageContext for convenient access
 * to language preferences throughout the app.
 *
 * Features:
 * - Get/set current language (de/en)
 * - Persist to AsyncStorage (local)
 * - Sync with Supabase user_preferences.language_preference
 * - Access to i18next translation function
 */

// Re-export from context for convenience
export { useLanguage } from '@/contexts/language-context'
export type { Language } from '@/contexts/language-context'
