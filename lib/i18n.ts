import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'

import de from '@/locales/de.json'
import en from '@/locales/en.json'

/**
 * i18n configuration for NoBlaze
 * Supports German (DE) and English (EN)
 *
 * Default language: German (de)
 * Fallback language: English (en)
 *
 * Usage with useTranslation hook:
 * const { t } = useTranslation()
 * t('onboarding.welcome.title') // "Willkommen bei NoBlaze" or "Welcome to NoBlaze"
 *
 * Usage with interpolation:
 * t('home.greeting', { name: 'Denis' }) // "Hi Denis"
 */

const resources = {
  de: { translation: de },
  en: { translation: en },
}

/**
 * Supported languages in the app
 */
export const SUPPORTED_LANGUAGES = ['de', 'en'] as const
export type SupportedLanguage = (typeof SUPPORTED_LANGUAGES)[number]

/**
 * Default language for the app
 */
export const DEFAULT_LANGUAGE: SupportedLanguage = 'de'

/**
 * Check if a language is supported
 */
export function isSupportedLanguage(lang: string): lang is SupportedLanguage {
  return SUPPORTED_LANGUAGES.includes(lang as SupportedLanguage)
}

/**
 * Get language display name
 */
export function getLanguageDisplayName(lang: SupportedLanguage): string {
  const displayNames: Record<SupportedLanguage, string> = {
    de: 'Deutsch',
    en: 'English',
  }
  return displayNames[lang]
}

i18n.use(initReactI18next).init({
  resources,
  lng: DEFAULT_LANGUAGE,
  fallbackLng: 'en',
  interpolation: {
    escapeValue: false, // React already escapes values
  },
  compatibilityJSON: 'v4', // For React Native compatibility
  react: {
    useSuspense: false, // Disable suspense for React Native
  },
})

export default i18n
