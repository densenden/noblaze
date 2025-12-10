/**
 * Email Service Utility for NoBlaze
 * Uses Resend for transactional email delivery
 * Supports bilingual templates (DE/EN)
 */

import { Resend } from 'resend'

// Lazy initialize Resend client to allow for mocking in tests
let resendClient: Resend | null = null

function getResendClient(): Resend {
  if (!resendClient) {
    resendClient = new Resend(process.env.RESEND_API_KEY)
  }
  return resendClient
}

// Email configuration
export const EMAIL_CONFIG = {
  from: 'NoBlaze <noreply@noblaze.app>',
  replyTo: 'support@noblaze.app',
} as const

// Email template types
export type EmailTemplate =
  | 'welcome'
  | 'verify-email'
  | 'password-reset'
  | 'trial-ending'
  | 'trial-expired'
  | 'subscription-activated'
  | 'subscription-cancelled'
  | 'payment-failed'
  | 'session-milestone'
  | 'weekly-summary'

// Email send result
export interface EmailSendResult {
  success: boolean
  messageId?: string
  error?: string
}

// Email options interface
export interface SendEmailOptions {
  to: string
  subject: string
  template: EmailTemplate
  data: Record<string, unknown>
  language?: 'de' | 'en'
}

/**
 * Get subject line based on template and language
 */
export function getEmailSubject(
  template: EmailTemplate,
  language: 'de' | 'en',
  data?: Record<string, unknown>
): string {
  const subjects: Record<EmailTemplate, Record<'de' | 'en', string>> = {
    welcome: {
      de: 'Willkommen bei NoBlaze',
      en: 'Welcome to NoBlaze',
    },
    'verify-email': {
      de: 'Bestatige deine E-Mail-Adresse',
      en: 'Verify your email address',
    },
    'password-reset': {
      de: 'Setze dein Passwort zuruck',
      en: 'Reset your password',
    },
    'trial-ending': {
      de: 'Deine Testphase endet bald',
      en: 'Your trial is ending soon',
    },
    'trial-expired': {
      de: 'Deine Testphase ist beendet',
      en: 'Your trial has ended',
    },
    'subscription-activated': {
      de: 'Dein NoBlaze Plus ist aktiv',
      en: 'Your NoBlaze Plus is active',
    },
    'subscription-cancelled': {
      de: 'Dein Abonnement wurde gekundigt',
      en: 'Your subscription has been cancelled',
    },
    'payment-failed': {
      de: 'Zahlung fehlgeschlagen',
      en: 'Payment failed',
    },
    'session-milestone': {
      de: `Meilenstein erreicht: ${data?.milestone || ''} Sessions`,
      en: `Milestone reached: ${data?.milestone || ''} sessions`,
    },
    'weekly-summary': {
      de: 'Deine Woche bei NoBlaze',
      en: 'Your week at NoBlaze',
    },
  }

  return subjects[template][language]
}

/**
 * Template import map to avoid dynamic imports
 */
async function getEmailTemplate(template: EmailTemplate): Promise<React.ComponentType<Record<string, unknown>>> {
  switch (template) {
    case 'welcome':
      return (await import('./email-templates/welcome.js')).default
    case 'verify-email':
      return (await import('./email-templates/verify-email.js')).default
    case 'password-reset':
      return (await import('./email-templates/password-reset.js')).default
    case 'trial-ending':
      return (await import('./email-templates/trial-ending.js')).default
    case 'trial-expired':
      return (await import('./email-templates/trial-expired.js')).default
    case 'subscription-activated':
      return (await import('./email-templates/subscription-activated.js')).default
    case 'subscription-cancelled':
      return (await import('./email-templates/subscription-cancelled.js')).default
    case 'payment-failed':
      return (await import('./email-templates/payment-failed.js')).default
    case 'session-milestone':
      return (await import('./email-templates/session-milestone.js')).default
    case 'weekly-summary':
      return (await import('./email-templates/weekly-summary.js')).default
    default:
      throw new Error(`Unknown template: ${template}`)
  }
}

/**
 * Send an email using Resend
 */
export async function sendEmail({
  to,
  subject,
  template,
  data,
  language = 'de',
}: SendEmailOptions): Promise<EmailSendResult> {
  try {
    // Get the template component
    const EmailTemplate = await getEmailTemplate(template)

    // Render the email HTML
    const { render } = await import('@react-email/components')
    const html = await render(EmailTemplate({ ...data, language }))

    // Send the email using Resend
    const resend = getResendClient()
    const result = await resend.emails.send({
      from: EMAIL_CONFIG.from,
      to,
      replyTo: EMAIL_CONFIG.replyTo,
      subject,
      html,
    })

    if (result.error) {
      console.error('Resend error:', result.error)
      return {
        success: false,
        error: result.error.message,
      }
    }

    return {
      success: true,
      messageId: result.data?.id,
    }
  } catch (error) {
    console.error('Email send error:', error)
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error',
    }
  }
}

/**
 * Send a welcome email to a new user
 */
export async function sendWelcomeEmail(
  to: string,
  name: string,
  language: 'de' | 'en' = 'de'
): Promise<EmailSendResult> {
  return sendEmail({
    to,
    subject: getEmailSubject('welcome', language),
    template: 'welcome',
    data: { name },
    language,
  })
}

/**
 * Send email verification email
 */
export async function sendVerificationEmail(
  to: string,
  name: string,
  verificationUrl: string,
  language: 'de' | 'en' = 'de'
): Promise<EmailSendResult> {
  return sendEmail({
    to,
    subject: getEmailSubject('verify-email', language),
    template: 'verify-email',
    data: { name, verificationUrl },
    language,
  })
}

/**
 * Send password reset email
 */
export async function sendPasswordResetEmail(
  to: string,
  name: string,
  resetUrl: string,
  language: 'de' | 'en' = 'de'
): Promise<EmailSendResult> {
  return sendEmail({
    to,
    subject: getEmailSubject('password-reset', language),
    template: 'password-reset',
    data: { name, resetUrl },
    language,
  })
}

/**
 * Send trial ending reminder (Day 5)
 */
export async function sendTrialEndingEmail(
  to: string,
  name: string,
  daysRemaining: number,
  language: 'de' | 'en' = 'de'
): Promise<EmailSendResult> {
  return sendEmail({
    to,
    subject: getEmailSubject('trial-ending', language),
    template: 'trial-ending',
    data: { name, daysRemaining },
    language,
  })
}

/**
 * Send trial expired notification
 */
export async function sendTrialExpiredEmail(
  to: string,
  name: string,
  language: 'de' | 'en' = 'de'
): Promise<EmailSendResult> {
  return sendEmail({
    to,
    subject: getEmailSubject('trial-expired', language),
    template: 'trial-expired',
    data: { name },
    language,
  })
}

/**
 * Send subscription activated confirmation
 */
export async function sendSubscriptionActivatedEmail(
  to: string,
  name: string,
  plan: 'monthly' | 'annual',
  language: 'de' | 'en' = 'de'
): Promise<EmailSendResult> {
  return sendEmail({
    to,
    subject: getEmailSubject('subscription-activated', language),
    template: 'subscription-activated',
    data: { name, plan },
    language,
  })
}

/**
 * Send subscription cancelled notice
 */
export async function sendSubscriptionCancelledEmail(
  to: string,
  name: string,
  endDate: Date,
  language: 'de' | 'en' = 'de'
): Promise<EmailSendResult> {
  return sendEmail({
    to,
    subject: getEmailSubject('subscription-cancelled', language),
    template: 'subscription-cancelled',
    data: { name, endDate: endDate.toLocaleDateString(language === 'de' ? 'de-DE' : 'en-US') },
    language,
  })
}

/**
 * Send payment failed alert
 */
export async function sendPaymentFailedEmail(
  to: string,
  name: string,
  updatePaymentUrl: string,
  language: 'de' | 'en' = 'de'
): Promise<EmailSendResult> {
  return sendEmail({
    to,
    subject: getEmailSubject('payment-failed', language),
    template: 'payment-failed',
    data: { name, updatePaymentUrl },
    language,
  })
}

/**
 * Send session milestone email
 */
export async function sendSessionMilestoneEmail(
  to: string,
  name: string,
  milestone: 10 | 25 | 50 | 100,
  language: 'de' | 'en' = 'de'
): Promise<EmailSendResult> {
  return sendEmail({
    to,
    subject: getEmailSubject('session-milestone', language, { milestone }),
    template: 'session-milestone',
    data: { name, milestone },
    language,
  })
}

/**
 * Send weekly summary email
 */
export async function sendWeeklySummaryEmail(
  to: string,
  name: string,
  stats: {
    sessionsCompleted: number
    totalMinutes: number
    avgMood: number
    avgCraving: number
    streak: number
    mostUsedCategory: string
  },
  language: 'de' | 'en' = 'de'
): Promise<EmailSendResult> {
  return sendEmail({
    to,
    subject: getEmailSubject('weekly-summary', language),
    template: 'weekly-summary',
    data: { name, ...stats },
    language,
  })
}

// For testing purposes - allows resetting the client
export function _resetResendClient(): void {
  resendClient = null
}

export default {
  sendEmail,
  sendWelcomeEmail,
  sendVerificationEmail,
  sendPasswordResetEmail,
  sendTrialEndingEmail,
  sendTrialExpiredEmail,
  sendSubscriptionActivatedEmail,
  sendSubscriptionCancelledEmail,
  sendPaymentFailedEmail,
  sendSessionMilestoneEmail,
  sendWeeklySummaryEmail,
}
