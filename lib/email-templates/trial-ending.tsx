/**
 * Trial Ending Reminder Email Template
 * Sent on Day 5 of the trial period (2 days remaining)
 */

import * as React from 'react'
import { Button, Section, Text } from '@react-email/components'
import BaseLayout, { baseStyles, colors } from './base-layout'

interface TrialEndingProps {
  name?: string
  daysRemaining?: number
  language?: 'de' | 'en'
}

// Bilingual content
const content = {
  preview: {
    de: (days: number) => `Noch ${days} Tage in deiner NoBlaze Testphase`,
    en: (days: number) => `${days} days left in your NoBlaze trial`,
  },
  greeting: {
    de: (name: string) => `Hallo ${name},`,
    en: (name: string) => `Hello ${name},`,
  },
  headline: {
    de: (days: number) => `Noch ${days} Tage in deiner Testphase`,
    en: (days: number) => `${days} days left in your trial`,
  },
  intro: {
    de: 'Deine kostenlose Testphase endet bald. Um weiterhin Zugang zu allen Sessions und Features zu haben, kannst du jetzt NoBlaze Plus aktivieren.',
    en: 'Your free trial is ending soon. To continue having access to all sessions and features, you can activate NoBlaze Plus now.',
  },
  progress: {
    title: {
      de: 'Dein Fortschritt bis jetzt:',
      en: 'Your progress so far:',
    },
    encouragement: {
      de: 'Du hast bereits den ersten Schritt gemacht. Bleib dran!',
      en: "You've already taken the first step. Keep going!",
    },
  },
  benefits: {
    title: {
      de: 'Mit NoBlaze Plus bekommst du:',
      en: 'With NoBlaze Plus you get:',
    },
    items: {
      de: [
        'Unbegrenzter Zugang zu allen Sessions',
        'Atemubungs-Tool mit Animationen',
        'Fortschritts-Tracking und Statistiken',
        'Offline-Zugang (bald verfugbar)',
      ],
      en: [
        'Unlimited access to all sessions',
        'Breathing exercise tool with animations',
        'Progress tracking and statistics',
        'Offline access (coming soon)',
      ],
    },
  },
  pricing: {
    monthly: {
      de: '3,99 EUR/Monat',
      en: 'EUR 3.99/month',
    },
    annual: {
      de: '39 EUR/Jahr (spare 18%)',
      en: 'EUR 39/year (save 18%)',
    },
  },
  cta: {
    de: 'Jetzt upgraden',
    en: 'Upgrade now',
  },
  noObligation: {
    de: 'Kein Risiko: Du kannst jederzeit kundigen.',
    en: 'No risk: You can cancel anytime.',
  },
  signature: {
    de: 'Dein NoBlaze Team',
    en: 'Your NoBlaze Team',
  },
}

export default function TrialEnding({
  name = 'there',
  daysRemaining = 2,
  language = 'de',
}: TrialEndingProps): React.ReactElement {
  const upgradeUrl = 'https://noblaze.app/paywall'

  return (
    <BaseLayout preview={content.preview[language](daysRemaining)} language={language}>
      <Section style={baseStyles.content}>
        {/* Greeting */}
        <Text style={baseStyles.text}>{content.greeting[language](name)}</Text>

        {/* Headline */}
        <Text style={baseStyles.heading}>{content.headline[language](daysRemaining)}</Text>

        {/* Intro */}
        <Text style={baseStyles.text}>{content.intro[language]}</Text>

        {/* Progress Section */}
        <Section style={baseStyles.card}>
          <Text style={{ ...baseStyles.text, fontWeight: '600' as const, margin: '0 0 8px 0' }}>
            {content.progress.title[language]}
          </Text>
          <Text style={{ ...baseStyles.textSmall, fontStyle: 'italic', margin: '0' }}>
            {content.progress.encouragement[language]}
          </Text>
        </Section>

        {/* Benefits */}
        <Text style={{ ...baseStyles.text, fontWeight: '600' as const, marginTop: '24px' }}>
          {content.benefits.title[language]}
        </Text>
        {content.benefits.items[language].map((item, index) => (
          <Text key={index} style={{ ...baseStyles.text, paddingLeft: '16px' }}>
            <span style={{ color: colors.gold, marginRight: '8px' }}>*</span>
            {item}
          </Text>
        ))}

        {/* Pricing */}
        <Section
          style={{
            backgroundColor: colors.surfaceSecondary,
            borderRadius: '12px',
            padding: '20px',
            marginTop: '24px',
            textAlign: 'center',
          }}
        >
          <Text style={{ ...baseStyles.textSmall, margin: '0 0 8px 0' }}>
            {content.pricing.monthly[language]}
          </Text>
          <Text style={{ ...baseStyles.text, color: colors.gold, fontWeight: '600' as const, margin: '0' }}>
            {content.pricing.annual[language]}
          </Text>
        </Section>

        {/* CTA Button */}
        <Section style={{ textAlign: 'center', marginTop: '32px', marginBottom: '24px' }}>
          <Button href={upgradeUrl} style={baseStyles.button}>
            {content.cta[language]}
          </Button>
        </Section>

        {/* No Obligation */}
        <Text style={{ ...baseStyles.textSmall, textAlign: 'center' }}>
          {content.noObligation[language]}
        </Text>

        {/* Signature */}
        <Text style={{ ...baseStyles.text, marginTop: '24px' }}>
          {content.signature[language]}
        </Text>
      </Section>
    </BaseLayout>
  )
}
