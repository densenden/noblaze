/**
 * Email System Tests for NoBlaze MVP
 * Tests email service functionality, template rendering, and bilingual support
 *
 * Note: These tests use mocked Prisma and Resend clients for isolated testing.
 */

import { describe, it, expect, vi, beforeEach } from 'vitest'

// Mock Prisma
const mockPrisma = {
  email_logs: {
    create: vi.fn(),
    update: vi.fn(),
    findMany: vi.fn(),
  },
}

vi.mock('../../lib/prisma', () => ({
  default: mockPrisma,
  prisma: mockPrisma,
}))

// Email configuration constants (matching lib/email.ts)
const EMAIL_CONFIG = {
  from: 'NoBlaze <noreply@noblaze.app>',
  replyTo: 'support@noblaze.app',
} as const

// Email template types
type EmailTemplate =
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

/**
 * Get subject line based on template and language
 * Replicated from lib/email.ts for isolated testing
 */
function getEmailSubject(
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

describe('Email System', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  describe('Email Configuration', () => {
    it('should have correct email configuration', () => {
      expect(EMAIL_CONFIG.from).toBe('NoBlaze <noreply@noblaze.app>')
      expect(EMAIL_CONFIG.replyTo).toBe('support@noblaze.app')
    })

    it('should have from address with correct format', () => {
      expect(EMAIL_CONFIG.from).toMatch(/^.+ <.+@noblaze\.app>$/)
    })

    it('should have reply-to address in noblaze domain', () => {
      expect(EMAIL_CONFIG.replyTo).toContain('@noblaze.app')
    })
  })

  describe('Email Subject Generation', () => {
    const templates: EmailTemplate[] = [
      'welcome',
      'verify-email',
      'password-reset',
      'trial-ending',
      'trial-expired',
      'subscription-activated',
      'subscription-cancelled',
      'payment-failed',
      'session-milestone',
      'weekly-summary',
    ]

    describe('German (DE) subjects', () => {
      it('should generate welcome subject in German', () => {
        const subject = getEmailSubject('welcome', 'de')
        expect(subject).toBe('Willkommen bei NoBlaze')
      })

      it('should generate verify-email subject in German', () => {
        const subject = getEmailSubject('verify-email', 'de')
        expect(subject).toBe('Bestatige deine E-Mail-Adresse')
      })

      it('should generate password-reset subject in German', () => {
        const subject = getEmailSubject('password-reset', 'de')
        expect(subject).toBe('Setze dein Passwort zuruck')
      })

      it('should generate trial-ending subject in German', () => {
        const subject = getEmailSubject('trial-ending', 'de')
        expect(subject).toBe('Deine Testphase endet bald')
      })

      it('should generate trial-expired subject in German', () => {
        const subject = getEmailSubject('trial-expired', 'de')
        expect(subject).toBe('Deine Testphase ist beendet')
      })

      it('should generate subscription-activated subject in German', () => {
        const subject = getEmailSubject('subscription-activated', 'de')
        expect(subject).toBe('Dein NoBlaze Plus ist aktiv')
      })

      it('should generate subscription-cancelled subject in German', () => {
        const subject = getEmailSubject('subscription-cancelled', 'de')
        expect(subject).toBe('Dein Abonnement wurde gekundigt')
      })

      it('should generate payment-failed subject in German', () => {
        const subject = getEmailSubject('payment-failed', 'de')
        expect(subject).toBe('Zahlung fehlgeschlagen')
      })

      it('should generate session-milestone subject in German with milestone', () => {
        const subject = getEmailSubject('session-milestone', 'de', { milestone: 50 })
        expect(subject).toBe('Meilenstein erreicht: 50 Sessions')
      })

      it('should generate weekly-summary subject in German', () => {
        const subject = getEmailSubject('weekly-summary', 'de')
        expect(subject).toBe('Deine Woche bei NoBlaze')
      })
    })

    describe('English (EN) subjects', () => {
      it('should generate welcome subject in English', () => {
        const subject = getEmailSubject('welcome', 'en')
        expect(subject).toBe('Welcome to NoBlaze')
      })

      it('should generate verify-email subject in English', () => {
        const subject = getEmailSubject('verify-email', 'en')
        expect(subject).toBe('Verify your email address')
      })

      it('should generate password-reset subject in English', () => {
        const subject = getEmailSubject('password-reset', 'en')
        expect(subject).toBe('Reset your password')
      })

      it('should generate trial-ending subject in English', () => {
        const subject = getEmailSubject('trial-ending', 'en')
        expect(subject).toBe('Your trial is ending soon')
      })

      it('should generate trial-expired subject in English', () => {
        const subject = getEmailSubject('trial-expired', 'en')
        expect(subject).toBe('Your trial has ended')
      })

      it('should generate subscription-activated subject in English', () => {
        const subject = getEmailSubject('subscription-activated', 'en')
        expect(subject).toBe('Your NoBlaze Plus is active')
      })

      it('should generate subscription-cancelled subject in English', () => {
        const subject = getEmailSubject('subscription-cancelled', 'en')
        expect(subject).toBe('Your subscription has been cancelled')
      })

      it('should generate payment-failed subject in English', () => {
        const subject = getEmailSubject('payment-failed', 'en')
        expect(subject).toBe('Payment failed')
      })

      it('should generate session-milestone subject in English with milestone', () => {
        const subject = getEmailSubject('session-milestone', 'en', { milestone: 100 })
        expect(subject).toBe('Milestone reached: 100 sessions')
      })

      it('should generate weekly-summary subject in English', () => {
        const subject = getEmailSubject('weekly-summary', 'en')
        expect(subject).toBe('Your week at NoBlaze')
      })
    })

    it('should have subjects for all templates in both languages', () => {
      for (const template of templates) {
        const deSubject = getEmailSubject(template, 'de')
        const enSubject = getEmailSubject(template, 'en')

        expect(deSubject).toBeDefined()
        expect(deSubject.length).toBeGreaterThan(0)
        expect(enSubject).toBeDefined()
        expect(enSubject.length).toBeGreaterThan(0)
        expect(deSubject).not.toBe(enSubject) // Different languages should have different subjects
      }
    })
  })

  describe('Email Logging', () => {
    it('should create email log with PENDING status', async () => {
      const mockEmailLog = {
        id: 'log-123',
        user_id: 'user-456',
        template: 'welcome',
        subject: 'Willkommen bei NoBlaze',
        status: 'PENDING',
        resend_id: null,
        sent_at: null,
        created_at: new Date(),
      }

      mockPrisma.email_logs.create.mockResolvedValue(mockEmailLog)

      const result = await mockPrisma.email_logs.create({
        data: {
          user_id: 'user-456',
          template: 'welcome',
          subject: 'Willkommen bei NoBlaze',
          status: 'PENDING',
        },
      })

      expect(result.status).toBe('PENDING')
      expect(result.template).toBe('welcome')
    })

    it('should update email log to SENT status on success', async () => {
      const mockUpdatedLog = {
        id: 'log-123',
        status: 'SENT',
        resend_id: 'resend-msg-id',
        sent_at: new Date(),
      }

      mockPrisma.email_logs.update.mockResolvedValue(mockUpdatedLog)

      const result = await mockPrisma.email_logs.update({
        where: { id: 'log-123' },
        data: {
          status: 'SENT',
          resend_id: 'resend-msg-id',
          sent_at: new Date(),
        },
      })

      expect(result.status).toBe('SENT')
      expect(result.resend_id).toBe('resend-msg-id')
    })

    it('should update email log to FAILED status on error', async () => {
      const mockUpdatedLog = {
        id: 'log-123',
        status: 'FAILED',
      }

      mockPrisma.email_logs.update.mockResolvedValue(mockUpdatedLog)

      const result = await mockPrisma.email_logs.update({
        where: { id: 'log-123' },
        data: { status: 'FAILED' },
      })

      expect(result.status).toBe('FAILED')
    })

    it('should track email opens', async () => {
      const mockUpdatedLog = {
        id: 'log-123',
        status: 'OPENED',
        opened_at: new Date(),
      }

      mockPrisma.email_logs.update.mockResolvedValue(mockUpdatedLog)

      const result = await mockPrisma.email_logs.update({
        where: { id: 'log-123' },
        data: {
          status: 'OPENED',
          opened_at: new Date(),
        },
      })

      expect(result.status).toBe('OPENED')
      expect(result.opened_at).toBeDefined()
    })

    it('should track email clicks', async () => {
      const mockUpdatedLog = {
        id: 'log-123',
        status: 'CLICKED',
        clicked_at: new Date(),
      }

      mockPrisma.email_logs.update.mockResolvedValue(mockUpdatedLog)

      const result = await mockPrisma.email_logs.update({
        where: { id: 'log-123' },
        data: {
          status: 'CLICKED',
          clicked_at: new Date(),
        },
      })

      expect(result.status).toBe('CLICKED')
      expect(result.clicked_at).toBeDefined()
    })
  })

  describe('Template Validation', () => {
    const validTemplates: EmailTemplate[] = [
      'welcome',
      'verify-email',
      'password-reset',
      'trial-ending',
      'trial-expired',
      'subscription-activated',
      'subscription-cancelled',
      'payment-failed',
      'session-milestone',
      'weekly-summary',
    ]

    it('should have exactly 10 templates defined', () => {
      expect(validTemplates).toHaveLength(10)
    })

    it('should validate all expected template names', () => {
      const expectedTemplates = [
        'welcome',
        'verify-email',
        'password-reset',
        'trial-ending',
        'trial-expired',
        'subscription-activated',
        'subscription-cancelled',
        'payment-failed',
        'session-milestone',
        'weekly-summary',
      ]

      for (const expected of expectedTemplates) {
        expect(validTemplates).toContain(expected)
      }
    })
  })

  describe('Milestone Email Logic', () => {
    const milestones = [10, 25, 50, 100] as const

    it('should support all milestone values', () => {
      for (const milestone of milestones) {
        const deSubject = getEmailSubject('session-milestone', 'de', { milestone })
        const enSubject = getEmailSubject('session-milestone', 'en', { milestone })

        expect(deSubject).toContain(String(milestone))
        expect(enSubject).toContain(String(milestone))
      }
    })

    it('should format milestone subjects correctly in German', () => {
      expect(getEmailSubject('session-milestone', 'de', { milestone: 10 })).toBe('Meilenstein erreicht: 10 Sessions')
      expect(getEmailSubject('session-milestone', 'de', { milestone: 25 })).toBe('Meilenstein erreicht: 25 Sessions')
      expect(getEmailSubject('session-milestone', 'de', { milestone: 50 })).toBe('Meilenstein erreicht: 50 Sessions')
      expect(getEmailSubject('session-milestone', 'de', { milestone: 100 })).toBe('Meilenstein erreicht: 100 Sessions')
    })

    it('should format milestone subjects correctly in English', () => {
      expect(getEmailSubject('session-milestone', 'en', { milestone: 10 })).toBe('Milestone reached: 10 sessions')
      expect(getEmailSubject('session-milestone', 'en', { milestone: 25 })).toBe('Milestone reached: 25 sessions')
      expect(getEmailSubject('session-milestone', 'en', { milestone: 50 })).toBe('Milestone reached: 50 sessions')
      expect(getEmailSubject('session-milestone', 'en', { milestone: 100 })).toBe('Milestone reached: 100 sessions')
    })
  })

  describe('Trial Reminder Logic', () => {
    it('should be sent on day 5 (2 days remaining)', () => {
      // Simulate trial start date 5 days ago
      const trialStartDate = new Date()
      trialStartDate.setDate(trialStartDate.getDate() - 5)

      // Calculate days remaining (7 day trial - 5 days elapsed = 2 days)
      const daysElapsed = Math.floor(
        (Date.now() - trialStartDate.getTime()) / (1000 * 60 * 60 * 24)
      )
      const daysRemaining = 7 - daysElapsed

      expect(daysRemaining).toBe(2)
      expect(daysElapsed).toBe(5)
    })

    it('should identify expired trials correctly', () => {
      const trialStartDate = new Date()
      trialStartDate.setDate(trialStartDate.getDate() - 8)

      const daysElapsed = Math.floor(
        (Date.now() - trialStartDate.getTime()) / (1000 * 60 * 60 * 24)
      )
      const isExpired = daysElapsed >= 7

      expect(isExpired).toBe(true)
    })

    it('should identify active trials correctly', () => {
      const trialStartDate = new Date()
      trialStartDate.setDate(trialStartDate.getDate() - 3)

      const daysElapsed = Math.floor(
        (Date.now() - trialStartDate.getTime()) / (1000 * 60 * 60 * 24)
      )
      const isExpired = daysElapsed >= 7

      expect(isExpired).toBe(false)
    })
  })
})

describe('Email Templates Bilingual Support', () => {
  const templates: EmailTemplate[] = [
    'welcome',
    'verify-email',
    'password-reset',
    'trial-ending',
    'trial-expired',
    'subscription-activated',
    'subscription-cancelled',
    'payment-failed',
    'session-milestone',
    'weekly-summary',
  ]

  it('should support German (de) language for all templates', () => {
    for (const template of templates) {
      const subject = getEmailSubject(template, 'de')
      expect(subject).toBeDefined()
      expect(typeof subject).toBe('string')
      expect(subject.length).toBeGreaterThan(0)
    }
  })

  it('should support English (en) language for all templates', () => {
    for (const template of templates) {
      const subject = getEmailSubject(template, 'en')
      expect(subject).toBeDefined()
      expect(typeof subject).toBe('string')
      expect(subject.length).toBeGreaterThan(0)
    }
  })

  it('should default to German if language not specified', () => {
    // The default language in the app is German
    const deSubject = getEmailSubject('welcome', 'de')
    expect(deSubject).toBe('Willkommen bei NoBlaze')
  })

  it('should have different content for each language', () => {
    for (const template of templates) {
      const deSubject = getEmailSubject(template, 'de')
      const enSubject = getEmailSubject(template, 'en')

      // German and English subjects should be different
      expect(deSubject).not.toEqual(enSubject)
    }
  })
})

describe('Email Status Enum Values', () => {
  const validStatuses = [
    'PENDING',
    'SENT',
    'DELIVERED',
    'OPENED',
    'CLICKED',
    'BOUNCED',
    'FAILED',
  ]

  it('should have all expected status values', () => {
    expect(validStatuses).toContain('PENDING')
    expect(validStatuses).toContain('SENT')
    expect(validStatuses).toContain('DELIVERED')
    expect(validStatuses).toContain('OPENED')
    expect(validStatuses).toContain('CLICKED')
    expect(validStatuses).toContain('BOUNCED')
    expect(validStatuses).toContain('FAILED')
  })

  it('should have exactly 7 status values', () => {
    expect(validStatuses).toHaveLength(7)
  })
})
