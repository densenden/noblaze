/**
 * Session Milestone Email Template
 * Sent when a user reaches session milestones (10, 25, 50, 100)
 */

import * as React from 'react'
import { Button, Section, Text } from '@react-email/components'
import BaseLayout, { baseStyles, colors } from './base-layout'

interface SessionMilestoneProps {
  name?: string
  milestone?: 10 | 25 | 50 | 100
  language?: 'de' | 'en'
}

// Milestone-specific content
const milestoneContent = {
  10: {
    emoji: '*',
    message: {
      de: 'Die ersten 10 Sessions sind geschafft! Du baust gerade eine starke Gewohnheit auf.',
      en: "The first 10 sessions are done! You're building a strong habit.",
    },
    encouragement: {
      de: 'Jede Session ist ein Schritt in die richtige Richtung.',
      en: 'Every session is a step in the right direction.',
    },
  },
  25: {
    emoji: '*',
    message: {
      de: '25 Sessions - das ist beachtlich! Du zeigst echte Ausdauer.',
      en: "25 sessions - that's impressive! You're showing real persistence.",
    },
    encouragement: {
      de: 'Dein Einsatz zahlt sich aus. Bleib dran!',
      en: "Your effort is paying off. Keep going!",
    },
  },
  50: {
    emoji: '*',
    message: {
      de: '50 Sessions! Du hast bewiesen, dass du es ernst meinst mit der Veranderung.',
      en: "50 sessions! You've proven that you're serious about change.",
    },
    encouragement: {
      de: 'Das ist eine echte Transformation. Sei stolz auf dich.',
      en: "This is real transformation. Be proud of yourself.",
    },
  },
  100: {
    emoji: '*',
    message: {
      de: '100 Sessions - ein echtes Meilenstein! Du bist ein NoBlaze Champion.',
      en: "100 sessions - a true milestone! You're a NoBlaze champion.",
    },
    encouragement: {
      de: 'Du hast gezeigt, was moglich ist. Inspirierend!',
      en: "You've shown what's possible. Inspiring!",
    },
  },
}

// Bilingual content
const content = {
  preview: {
    de: (milestone: number) => `Meilenstein erreicht: ${milestone} Sessions bei NoBlaze!`,
    en: (milestone: number) => `Milestone reached: ${milestone} sessions at NoBlaze!`,
  },
  greeting: {
    de: (name: string) => `Hallo ${name},`,
    en: (name: string) => `Hello ${name},`,
  },
  headline: {
    de: (milestone: number) => `${milestone} Sessions erreicht!`,
    en: (milestone: number) => `${milestone} Sessions completed!`,
  },
  stats: {
    title: {
      de: 'Deine Reise in Zahlen:',
      en: 'Your journey in numbers:',
    },
    sessions: {
      de: 'Sessions abgeschlossen',
      en: 'Sessions completed',
    },
    commitment: {
      de: 'Das zeigt echtes Commitment',
      en: 'That shows real commitment',
    },
  },
  cta: {
    de: 'Nachste Session starten',
    en: 'Start next session',
  },
  closing: {
    de: 'Weiter so! Die nachste Meilenstein wartet schon.',
    en: 'Keep it up! The next milestone is waiting.',
  },
  signature: {
    de: 'Dein NoBlaze Team',
    en: 'Your NoBlaze Team',
  },
}

export default function SessionMilestone({
  name = 'there',
  milestone = 10,
  language = 'de',
}: SessionMilestoneProps): React.ReactElement {
  const appUrl = 'https://noblaze.app'
  const milestoneData = milestoneContent[milestone]

  return (
    <BaseLayout preview={content.preview[language](milestone)} language={language}>
      <Section style={baseStyles.content}>
        {/* Greeting */}
        <Text style={baseStyles.text}>{content.greeting[language](name)}</Text>

        {/* Headline with Celebration */}
        <Section style={{ textAlign: 'center', marginBottom: '24px' }}>
          <Text style={{ fontSize: '48px', margin: '0 0 16px 0' }}>{milestoneData.emoji}</Text>
          <Text style={{ ...baseStyles.heading, color: colors.gold }}>
            {content.headline[language](milestone)}
          </Text>
        </Section>

        {/* Milestone Message */}
        <Text style={{ ...baseStyles.text, textAlign: 'center', fontSize: '18px' }}>
          {milestoneData.message[language]}
        </Text>

        {/* Encouragement */}
        <Text
          style={{
            ...baseStyles.text,
            textAlign: 'center',
            fontStyle: 'italic',
            color: colors.gold,
          }}
        >
          {milestoneData.encouragement[language]}
        </Text>

        {/* Stats Card */}
        <Section
          style={{
            ...baseStyles.card,
            textAlign: 'center',
            marginTop: '32px',
          }}
        >
          <Text style={{ ...baseStyles.textSmall, margin: '0 0 8px 0' }}>
            {content.stats.title[language]}
          </Text>
          <Text style={baseStyles.statValue}>{milestone}</Text>
          <Text style={baseStyles.statLabel}>{content.stats.sessions[language]}</Text>
          <Text
            style={{
              ...baseStyles.textSmall,
              marginTop: '16px',
              color: colors.success,
            }}
          >
            {content.stats.commitment[language]}
          </Text>
        </Section>

        {/* CTA Button */}
        <Section style={{ textAlign: 'center', marginTop: '32px', marginBottom: '24px' }}>
          <Button href={appUrl} style={baseStyles.button}>
            {content.cta[language]}
          </Button>
        </Section>

        {/* Closing */}
        <Text style={{ ...baseStyles.text, textAlign: 'center' }}>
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
