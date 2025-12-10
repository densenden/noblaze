/**
 * Subscription Activated Email Template
 * Sent when a user successfully subscribes to NoBlaze Plus
 */

import * as React from 'react'
import { Button, Section, Text } from '@react-email/components'
import BaseLayout, { baseStyles, colors } from './base-layout'

interface SubscriptionActivatedProps {
  name?: string
  plan?: 'monthly' | 'annual'
  language?: 'de' | 'en'
}

// Bilingual content
const content = {
  preview: {
    de: 'Dein NoBlaze Plus ist jetzt aktiv!',
    en: 'Your NoBlaze Plus is now active!',
  },
  greeting: {
    de: (name: string) => `Hallo ${name},`,
    en: (name: string) => `Hello ${name},`,
  },
  headline: {
    de: 'Willkommen bei NoBlaze Plus!',
    en: 'Welcome to NoBlaze Plus!',
  },
  intro: {
    de: 'Dein Abonnement ist jetzt aktiv. Du hast jetzt vollen Zugang zu allen Sessions und Features.',
    en: 'Your subscription is now active. You now have full access to all sessions and features.',
  },
  plan: {
    title: {
      de: 'Dein Plan:',
      en: 'Your plan:',
    },
    monthly: {
      de: 'Monatlich - 3,99 EUR/Monat',
      en: 'Monthly - EUR 3.99/month',
    },
    annual: {
      de: 'Jahrlich - 39 EUR/Jahr',
      en: 'Yearly - EUR 39/year',
    },
  },
  unlocked: {
    title: {
      de: 'Du hast jetzt Zugang zu:',
      en: 'You now have access to:',
    },
    items: {
      de: [
        'Alle Sessions ohne Einschrankungen',
        'Atemubungs-Tool mit animierten Anleitungen',
        'Detaillierte Statistiken und Fortschritts-Tracking',
        'Personalisierte Empfehlungen',
        'Prioritats-Support',
      ],
      en: [
        'All sessions without limitations',
        'Breathing exercise tool with animated guides',
        'Detailed statistics and progress tracking',
        'Personalized recommendations',
        'Priority support',
      ],
    },
  },
  cta: {
    de: 'Sessions entdecken',
    en: 'Explore sessions',
  },
  manage: {
    de: 'Du kannst dein Abonnement jederzeit in den Einstellungen verwalten.',
    en: 'You can manage your subscription anytime in the settings.',
  },
  thanks: {
    de: 'Danke, dass du NoBlaze unterstutzst!',
    en: 'Thank you for supporting NoBlaze!',
  },
  signature: {
    de: 'Dein NoBlaze Team',
    en: 'Your NoBlaze Team',
  },
}

export default function SubscriptionActivated({
  name = 'there',
  plan = 'monthly',
  language = 'de',
}: SubscriptionActivatedProps): React.ReactElement {
  const appUrl = 'https://noblaze.app/explore'

  return (
    <BaseLayout preview={content.preview[language]} language={language}>
      <Section style={baseStyles.content}>
        {/* Greeting */}
        <Text style={baseStyles.text}>{content.greeting[language](name)}</Text>

        {/* Headline */}
        <Text style={baseStyles.heading}>{content.headline[language]}</Text>

        {/* Intro */}
        <Text style={baseStyles.text}>{content.intro[language]}</Text>

        {/* Plan Info */}
        <Section style={baseStyles.card}>
          <Text style={{ ...baseStyles.textSmall, margin: '0 0 4px 0' }}>
            {content.plan.title[language]}
          </Text>
          <Text style={{ ...baseStyles.text, color: colors.gold, fontWeight: '600' as const, margin: '0' }}>
            {content.plan[plan][language]}
          </Text>
        </Section>

        {/* Unlocked Features */}
        <Text style={{ ...baseStyles.text, fontWeight: '600' as const, marginTop: '24px' }}>
          {content.unlocked.title[language]}
        </Text>
        {content.unlocked.items[language].map((item, index) => (
          <Text key={index} style={{ ...baseStyles.text, paddingLeft: '16px' }}>
            <span style={{ color: colors.success, marginRight: '8px' }}>*</span>
            {item}
          </Text>
        ))}

        {/* CTA Button */}
        <Section style={{ textAlign: 'center', marginTop: '32px', marginBottom: '24px' }}>
          <Button href={appUrl} style={baseStyles.button}>
            {content.cta[language]}
          </Button>
        </Section>

        {/* Manage Subscription */}
        <Text style={{ ...baseStyles.textSmall, textAlign: 'center' }}>
          {content.manage[language]}
        </Text>

        {/* Divider */}
        <div style={baseStyles.divider} />

        {/* Thanks */}
        <Text style={{ ...baseStyles.text, fontWeight: '600' as const, textAlign: 'center' }}>
          {content.thanks[language]}
        </Text>

        {/* Signature */}
        <Text style={{ ...baseStyles.text, marginTop: '24px' }}>
          {content.signature[language]}
        </Text>
      </Section>
    </BaseLayout>
  )
}
