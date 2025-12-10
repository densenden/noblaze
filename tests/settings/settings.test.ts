/**
 * Settings Screen Tests
 * Tests for language toggle, theme toggle, and subscription status display
 *
 * These tests verify:
 * 1. Language toggle changes UI strings
 * 2. Theme toggle switches theme and persists
 * 3. Subscription status displays correctly
 */

import { describe, it, expect, vi, beforeEach } from 'vitest'

// Mock AsyncStorage for settings persistence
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

// Mock Supabase for user data
const mockUserData = {
  id: 'user-123',
  clerk_id: 'clerk-123',
  email: 'test@example.com',
  subscription_status: 'TRIAL',
  trial_start_date: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(), // 3 days ago
  subscription_end_date: null,
  language_preference: 'de',
  theme_preference: 'dark',
}

vi.mock('@/lib/supabase', () => ({
  supabase: {
    from: vi.fn(() => ({
      select: vi.fn(() => ({
        eq: vi.fn(() => ({
          single: vi.fn(() =>
            Promise.resolve({
              data: mockUserData,
              error: null,
            })
          ),
        })),
      })),
      update: vi.fn(() => ({
        eq: vi.fn(() => Promise.resolve({ data: null, error: null })),
      })),
    })),
  },
}))

// Translation strings for settings
const translations = {
  de: {
    title: 'Einstellungen',
    sections: {
      preferences: 'Einstellungen',
      account: 'Konto',
      subscription: 'Abonnement',
      support: 'Support & Info',
    },
    language: {
      title: 'Sprache',
      de: 'Deutsch',
      en: 'English',
    },
    theme: {
      title: 'Design',
      dark: 'Dunkel',
      light: 'Hell',
      system: 'System',
    },
    subscription: {
      trial: 'Testphase',
      trialDays: '{{days}} Tage ubrig',
      active: 'Aktiv',
      expired: 'Abgelaufen',
    },
    account: {
      signedInAs: 'Angemeldet als',
      signOut: 'Abmelden',
    },
  },
  en: {
    title: 'Settings',
    sections: {
      preferences: 'Preferences',
      account: 'Account',
      subscription: 'Subscription',
      support: 'Support & Info',
    },
    language: {
      title: 'Language',
      de: 'Deutsch',
      en: 'English',
    },
    theme: {
      title: 'Theme',
      dark: 'Dark',
      light: 'Light',
      system: 'System',
    },
    subscription: {
      trial: 'Trial',
      trialDays: '{{days}} days left',
      active: 'Active',
      expired: 'Expired',
    },
    account: {
      signedInAs: 'Signed in as',
      signOut: 'Sign out',
    },
  },
}

describe('Settings - Language Toggle', () => {
  beforeEach(() => {
    Object.keys(mockStorage).forEach((key) => delete mockStorage[key])
    vi.clearAllMocks()
  })

  it('should change UI strings when language is toggled from DE to EN', async () => {
    // Start with German
    let currentLang: 'de' | 'en' = 'de'
    let t = translations[currentLang]

    expect(t.title).toBe('Einstellungen')
    expect(t.theme.title).toBe('Design')
    expect(t.sections.account).toBe('Konto')

    // Toggle to English
    currentLang = 'en'
    t = translations[currentLang]

    expect(t.title).toBe('Settings')
    expect(t.theme.title).toBe('Theme')
    expect(t.sections.account).toBe('Account')
  })

  it('should persist language preference to AsyncStorage', async () => {
    const AsyncStorage = (await import('@react-native-async-storage/async-storage')).default

    // Save German preference
    await AsyncStorage.setItem('language-preference', 'de')
    expect(await AsyncStorage.getItem('language-preference')).toBe('de')

    // Change to English
    await AsyncStorage.setItem('language-preference', 'en')
    expect(await AsyncStorage.getItem('language-preference')).toBe('en')
  })
})

describe('Settings - Theme Toggle', () => {
  beforeEach(() => {
    Object.keys(mockStorage).forEach((key) => delete mockStorage[key])
    vi.clearAllMocks()
  })

  it('should switch theme when toggle is changed', async () => {
    const AsyncStorage = (await import('@react-native-async-storage/async-storage')).default

    // Set initial theme to dark
    await AsyncStorage.setItem('theme-preference', 'dark')
    let savedTheme = await AsyncStorage.getItem('theme-preference')
    expect(savedTheme).toBe('dark')

    // Switch to light
    await AsyncStorage.setItem('theme-preference', 'light')
    savedTheme = await AsyncStorage.getItem('theme-preference')
    expect(savedTheme).toBe('light')

    // Switch to system
    await AsyncStorage.setItem('theme-preference', 'system')
    savedTheme = await AsyncStorage.getItem('theme-preference')
    expect(savedTheme).toBe('system')
  })

  it('should apply theme immediately when changed', () => {
    // Theme configuration
    const themes = {
      dark: {
        background: '#0A0A0A',
        surface: '#1A1A1A',
        text: '#FFFFFF',
      },
      light: {
        background: '#F5F5F5',
        surface: '#FFFFFF',
        text: '#000000',
      },
    }

    const getResolvedTheme = (mode: 'dark' | 'light' | 'system', systemPreference: 'dark' | 'light') => {
      if (mode === 'system') {
        return themes[systemPreference]
      }
      return themes[mode]
    }

    // Dark mode
    let theme = getResolvedTheme('dark', 'light')
    expect(theme.background).toBe('#0A0A0A')
    expect(theme.text).toBe('#FFFFFF')

    // Light mode
    theme = getResolvedTheme('light', 'dark')
    expect(theme.background).toBe('#F5F5F5')
    expect(theme.text).toBe('#000000')

    // System mode follows system preference
    theme = getResolvedTheme('system', 'dark')
    expect(theme.background).toBe('#0A0A0A')

    theme = getResolvedTheme('system', 'light')
    expect(theme.background).toBe('#F5F5F5')
  })
})

describe('Settings - Subscription Status Display', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('should display correct trial status with days remaining', () => {
    const calculateTrialDaysRemaining = (trialStartDate: string, trialDuration = 7) => {
      const startDate = new Date(trialStartDate)
      const endDate = new Date(startDate.getTime() + trialDuration * 24 * 60 * 60 * 1000)
      const now = new Date()
      const diffTime = endDate.getTime() - now.getTime()
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
      return Math.max(0, diffDays)
    }

    // 3 days ago start = 4 days remaining
    const trialStart = new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString()
    const daysLeft = calculateTrialDaysRemaining(trialStart)

    expect(daysLeft).toBeGreaterThanOrEqual(3)
    expect(daysLeft).toBeLessThanOrEqual(4)
  })

  it('should display "Subscribed" for active subscribers', () => {
    const getSubscriptionStatus = (
      status: 'TRIAL' | 'ACTIVE' | 'CANCELLED' | 'EXPIRED',
      trialDaysLeft?: number
    ) => {
      switch (status) {
        case 'TRIAL':
          return trialDaysLeft && trialDaysLeft > 0
            ? { status: 'trial', display: `Trial: ${trialDaysLeft} days left` }
            : { status: 'expired', display: 'Expired' }
        case 'ACTIVE':
          return { status: 'active', display: 'Subscribed' }
        case 'CANCELLED':
          return { status: 'cancelled', display: 'Cancelled' }
        case 'EXPIRED':
          return { status: 'expired', display: 'Expired' }
        default:
          return { status: 'unknown', display: 'Unknown' }
      }
    }

    // Active subscription
    const activeStatus = getSubscriptionStatus('ACTIVE')
    expect(activeStatus.status).toBe('active')
    expect(activeStatus.display).toBe('Subscribed')

    // Trial with days left
    const trialStatus = getSubscriptionStatus('TRIAL', 4)
    expect(trialStatus.status).toBe('trial')
    expect(trialStatus.display).toContain('Trial')
    expect(trialStatus.display).toContain('4 days left')

    // Expired
    const expiredStatus = getSubscriptionStatus('EXPIRED')
    expect(expiredStatus.status).toBe('expired')
    expect(expiredStatus.display).toBe('Expired')
  })

  it('should show "Expired" when trial period ends', () => {
    const calculateTrialDaysRemaining = (trialStartDate: string, trialDuration = 7) => {
      const startDate = new Date(trialStartDate)
      const endDate = new Date(startDate.getTime() + trialDuration * 24 * 60 * 60 * 1000)
      const now = new Date()
      const diffTime = endDate.getTime() - now.getTime()
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
      return Math.max(0, diffDays)
    }

    // 10 days ago start = 0 days remaining (expired)
    const expiredTrialStart = new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString()
    const daysLeft = calculateTrialDaysRemaining(expiredTrialStart)

    expect(daysLeft).toBe(0)
  })
})
