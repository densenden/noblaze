/**
 * Email Verification Template
 * Sent when a user needs to verify their email address
 */

import * as React from 'react'
import { Button, Section, Text } from '@react-email/components'
import BaseLayout, { baseStyles, colors } from './base-layout'

interface VerifyEmailProps {
  name?: string
  verificationUrl?: string
  language?: 'de' | 'en'
}

// Bilingual content
const content = {
  preview: {
    de: 'Bestatige deine E-Mail-Adresse fur NoBlaze',
    en: 'Verify your email address for NoBlaze',
  },
  greeting: {
    de: (name: string) => `Hallo ${name},`,
    en: (name: string) => `Hello ${name},`,
  },
  headline: {
    de: 'Bestatige deine E-Mail-Adresse',
    en: 'Verify your email address',
  },
  intro: {
    de: 'Klicke auf den Button unten, um deine E-Mail-Adresse zu bestatigen und dein Konto zu aktivieren.',
    en: 'Click the button below to verify your email address and activate your account.',
  },
  cta: {
    de: 'E-Mail bestatigen',
    en: 'Verify Email',
  },
  expiry: {
    de: 'Dieser Link ist 24 Stunden gultig.',
    en: 'This link is valid for 24 hours.',
  },
  alternative: {
    de: 'Falls der Button nicht funktioniert, kopiere diesen Link in deinen Browser:',
    en: "If the button doesn't work, copy this link into your browser:",
  },
  ignore: {
    de: 'Wenn du kein NoBlaze-Konto erstellt hast, kannst du diese E-Mail ignorieren.',
    en: "If you didn't create a NoBlaze account, you can ignore this email.",
  },
  signature: {
    de: 'Dein NoBlaze Team',
    en: 'Your NoBlaze Team',
  },
}

export default function VerifyEmail({
  name = 'there',
  verificationUrl = 'https://noblaze.app/verify',
  language = 'de',
}: VerifyEmailProps): React.ReactElement {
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
          <Button href={verificationUrl} style={baseStyles.button}>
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
          {verificationUrl}
        </Text>

        {/* Ignore Notice */}
        <Text style={{ ...baseStyles.textSmall, marginTop: '24px', fontStyle: 'italic' }}>
          {content.ignore[language]}
        </Text>

        {/* Signature */}
        <Text style={{ ...baseStyles.text, marginTop: '24px' }}>
          {content.signature[language]}
        </Text>
      </Section>
    </BaseLayout>
  )
}
