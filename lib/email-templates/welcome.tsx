/**
 * Welcome Email Template
 * Sent when a new user signs up for NoBlaze
 */

import * as React from 'react'
import { Button, Section, Text } from '@react-email/components'
import BaseLayout, { baseStyles, colors } from './base-layout'

interface WelcomeEmailProps {
  name?: string
  language?: 'de' | 'en'
}

// Bilingual content
const content = {
  preview: {
    de: 'Willkommen bei NoBlaze - Deine Reise beginnt jetzt',
    en: 'Welcome to NoBlaze - Your journey starts now',
  },
  greeting: {
    de: (name: string) => `Hallo ${name},`,
    en: (name: string) => `Hello ${name},`,
  },
  headline: {
    de: 'Willkommen bei NoBlaze',
    en: 'Welcome to NoBlaze',
  },
  intro: {
    de: 'Schon, dass du hier bist. Du hast den ersten Schritt gemacht - und das ist der wichtigste.',
    en: "Great to have you here. You've taken the first step - and that's the most important one.",
  },
  trialInfo: {
    de: 'Du hast jetzt 7 Tage kostenlosen Zugang zu allen Features.',
    en: 'You now have 7 days of free access to all features.',
  },
  features: {
    title: {
      de: 'Was dich erwartet:',
      en: 'What awaits you:',
    },
    items: {
      de: [
        'SOS-Button fur Momente, wenn das Verlangen kommt',
        'Atemubungen und Yoga-Sessions',
        'Personalisierte Empfehlungen basierend auf deiner Stimmung',
        'Fortschritts-Tracking ohne Druck',
      ],
      en: [
        'SOS button for moments when cravings hit',
        'Breathing exercises and yoga sessions',
        'Personalized recommendations based on your mood',
        'Progress tracking without pressure',
      ],
    },
  },
  cta: {
    de: 'App offnen',
    en: 'Open App',
  },
  closing: {
    de: 'Denk dran: Jede Session zahlt. Du musst nicht perfekt sein - nur dabeibleiben.',
    en: "Remember: Every session counts. You don't have to be perfect - just stay with it.",
  },
  signature: {
    de: 'Dein NoBlaze Team',
    en: 'Your NoBlaze Team',
  },
}

export default function WelcomeEmail({
  name = 'there',
  language = 'de',
}: WelcomeEmailProps): React.ReactElement {
  const appUrl = 'https://noblaze.app'

  return (
    <BaseLayout preview={content.preview[language]} language={language}>
      <Section style={baseStyles.content}>
        {/* Greeting */}
        <Text style={baseStyles.text}>{content.greeting[language](name)}</Text>

        {/* Headline */}
        <Text style={baseStyles.heading}>{content.headline[language]}</Text>

        {/* Intro */}
        <Text style={baseStyles.text}>{content.intro[language]}</Text>

        {/* Trial Info */}
        <Text style={{ ...baseStyles.text, ...baseStyles.highlight }}>
          {content.trialInfo[language]}
        </Text>

        {/* Features List */}
        <Text style={{ ...baseStyles.text, fontWeight: '600' as const, marginTop: '24px' }}>
          {content.features.title[language]}
        </Text>
        {content.features.items[language].map((item, index) => (
          <Text key={index} style={{ ...baseStyles.text, paddingLeft: '16px' }}>
            <span style={{ color: colors.gold, marginRight: '8px' }}>*</span>
            {item}
          </Text>
        ))}

        {/* CTA Button */}
        <Section style={{ textAlign: 'center', marginTop: '32px', marginBottom: '32px' }}>
          <Button href={appUrl} style={baseStyles.button}>
            {content.cta[language]}
          </Button>
        </Section>

        {/* Closing */}
        <Text style={{ ...baseStyles.text, fontStyle: 'italic' }}>
          {content.closing[language]}
        </Text>

        {/* Signature */}
        <Text style={{ ...baseStyles.text, marginTop: '24px' }}>
          {content.signature[language]}
        </Text>
      </Section>
    </BaseLayout>
  )
}
