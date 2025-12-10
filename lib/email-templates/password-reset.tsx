/**
 * Password Reset Email Template
 * Sent when a user requests to reset their password
 */

import * as React from 'react'
import { Button, Section, Text } from '@react-email/components'
import BaseLayout, { baseStyles, colors } from './base-layout'

interface PasswordResetProps {
  name?: string
  resetUrl?: string
  language?: 'de' | 'en'
}

// Bilingual content
const content = {
  preview: {
    de: 'Setze dein NoBlaze Passwort zuruck',
    en: 'Reset your NoBlaze password',
  },
  greeting: {
    de: (name: string) => `Hallo ${name},`,
    en: (name: string) => `Hello ${name},`,
  },
  headline: {
    de: 'Passwort zurucksetzen',
    en: 'Reset your password',
  },
  intro: {
    de: 'Wir haben eine Anfrage erhalten, dein Passwort zuruckzusetzen. Klicke auf den Button unten, um ein neues Passwort zu erstellen.',
    en: "We received a request to reset your password. Click the button below to create a new password.",
  },
  cta: {
    de: 'Neues Passwort erstellen',
    en: 'Create new password',
  },
  expiry: {
    de: 'Dieser Link ist 1 Stunde gultig.',
    en: 'This link is valid for 1 hour.',
  },
  alternative: {
    de: 'Falls der Button nicht funktioniert, kopiere diesen Link in deinen Browser:',
    en: "If the button doesn't work, copy this link into your browser:",
  },
  notYou: {
    de: 'Wenn du diese Anfrage nicht gestellt hast, ignoriere diese E-Mail. Dein Passwort bleibt unverandert.',
    en: "If you didn't request this, ignore this email. Your password will remain unchanged.",
  },
  security: {
    de: 'Aus Sicherheitsgrunden: Wir werden dich niemals nach deinem Passwort fragen.',
    en: 'For security: We will never ask you for your password.',
  },
  signature: {
    de: 'Dein NoBlaze Team',
    en: 'Your NoBlaze Team',
  },
}

export default function PasswordReset({
  name = 'there',
  resetUrl = 'https://noblaze.app/reset-password',
  language = 'de',
}: PasswordResetProps): React.ReactElement {
  return (
    <BaseLayout preview={content.preview[language]} language={language}>
      <Section style={baseStyles.content}>
        {/* Greeting */}
        <Text style={baseStyles.text}>{content.greeting[language](name)}</Text>

        {/* Headline */}
        <Text style={baseStyles.heading}>{content.headline[language]}</Text>

        {/* Intro */}
        <Text style={baseStyles.text}>{content.intro[language]}</Text>

        {/* CTA Button */}
        <Section style={{ textAlign: 'center', marginTop: '32px', marginBottom: '24px' }}>
          <Button href={resetUrl} style={baseStyles.button}>
            {content.cta[language]}
          </Button>
        </Section>

        {/* Expiry Notice */}
        <Text style={{ ...baseStyles.textSmall, textAlign: 'center' }}>
          {content.expiry[language]}
        </Text>

        {/* Divider */}
        <div style={baseStyles.divider} />

        {/* Alternative Link */}
        <Text style={baseStyles.textSmall}>{content.alternative[language]}</Text>
        <Text
          style={{
            ...baseStyles.textSmall,
            color: colors.gold,
            wordBreak: 'break-all',
          }}
        >
          {resetUrl}
        </Text>

        {/* Not You Notice */}
        <Text style={{ ...baseStyles.textSmall, marginTop: '24px', fontStyle: 'italic' }}>
          {content.notYou[language]}
        </Text>

        {/* Security Notice */}
        <Text style={{ ...baseStyles.textSmall, color: colors.gold }}>
          {content.security[language]}
        </Text>

        {/* Signature */}
        <Text style={{ ...baseStyles.text, marginTop: '24px' }}>
          {content.signature[language]}
        </Text>
      </Section>
    </BaseLayout>
  )
}
