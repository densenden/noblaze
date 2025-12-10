/**
 * NoBlaze Landing Page Website Tests
 * Task Group 17.1 - Write 3-5 focused tests for website
 */

import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import React from 'react'

// Import components
import { Header } from '@/components/Header'
import { HeroSection } from '@/components/HeroSection'
import { PricingSection } from '@/components/PricingSection'
import { LanguageProvider } from '@/lib/language-context'
import { translations } from '@/lib/translations'

// Helper to wrap components with LanguageProvider
function renderWithProvider(component: React.ReactNode) {
  return render(<LanguageProvider>{component}</LanguageProvider>)
}

describe('Task 17.1: Landing Page Website Tests', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    localStorage.getItem = vi.fn().mockReturnValue(null)
    localStorage.setItem = vi.fn()
  })

  describe('Hero Section', () => {
    it('renders hero section with App Store download link', () => {
      renderWithProvider(<HeroSection />)

      // Check for main headline (German default)
      expect(screen.getByText(translations.de.hero.headline)).toBeInTheDocument()

      // Check for subheadline
      expect(screen.getByText(translations.de.hero.subheadline)).toBeInTheDocument()

      // Check for App Store link
      const appStoreLink = screen.getByLabelText('Download on App Store')
      expect(appStoreLink).toBeInTheDocument()
      expect(appStoreLink.tagName.toLowerCase()).toBe('a')
    })

    it('renders CTA buttons in hero section', () => {
      renderWithProvider(<HeroSection />)

      // Check for primary CTA
      expect(screen.getByText(translations.de.hero.cta)).toBeInTheDocument()

      // Check for secondary CTA
      expect(screen.getByText(translations.de.hero.ctaSecondary)).toBeInTheDocument()
    })

    it('renders trial badge in hero section', () => {
      renderWithProvider(<HeroSection />)

      expect(screen.getByText(translations.de.hero.badge)).toBeInTheDocument()
    })
  })

  describe('Pricing Section', () => {
    it('displays correct pricing headline and plan names', () => {
      renderWithProvider(<PricingSection />)

      // Check for pricing headline
      expect(screen.getByText(translations.de.pricing.headline)).toBeInTheDocument()

      // Check for all plan names
      expect(screen.getByText('Free Trial')).toBeInTheDocument()
      expect(screen.getByText('Monatlich')).toBeInTheDocument()
      expect(screen.getByText('Jahrlich')).toBeInTheDocument()

      // Check CTA buttons on plans
      expect(screen.getByText('Kostenlos starten')).toBeInTheDocument()
      expect(screen.getByText('Plan wahlen')).toBeInTheDocument()
      expect(screen.getByText('Beste Wahl')).toBeInTheDocument()
    })

    it('shows popular badge on annual plan', () => {
      renderWithProvider(<PricingSection />)

      // Check for popular badge
      expect(screen.getByText(translations.de.pricing.plans[2].badge!)).toBeInTheDocument()
    })

    it('displays guarantee text', () => {
      renderWithProvider(<PricingSection />)

      expect(screen.getByText(translations.de.pricing.guarantee)).toBeInTheDocument()
    })
  })

  describe('Language Toggle', () => {
    it('switches all content when language toggle is clicked', async () => {
      renderWithProvider(
        <>
          <Header />
          <HeroSection />
        </>
      )

      // Initially should show German content
      expect(screen.getByText(translations.de.hero.headline)).toBeInTheDocument()
      expect(screen.getByText(translations.de.nav.features)).toBeInTheDocument()

      // Find and click language toggle
      const languageToggle = screen.getByLabelText('Toggle language')
      fireEvent.click(languageToggle)

      // After toggle, should show English content
      expect(screen.getByText(translations.en.hero.headline)).toBeInTheDocument()
      expect(screen.getByText(translations.en.nav.features)).toBeInTheDocument()
    })

    it('persists language preference to localStorage', () => {
      renderWithProvider(<Header />)

      const languageToggle = screen.getByLabelText('Toggle language')
      fireEvent.click(languageToggle)

      expect(localStorage.setItem).toHaveBeenCalledWith('noblaze-language', 'en')
    })

    it('loads saved language from localStorage', () => {
      localStorage.getItem = vi.fn().mockReturnValue('en')

      renderWithProvider(<HeroSection />)

      // Should show English content when localStorage returns 'en'
      expect(screen.getByText(translations.en.hero.headline)).toBeInTheDocument()
    })
  })

  describe('Header Navigation', () => {
    it('renders all navigation links', () => {
      renderWithProvider(<Header />)

      expect(screen.getByText(translations.de.nav.features)).toBeInTheDocument()
      expect(screen.getByText(translations.de.nav.pricing)).toBeInTheDocument()
      expect(screen.getByText(translations.de.nav.faq)).toBeInTheDocument()
    })

    it('renders NoBlaze logo', () => {
      renderWithProvider(<Header />)

      expect(screen.getByText('NoBlaze')).toBeInTheDocument()
      expect(screen.getByText('N')).toBeInTheDocument()
    })
  })
})
