/**
 * Subscription Cancelled Email Template
 * Sent when a user cancels their NoBlaze Plus subscription
 */

import * as React from 'react'
import { Button, Section, Text } from '@react-email/components'
import BaseLayout, { baseStyles, colors } from './base-layout'

interface SubscriptionCancelledProps {
  name?: string
  endDate?: string
  language?: 'de' | 'en'
}

// Bilingual content
const content = {
  preview: {
    de: 'Dein NoBlaze Plus Abonnement wurde gekundigt',
    en: 'Your NoBlaze Plus subscription has been cancelled',
  },
  greeting: {
    de: (name: string) => `Hallo ${name},`,
    en: (name: string) => `Hello ${name},`,
  },
  headline: {
    de: 'Dein Abonnement wurde gekundigt',
    en: 'Your subscription has been cancelled',
  },
  intro: {
    de: 'Wir bestatigen, dass dein NoBlaze Plus Abonnement gekundigt wurde.',
    en: 'We confirm that your NoBlaze Plus subscription has been cancelled.',
  },
  accessUntil: {
    de: (date: string) => `Du hast noch Zugang bis: ${date}`,
    en: (date: string) => `You still have access until: ${date}`,
  },
  whatHappens: {
    title: {
      de: 'Was passiert nach dem Enddatum:',
      en: 'What happens after the end date:',
    },
    items: {
      de: [
        'Du kannst weiterhin die kostenlosen Basis-Features nutzen',
        'Dein Fortschritt und deine Daten bleiben erhalten',
        'Du kannst jederzeit wieder upgraden',
      ],
      en: [
        'You can continue using the free basic features',
        'Your progress and data will be preserved',
        'You can upgrade again anytime',
      ],
    },
  },
  feedback: {
    de: 'Wir wurden uns freuen, wenn du uns mitteilst, warum du gekundigt hast. Dein Feedback hilft uns, NoBlaze besser zu machen.',
    en: "We'd love to know why you cancelled. Your feedback helps us make NoBlaze better.",
  },
  cta: {
    de: 'Feedback geben',
    en: 'Give feedback',
  },
  reactivate: {
    de: 'Mochtest du dein Abonnement doch behalten? Du kannst es jederzeit wieder aktivieren.',
    en: 'Want to keep your subscription after all? You can reactivate it anytime.',
  },
  reactivateCta: {
    de: 'Abonnement reaktivieren',
    en: 'Reactivate subscription',
  },
  signature: {
    de: 'Dein NoBlaze Team',
    en: 'Your NoBlaze Team',
  },
}

export default function SubscriptionCancelled({
  name = 'there',
  endDate = '',
  language = 'de',
}: SubscriptionCancelledProps): React.ReactElement {
  const feedbackUrl = 'mailto:support@noblaze.app?subject=Feedback'
  const reactivateUrl = 'https://noblaze.app/settings'

  return (
    <BaseLayout preview={content.preview[language]} language={language}>
      <Section style={baseStyles.content}>
        {/* Greeting */}
        <Text style={baseStyles.text}>{content.greeting[language](name)}</Text>

        {/* Headline */}
        <Text style={baseStyles.heading}>{content.headline[language]}</Text>

        {/* Intro */}
        <Text style={baseStyles.text}>{content.intro[language]}</Text>

        {/* Access Until */}
        <Section style={baseStyles.card}>
          <Text style={{ ...baseStyles.text, color: colors.gold, fontWeight: '600' as const, margin: '0', textAlign: 'center' }}>
            {content.accessUntil[language](endDate)}
          </Text>
        </Section>

        {/* What Happens */}
        <Text style={{ ...baseStyles.text, fontWeight: '600' as const, marginTop: '24px' }}>
          {content.whatHappens.title[language]}
        </Text>
        {content.whatHappens.items[language].map((item, index) => (
          <Text key={index} style={{ ...baseStyles.text, paddingLeft: '16px' }}>
            <span style={{ color: colors.textMuted, marginRight: '8px' }}>-</span>
            {item}
          </Text>
        ))}

        {/* Divider */}
        <div style={baseStyles.divider} />

        {/* Feedback Request */}
        <Text style={baseStyles.text}>{content.feedback[language]}</Text>

        {/* Feedback CTA */}
        <Section style={{ textAlign: 'center', marginTop: '24px', marginBottom: '24px' }}>
          <Button href={feedbackUrl} style={baseStyles.buttonSecondary}>
            {content.cta[language]}
          </Button>
        </Section>

        {/* Divider */}
        <div style={baseStyles.divider} />

        {/* Reactivate Option */}
        <Text style={{ ...baseStyles.text, textAlign: 'center' }}>
          {content.reactivate[language]}
        </Text>

        {/* Reactivate CTA */}
        <Section style={{ textAlign: 'center', marginTop: '16px', marginBottom: '24px' }}>
          <Button href={reactivateUrl} style={baseStyles.button}>
            {content.reactivateCta[language]}
          </Button>
        </Section>

        {/* Signature */}
        <Text style={{ ...baseStyles.text, marginTop: '24px' }}>
          {content.signature[language]}
        </Text>
      </Section>
    </BaseLayout>
  )
}
