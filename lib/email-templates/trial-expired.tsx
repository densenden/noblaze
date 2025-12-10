/**
 * Trial Expired Email Template
 * Sent when a user's trial period has ended
 */

import * as React from 'react'
import { Button, Section, Text } from '@react-email/components'
import BaseLayout, { baseStyles, colors } from './base-layout'

interface TrialExpiredProps {
  name?: string
  language?: 'de' | 'en'
}

// Bilingual content
const content = {
  preview: {
    de: 'Deine NoBlaze Testphase ist beendet',
    en: 'Your NoBlaze trial has ended',
  },
  greeting: {
    de: (name: string) => `Hallo ${name},`,
    en: (name: string) => `Hello ${name},`,
  },
  headline: {
    de: 'Deine Testphase ist beendet',
    en: 'Your trial has ended',
  },
  intro: {
    de: 'Deine 7-tagige kostenlose Testphase bei NoBlaze ist abgelaufen. Um weiterhin auf alle Sessions und Features zugreifen zu konnen, aktiviere jetzt NoBlaze Plus.',
    en: 'Your 7-day free trial at NoBlaze has expired. To continue accessing all sessions and features, activate NoBlaze Plus now.',
  },
  reminder: {
    de: 'Du hattest einen guten Start - verlier jetzt nicht den Schwung!',
    en: "You had a great start - don't lose momentum now!",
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
        'Personalisierte Empfehlungen',
        'Fortschritts-Tracking',
      ],
      en: [
        'Unlimited access to all sessions',
        'Breathing exercise tool with animations',
        'Personalized recommendations',
        'Progress tracking',
      ],
    },
  },
  pricing: {
    title: {
      de: 'Wahle deinen Plan:',
      en: 'Choose your plan:',
    },
    monthly: {
      de: 'Monatlich: 3,99 EUR',
      en: 'Monthly: EUR 3.99',
    },
    annual: {
      de: 'Jahrlich: 39 EUR (spare 18%)',
      en: 'Yearly: EUR 39 (save 18%)',
    },
  },
  cta: {
    de: 'NoBlaze Plus aktivieren',
    en: 'Activate NoBlaze Plus',
  },
  alternative: {
    de: 'Du kannst auch weiterhin die kostenlosen Basis-Features nutzen.',
    en: 'You can also continue using the free basic features.',
  },
  signature: {
    de: 'Dein NoBlaze Team',
    en: 'Your NoBlaze Team',
  },
}

export default function TrialExpired({
  name = 'there',
  language = 'de',
}: TrialExpiredProps): React.ReactElement {
  const upgradeUrl = 'https://noblaze.app/paywall'

  return (
    <BaseLayout preview={content.preview[language]} language={language}>
      <Section style={baseStyles.content}>
        {/* Greeting */}
        <Text style={baseStyles.text}>{content.greeting[language](name)}</Text>

        {/* Headline */}
        <Text style={baseStyles.heading}>{content.headline[language]}</Text>

        {/* Intro */}
        <Text style={baseStyles.text}>{content.intro[language]}</Text>

        {/* Reminder */}
        <Text style={{ ...baseStyles.text, color: colors.gold, fontWeight: '600' as const }}>
          {content.reminder[language]}
        </Text>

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
        <Section style={baseStyles.card}>
          <Text style={{ ...baseStyles.text, fontWeight: '600' as const, margin: '0 0 12px 0' }}>
            {content.pricing.title[language]}
          </Text>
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

        {/* Alternative */}
        <Text style={{ ...baseStyles.textSmall, textAlign: 'center', fontStyle: 'italic' }}>
          {content.alternative[language]}
        </Text>

        {/* Signature */}
        <Text style={{ ...baseStyles.text, marginTop: '24px' }}>
          {content.signature[language]}
        </Text>
      </Section>
    </BaseLayout>
  )
}
