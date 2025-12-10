/**
 * Base Email Layout Component
 * Provides consistent styling for all NoBlaze email templates
 * Uses NoBlaze dark theme design tokens
 */

import * as React from 'react'
import {
  Body,
  Container,
  Head,
  Html,
  Img,
  Preview,
  Section,
  Text,
} from '@react-email/components'

// NoBlaze Design Tokens
export const colors = {
  background: '#0A0A0A',
  surface: '#1A1A1A',
  surfaceSecondary: '#2A2A2A',
  textPrimary: '#FFFFFF',
  textSecondary: '#CCCCCC',
  textMuted: '#888888',
  gold: '#D4A853',
  goldLight: '#E5B75F',
  goldGradientStart: '#D4A853',
  goldGradientEnd: '#E5B75F',
  success: '#4CAF50',
  error: '#E94560',
  border: '#333333',
}

export const fonts = {
  primary: 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
}

// Base styles
export const baseStyles = {
  body: {
    backgroundColor: colors.background,
    fontFamily: fonts.primary,
    margin: '0',
    padding: '0',
  },
  container: {
    backgroundColor: colors.background,
    maxWidth: '600px',
    margin: '0 auto',
    padding: '40px 24px',
  },
  header: {
    textAlign: 'center' as const,
    marginBottom: '32px',
  },
  logo: {
    display: 'inline-block',
    marginBottom: '24px',
  },
  logoText: {
    color: colors.gold,
    fontSize: '28px',
    fontWeight: '700' as const,
    letterSpacing: '-0.5px',
    margin: '0',
  },
  content: {
    backgroundColor: colors.surface,
    borderRadius: '16px',
    padding: '32px 24px',
    marginBottom: '24px',
  },
  heading: {
    color: colors.textPrimary,
    fontSize: '24px',
    fontWeight: '600' as const,
    lineHeight: '1.3',
    margin: '0 0 16px 0',
  },
  text: {
    color: colors.textSecondary,
    fontSize: '16px',
    lineHeight: '1.6',
    margin: '0 0 16px 0',
  },
  textSmall: {
    color: colors.textMuted,
    fontSize: '14px',
    lineHeight: '1.5',
    margin: '0 0 12px 0',
  },
  button: {
    backgroundColor: colors.gold,
    borderRadius: '12px',
    color: colors.background,
    display: 'inline-block',
    fontSize: '16px',
    fontWeight: '600' as const,
    padding: '14px 32px',
    textDecoration: 'none',
    textAlign: 'center' as const,
  },
  buttonSecondary: {
    backgroundColor: 'transparent',
    border: `2px solid ${colors.gold}`,
    borderRadius: '12px',
    color: colors.gold,
    display: 'inline-block',
    fontSize: '16px',
    fontWeight: '600' as const,
    padding: '12px 30px',
    textDecoration: 'none',
    textAlign: 'center' as const,
  },
  divider: {
    borderTop: `1px solid ${colors.border}`,
    margin: '24px 0',
  },
  footer: {
    textAlign: 'center' as const,
    paddingTop: '24px',
  },
  footerText: {
    color: colors.textMuted,
    fontSize: '12px',
    lineHeight: '1.5',
    margin: '0 0 8px 0',
  },
  footerLink: {
    color: colors.textMuted,
    textDecoration: 'underline',
  },
  highlight: {
    color: colors.gold,
    fontWeight: '600' as const,
  },
  card: {
    backgroundColor: colors.surfaceSecondary,
    borderRadius: '12px',
    padding: '20px',
    marginBottom: '16px',
  },
  stat: {
    textAlign: 'center' as const,
    padding: '12px',
  },
  statValue: {
    color: colors.gold,
    fontSize: '32px',
    fontWeight: '700' as const,
    margin: '0 0 4px 0',
  },
  statLabel: {
    color: colors.textMuted,
    fontSize: '14px',
    margin: '0',
  },
}

// Bilingual text interface
interface BilingualText {
  de: string
  en: string
}

// Base layout props
interface BaseLayoutProps {
  children: React.ReactNode
  preview: string
  language?: 'de' | 'en'
}

// Footer text
const footerText: BilingualText = {
  de: 'Diese E-Mail wurde von NoBlaze gesendet.',
  en: 'This email was sent by NoBlaze.',
}

const unsubscribeText: BilingualText = {
  de: 'E-Mail-Einstellungen anpassen',
  en: 'Manage email preferences',
}

const copyrightText: BilingualText = {
  de: 'Studio Sen. Alle Rechte vorbehalten.',
  en: 'Studio Sen. All rights reserved.',
}

/**
 * Base Email Layout
 * Wraps all email templates with consistent header, footer, and styling
 */
export default function BaseLayout({
  children,
  preview,
  language = 'de',
}: BaseLayoutProps): React.ReactElement {
  const currentYear = new Date().getFullYear()

  return (
    <Html>
      <Head />
      <Preview>{preview}</Preview>
      <Body style={baseStyles.body}>
        <Container style={baseStyles.container}>
          {/* Header with Logo */}
          <Section style={baseStyles.header}>
            <Text style={baseStyles.logoText}>NoBlaze</Text>
          </Section>

          {/* Main Content */}
          {children}

          {/* Footer */}
          <Section style={baseStyles.footer}>
            <Text style={baseStyles.footerText}>{footerText[language]}</Text>
            <Text style={baseStyles.footerText}>
              <a
                href="https://noblaze.app/settings"
                style={baseStyles.footerLink}
              >
                {unsubscribeText[language]}
              </a>
            </Text>
            <Text style={baseStyles.footerText}>
              {currentYear} {copyrightText[language]}
            </Text>
          </Section>
        </Container>
      </Body>
    </Html>
  )
}

// Export styles and colors for use in other templates
export { colors as emailColors, baseStyles as emailStyles }
