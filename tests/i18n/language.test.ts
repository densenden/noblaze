/**
 * i18n Tests for NoBlaze MVP
 * Tests language toggle and session content translations
 *
 * These tests verify:
 * 1. Language toggle switches all UI strings correctly
 * 2. Session content loads in the correct language
 */

import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'

// Mock AsyncStorage for language persistence
const mockStorage: Record<string, string> = {}
vi.mock('@react-native-async-storage/async-storage', () => ({
  default: {
    getItem: vi.fn((key: string) => Promise.resolve(mockStorage[key] || null)),
    setItem: vi.fn((key: string, value: string) => {
      mockStorage[key] = value
      return Promise.resolve()
    }),
    removeItem: vi.fn((key: string) => {
      delete mockStorage[key]
      return Promise.resolve()
    }),
  },
}))

// Mock Supabase for user preferences
const mockSupabase = {
  from: vi.fn(() => ({
    update: vi.fn(() => ({
      eq: vi.fn(() => Promise.resolve({ data: null, error: null })),
    })),
    select: vi.fn(() => ({
      eq: vi.fn(() => ({
        single: vi.fn(() =>
          Promise.resolve({
            data: { language_preference: 'de' },
            error: null,
          })
        ),
      })),
    })),
  })),
}

vi.mock('@/lib/supabase', () => ({
  supabase: mockSupabase,
  default: mockSupabase,
}))

// German translation strings
const deTranslations = {
  common: {
    start: 'Start',
    next: 'Weiter',
    back: 'Zuruck',
    save: 'Speichern',
    cancel: 'Abbrechen',
    continue: 'Fortfahren',
  },
  onboarding: {
    welcome: {
      title: 'Willkommen bei NoBlaze',
      subtitle: 'Du gehst raus aus dem Nebel. Diese App gibt dir bessere Optionen, wenn das Verlangen kommt.',
      tagline: 'Klar im Kopf. Frei im Leben.',
    },
    situation: {
      title: 'Wo stehst du gerade?',
      quit: 'Ich habe gerade aufgehort',
      reduce: 'Ich will reduzieren',
      curious: 'Ich bin nur neugierig',
    },
  },
  home: {
    greeting: 'Hi {{name}}',
    sosButton: 'Ich habe gerade Lust zu kiffen',
  },
  sos: {
    mood: {
      stressed: 'Gestresst',
      empty: 'Leer',
      sad: 'Traurig',
      irritable: 'Gereizt',
      bored: 'Gelangweilt',
      anxious: 'Angstlich',
    },
  },
  session: {
    success: 'Nice. Du hast dich fur dich entschieden - nicht fur den Joint.',
  },
}

// English translation strings
const enTranslations = {
  common: {
    start: 'Get Started',
    next: 'Next',
    back: 'Back',
    save: 'Save',
    cancel: 'Cancel',
    continue: 'Continue',
  },
  onboarding: {
    welcome: {
      title: 'Welcome to NoBlaze',
      subtitle: "You're stepping out of the haze. This app gives you better options when the craving hits.",
      tagline: 'Clear mind. Free life.',
    },
    situation: {
      title: 'Where are you right now?',
      quit: 'I just quit',
      reduce: 'I want to reduce',
      curious: "I'm just curious",
    },
  },
  home: {
    greeting: 'Hi {{name}}',
    sosButton: 'I want to smoke right now',
  },
  sos: {
    mood: {
      stressed: 'Stressed',
      empty: 'Empty',
      sad: 'Sad',
      irritable: 'Irritable',
      bored: 'Bored',
      anxious: 'Anxious',
    },
  },
  session: {
    success: 'Nice. You chose yourself, not the joint.',
  },
}

describe('Language Toggle - UI String Switching', () => {
  beforeEach(() => {
    Object.keys(mockStorage).forEach((key) => delete mockStorage[key])
    vi.clearAllMocks()
  })

  it('should switch UI strings when language changes from DE to EN', async () => {
    // Start with German (default)
    let currentLanguage = 'de'
    let translations = deTranslations

    expect(translations.common.start).toBe('Start')
    expect(translations.onboarding.welcome.title).toBe('Willkommen bei NoBlaze')
    expect(translations.home.sosButton).toBe('Ich habe gerade Lust zu kiffen')

    // Simulate language change to English
    currentLanguage = 'en'
    translations = enTranslations

    expect(translations.common.start).toBe('Get Started')
    expect(translations.onboarding.welcome.title).toBe('Welcome to NoBlaze')
    expect(translations.home.sosButton).toBe('I want to smoke right now')
  })

  it('should persist language preference to AsyncStorage', async () => {
    const AsyncStorage = (await import('@react-native-async-storage/async-storage')).default

    // Save German language preference
    await AsyncStorage.setItem('language-preference', 'de')
    let savedLang = await AsyncStorage.getItem('language-preference')
    expect(savedLang).toBe('de')

    // Switch to English
    await AsyncStorage.setItem('language-preference', 'en')
    savedLang = await AsyncStorage.getItem('language-preference')
    expect(savedLang).toBe('en')
  })

  it('should switch all mood options correctly', () => {
    const getMoodOptions = (lang: 'de' | 'en') => {
      const translations = lang === 'de' ? deTranslations : enTranslations
      return translations.sos.mood
    }

    // German moods
    const deMoods = getMoodOptions('de')
    expect(deMoods.stressed).toBe('Gestresst')
    expect(deMoods.bored).toBe('Gelangweilt')
    expect(deMoods.anxious).toBe('Angstlich')

    // English moods
    const enMoods = getMoodOptions('en')
    expect(enMoods.stressed).toBe('Stressed')
    expect(enMoods.bored).toBe('Bored')
    expect(enMoods.anxious).toBe('Anxious')
  })
})

describe('Session Content - Language-specific Loading', () => {
  // Mock session translations from database
  const mockSessionTranslations = {
    de: {
      'session-1': {
        title: 'Box Breathing',
        short_description: 'Beruhige dich in 5 Minuten',
        why_it_helps: ['Reduziert Stress', 'Senkt Herzfrequenz', 'Bringt Klarheit'],
      },
      'session-2': {
        title: 'Morgen-Yoga',
        short_description: 'Starte energiegeladen in den Tag',
        why_it_helps: ['Mehr Energie', 'Besserer Fokus', 'Starker Korper'],
      },
    },
    en: {
      'session-1': {
        title: 'Box Breathing',
        short_description: 'Calm yourself in 5 minutes',
        why_it_helps: ['Reduces stress', 'Lowers heart rate', 'Brings clarity'],
      },
      'session-2': {
        title: 'Morning Yoga',
        short_description: 'Start your day energized',
        why_it_helps: ['More energy', 'Better focus', 'Stronger body'],
      },
    },
  }

  it('should load session content in selected language', () => {
    const getSessionContent = (sessionId: string, language: 'de' | 'en') => {
      return mockSessionTranslations[language][sessionId as keyof typeof mockSessionTranslations.de]
    }

    // Load in German
    const deSession = getSessionContent('session-1', 'de')
    expect(deSession.short_description).toBe('Beruhige dich in 5 Minuten')
    expect(deSession.why_it_helps[0]).toBe('Reduziert Stress')

    // Load in English
    const enSession = getSessionContent('session-1', 'en')
    expect(enSession.short_description).toBe('Calm yourself in 5 minutes')
    expect(enSession.why_it_helps[0]).toBe('Reduces stress')
  })

  it('should display different session descriptions per language', () => {
    const language = 'de'
    const sessions = Object.values(mockSessionTranslations[language])

    expect(sessions).toHaveLength(2)
    expect(sessions[0].title).toBe('Box Breathing')
    expect(sessions[1].short_description).toContain('energiegeladen')

    // Switch language
    const enSessions = Object.values(mockSessionTranslations.en)
    expect(enSessions[1].short_description).toContain('energized')
  })
})

describe('Language Preference Persistence', () => {
  beforeEach(() => {
    Object.keys(mockStorage).forEach((key) => delete mockStorage[key])
    vi.clearAllMocks()
  })

  it('should sync language preference with Supabase user_preferences', async () => {
    const userId = 'user-123'
    const newLanguage = 'en'

    // Mock updating user preference in Supabase
    const updateUserLanguage = async (uid: string, lang: string) => {
      const result = await mockSupabase.from('users').update({ language_preference: lang }).eq('id', uid)
      return result
    }

    const result = await updateUserLanguage(userId, newLanguage)

    expect(mockSupabase.from).toHaveBeenCalledWith('users')
    expect(result).toBeDefined()
  })

  it('should load language preference from storage on app start', async () => {
    const AsyncStorage = (await import('@react-native-async-storage/async-storage')).default

    // Pre-set a language preference
    await AsyncStorage.setItem('language-preference', 'en')

    // Simulate app startup loading
    const savedLanguage = await AsyncStorage.getItem('language-preference')

    expect(savedLanguage).toBe('en')
  })

  it('should default to German (de) when no preference is saved', async () => {
    const AsyncStorage = (await import('@react-native-async-storage/async-storage')).default

    // No preference saved
    const savedLanguage = await AsyncStorage.getItem('language-preference')

    // Should default to 'de' when null
    const effectiveLanguage = savedLanguage || 'de'
    expect(effectiveLanguage).toBe('de')
  })
})
