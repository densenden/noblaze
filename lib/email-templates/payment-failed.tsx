/**
 * Payment Failed Email Template
 * Sent when a subscription payment fails
 */

import * as React from 'react'
import { Button, Section, Text } from '@react-email/components'
import BaseLayout, { baseStyles, colors } from './base-layout'

interface PaymentFailedProps {
  name?: string
  updatePaymentUrl?: string
  language?: 'de' | 'en'
}

// Bilingual content
const content = {
  preview: {
    de: 'Wichtig: Deine NoBlaze Zahlung konnte nicht verarbeitet werden',
    en: 'Important: Your NoBlaze payment could not be processed',
  },
  greeting: {
    de: (name: string) => `Hallo ${name},`,
    en: (name: string) => `Hello ${name},`,
  },
  headline: {
    de: 'Zahlung fehlgeschlagen',
    en: 'Payment failed',
  },
  intro: {
    de: 'Wir konnten deine letzte Zahlung fur NoBlaze Plus leider nicht verarbeiten.',
    en: 'We were unable to process your latest payment for NoBlaze Plus.',
  },
  reasons: {
    title: {
      de: 'Mogliche Grunde:',
      en: 'Possible reasons:',
    },
    items: {
      de: [
        'Karte abgelaufen oder ungultig',
        'Nicht genugend Guthaben',
        'Bank hat die Transaktion abgelehnt',
      ],
      en: [
        'Card expired or invalid',
        'Insufficient funds',
        'Bank declined the transaction',
      ],
    },
  },
  action: {
    de: 'Bitte aktualisiere deine Zahlungsinformationen, um deinen Zugang zu behalten.',
    en: 'Please update your payment information to keep your access.',
  },
  cta: {
    de: 'Zahlungsdaten aktualisieren',
    en: 'Update payment details',
  },
  deadline: {
    de: 'Hinweis: Wenn die Zahlung nicht innerhalb von 7 Tagen aktualisiert wird, wird dein Abonnement pausiert.',
    en: 'Note: If payment is not updated within 7 days, your subscription will be paused.',
  },
  help: {
    de: 'Bei Fragen kannst du dich jederzeit an support@noblaze.app wenden.',
    en: 'If you have questions, you can reach us anytime at support@noblaze.app.',
  },
  signature: {
    de: 'Dein NoBlaze Team',
    en: 'Your NoBlaze Team',
  },
}

export default function PaymentFailed({
  name = 'there',
  updatePaymentUrl = 'https://noblaze.app/settings',
  language = 'de',
}: PaymentFailedProps): React.ReactElement {
  return (
    <BaseLayout preview={content.preview[language]} language={language}>
      <Section style={baseStyles.content}>
        {/* Greeting */}
        <Text style={baseStyles.text}>{content.greeting[language](name)}</Text>

        {/* Headline */}
        <Text style={{ ...baseStyles.heading, color: colors.error }}>
          {content.headline[language]}
        </Text>

        {/* Intro */}
        <Text style={baseStyles.text}>{content.intro[language]}</Text>

        {/* Reasons */}
        <Section style={baseStyles.card}>
          <Text style={{ ...baseStyles.text, fontWeight: '600' as const, margin: '0 0 12px 0' }}>
            {content.reasons.title[language]}
          </Text>
          {content.reasons.items[language].map((item, index) => (
            <Text key={index} style={{ ...baseStyles.textSmall, paddingLeft: '16px', margin: '0 0 4px 0' }}>
              <span style={{ color: colors.textMuted, marginRight: '8px' }}>-</span>
              {item}
            </Text>
          ))}
        </Section>

        {/* Action Required */}
        <Text style={{ ...baseStyles.text, fontWeight: '600' as const }}>
          {content.action[language]}
        </Text>

        {/* CTA Button */}
        <Section style={{ textAlign: 'center', marginTop: '24px', marginBottom: '24px' }}>
          <Button href={updatePaymentUrl} style={baseStyles.button}>
            {content.cta[language]}
          </Button>
        </Section>

        {/* Deadline Warning */}
        <Section
          style={{
            backgroundColor: 'rgba(233, 69, 96, 0.1)',
            borderRadius: '8px',
            padding: '16px',
            marginBottom: '24px',
          }}
        >
          <Text style={{ ...baseStyles.textSmall, color: colors.error, margin: '0' }}>
            {content.deadline[language]}
          </Text>
        </Section>

        {/* Help */}
        <Text style={baseStyles.textSmall}>{content.help[language]}</Text>

        {/* Signature */}
        <Text style={{ ...baseStyles.text, marginTop: '24px' }}>
          {content.signature[language]}
        </Text>
      </Section>
    </BaseLayout>
  )
}
