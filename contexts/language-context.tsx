/**
 * Language Context
 * Provides language state and toggle functionality across the app
 * Integrates with react-i18next for translations and Supabase for persistence
 */

import React, { createContext, useContext, useEffect, useState, useCallback } from 'react'
import AsyncStorage from '@react-native-async-storage/async-storage'
import { useTranslation } from 'react-i18next'
import { supabase } from '@/lib/supabase'

export type Language = 'de' | 'en'

export const LANGUAGE_STORAGE_KEY = 'language-preference'
export const DEFAULT_LANGUAGE: Language = 'de'

const SUPPORTED_LANGUAGES: readonly Language[] = ['de', 'en'] as const

interface LanguageContextValue {
  /** Current active language */
  language: Language
  /** Set language (de or en) */
  setLanguage: (lang: Language) => Promise<void>
  /** Toggle between de and en */
  toggleLanguage: () => Promise<void>
  /** List of supported languages */
  supportedLanguages: readonly Language[]
  /** Loading state while initializing from storage */
  isLoading: boolean
  /** Get translated text using i18next */
  t: (key: string, options?: Record<string, unknown>) => string
}

const LanguageContext = createContext<LanguageContextValue | undefined>(undefined)

interface LanguageProviderProps {
  children: React.ReactNode
  /** Optional user ID for syncing with Supabase */
  userId?: string | null
}

export function LanguageProvider({ children, userId }: LanguageProviderProps) {
  const { i18n, t } = useTranslation()
  const [language, setLanguageState] = useState<Language>(DEFAULT_LANGUAGE)
  const [isLoading, setIsLoading] = useState(true)

  // Load saved language preference on mount
  useEffect(() => {
    const loadLanguagePreference = async () => {
      try {
        // First try to load from AsyncStorage (faster, local)
        const savedLanguage = await AsyncStorage.getItem(LANGUAGE_STORAGE_KEY)

        if (savedLanguage && SUPPORTED_LANGUAGES.includes(savedLanguage as Language)) {
          const lang = savedLanguage as Language
          setLanguageState(lang)
          await i18n.changeLanguage(lang)
        } else if (userId) {
          // If no local storage, try to fetch from Supabase
          const { data, error } = await supabase
            .from('users')
            .select('language_preference')
            .eq('id', userId)
            .single()

          if (!error && data?.language_preference) {
            const lang = data.language_preference as Language
            if (SUPPORTED_LANGUAGES.includes(lang)) {
              setLanguageState(lang)
              await i18n.changeLanguage(lang)
              // Sync to local storage
              await AsyncStorage.setItem(LANGUAGE_STORAGE_KEY, lang)
            }
          }
        }
      } catch (error) {
        console.warn('Failed to load language preference:', error)
      } finally {
        setIsLoading(false)
      }
    }

    loadLanguagePreference()
  }, [userId, i18n])

  // Set language and persist to storage and Supabase
  const setLanguage = useCallback(
    async (lang: Language) => {
      if (!SUPPORTED_LANGUAGES.includes(lang)) {
        console.warn(`Unsupported language: ${lang}`)
        return
      }

      try {
        // Update i18n
        await i18n.changeLanguage(lang)
        setLanguageState(lang)

        // Persist to AsyncStorage
        await AsyncStorage.setItem(LANGUAGE_STORAGE_KEY, lang)

        // Sync to Supabase if user is logged in
        if (userId) {
          const { error } = await supabase
            .from('users')
            .update({ language_preference: lang })
            .eq('id', userId)

          if (error) {
            console.warn('Failed to sync language preference to Supabase:', error)
          }
        }
      } catch (error) {
        console.warn('Failed to set language:', error)
      }
    },
    [i18n, userId]
  )

  // Toggle between German and English
  const toggleLanguage = useCallback(async () => {
    const newLanguage: Language = language === 'de' ? 'en' : 'de'
    await setLanguage(newLanguage)
  }, [language, setLanguage])

  const value: LanguageContextValue = {
    language,
    setLanguage,
    toggleLanguage,
    supportedLanguages: SUPPORTED_LANGUAGES,
    isLoading,
    t,
  }

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}

/**
 * Hook to access language context
 * Must be used within a LanguageProvider
 */
export function useLanguage(): LanguageContextValue {
  const context = useContext(LanguageContext)
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider')
  }
  return context
}

export { LanguageContext }
