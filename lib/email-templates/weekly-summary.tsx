/**
 * Weekly Summary Email Template
 * Sent every Sunday with the user's weekly stats
 */

import * as React from 'react'
import { Button, Section, Text } from '@react-email/components'
import BaseLayout, { baseStyles, colors } from './base-layout'

interface WeeklySummaryProps {
  name?: string
  sessionsCompleted?: number
  totalMinutes?: number
  avgMood?: number
  avgCraving?: number
  streak?: number
  mostUsedCategory?: string
  language?: 'de' | 'en'
}

// Category translations
const categoryTranslations: Record<string, Record<'de' | 'en', string>> = {
  YOGA: { de: 'Yoga', en: 'Yoga' },
  BREATH: { de: 'Atmung', en: 'Breathwork' },
  MIND: { de: 'Mind', en: 'Mind' },
  SLEEP: { de: 'Schlaf', en: 'Sleep' },
  CREATE: { de: 'Kreativ', en: 'Creative' },
}

// Bilingual content
const content = {
  preview: {
    de: 'Dein Wochenruckblick bei NoBlaze',
    en: 'Your weekly recap at NoBlaze',
  },
  greeting: {
    de: (name: string) => `Hallo ${name},`,
    en: (name: string) => `Hello ${name},`,
  },
  headline: {
    de: 'Deine Woche im Uberblick',
    en: 'Your Week in Review',
  },
  intro: {
    de: 'Hier ist dein personlicher Wochenruckblick. Schau dir an, was du erreicht hast!',
    en: "Here's your personal weekly recap. See what you've accomplished!",
  },
  stats: {
    sessions: {
      label: {
        de: 'Sessions',
        en: 'Sessions',
      },
    },
    minutes: {
      label: {
        de: 'Minuten',
        en: 'Minutes',
      },
    },
    streak: {
      label: {
        de: 'Tage Serie',
        en: 'Day Streak',
      },
    },
  },
  insights: {
    title: {
      de: 'Deine Insights:',
      en: 'Your Insights:',
    },
    mostUsed: {
      de: (category: string) => `Meistgenutzt: ${category}`,
      en: (category: string) => `Most used: ${category}`,
    },
    avgMood: {
      de: (mood: number) => `Durchschnittliche Stimmung: ${mood}/10`,
      en: (mood: number) => `Average mood: ${mood}/10`,
    },
    avgCraving: {
      de: (craving: number) => `Durchschnittliches Verlangen: ${craving}/10`,
      en: (craving: number) => `Average craving: ${craving}/10`,
    },
  },
  encouragement: {
    great: {
      de: 'Starke Woche! Du machst echte Fortschritte.',
      en: "Great week! You're making real progress.",
    },
    good: {
      de: 'Gute Woche! Jede Session zahlt.',
      en: 'Good week! Every session counts.',
    },
    start: {
      de: 'Jede Reise beginnt mit dem ersten Schritt. Diese Woche ist ein neuer Anfang.',
      en: 'Every journey starts with the first step. This week is a fresh start.',
    },
  },
  cta: {
    de: 'Neue Woche starten',
    en: 'Start new week',
  },
  closing: {
    de: 'Auf eine weitere erfolgreiche Woche!',
    en: "Here's to another successful week!",
  },
  signature: {
    de: 'Dein NoBlaze Team',
    en: 'Your NoBlaze Team',
  },
}

export default function WeeklySummary({
  name = 'there',
  sessionsCompleted = 0,
  totalMinutes = 0,
  avgMood = 0,
  avgCraving = 0,
  streak = 0,
  mostUsedCategory = 'BREATH',
  language = 'de',
}: WeeklySummaryProps): React.ReactElement {
  const appUrl = 'https://noblaze.app'

  // Determine encouragement based on sessions
  const getEncouragement = () => {
    if (sessionsCompleted >= 7) return content.encouragement.great[language]
    if (sessionsCompleted >= 3) return content.encouragement.good[language]
    return content.encouragement.start[language]
  }

  const categoryName = categoryTranslations[mostUsedCategory]?.[language] || mostUsedCategory

  return (
    <BaseLayout preview={content.preview[language]} language={language}>
      <Section style={baseStyles.content}>
        {/* Greeting */}
        <Text style={baseStyles.text}>{content.greeting[language](name)}</Text>

        {/* Headline */}
        <Text style={baseStyles.heading}>{content.headline[language]}</Text>

        {/* Intro */}
        <Text style={baseStyles.text}>{content.intro[language]}</Text>

        {/* Stats Grid */}
        <Section
          style={{
            backgroundColor: colors.surfaceSecondary,
            borderRadius: '16px',
            padding: '24px',
            marginTop: '24px',
            marginBottom: '24px',
          }}
        >
          <table
            width="100%"
            cellPadding="0"
            cellSpacing="0"
            style={{ textAlign: 'center' }}
          >
            <tbody>
              <tr>
                <td style={{ width: '33%', padding: '12px 0' }}>
                  <Text style={{ ...baseStyles.statValue, margin: '0' }}>
                    {sessionsCompleted}
                  </Text>
                  <Text style={{ ...baseStyles.statLabel, margin: '4px 0 0 0' }}>
                    {content.stats.sessions.label[language]}
                  </Text>
                </td>
                <td style={{ width: '33%', padding: '12px 0' }}>
                  <Text style={{ ...baseStyles.statValue, margin: '0' }}>
                    {totalMinutes}
                  </Text>
                  <Text style={{ ...baseStyles.statLabel, margin: '4px 0 0 0' }}>
                    {content.stats.minutes.label[language]}
                  </Text>
                </td>
                <td style={{ width: '33%', padding: '12px 0' }}>
                  <Text style={{ ...baseStyles.statValue, margin: '0' }}>{streak}</Text>
                  <Text style={{ ...baseStyles.statLabel, margin: '4px 0 0 0' }}>
                    {content.stats.streak.label[language]}
                  </Text>
                </td>
              </tr>
            </tbody>
          </table>
        </Section>

        {/* Insights */}
        <Text style={{ ...baseStyles.text, fontWeight: '600' as const }}>
          {content.insights.title[language]}
        </Text>
        <Section style={baseStyles.card}>
          <Text style={{ ...baseStyles.textSmall, margin: '0 0 8px 0' }}>
            <span style={{ color: colors.gold }}>*</span>{' '}
            {content.insights.mostUsed[language](categoryName)}
          </Text>
          {avgMood > 0 && (
            <Text style={{ ...baseStyles.textSmall, margin: '0 0 8px 0' }}>
              <span style={{ color: colors.gold }}>*</span>{' '}
              {content.insights.avgMood[language](avgMood)}
            </Text>
          )}
          {avgCraving > 0 && (
            <Text style={{ ...baseStyles.textSmall, margin: '0' }}>
              <span style={{ color: colors.gold }}>*</span>{' '}
              {content.insights.avgCraving[language](avgCraving)}
            </Text>
          )}
        </Section>

        {/* Encouragement */}
        <Text
          style={{
            ...baseStyles.text,
            fontStyle: 'italic',
            color: colors.gold,
            textAlign: 'center',
            marginTop: '24px',
          }}
        >
          {getEncouragement()}
        </Text>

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
