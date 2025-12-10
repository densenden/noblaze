/**
 * Email Test API Route
 * POST /api/email/test - Send a test email (protected by secret)
 */

import { sendEmail, getEmailSubject, type EmailTemplate } from '../../../lib/email'

interface TestEmailRequest {
  secret: string
  to: string
  template: EmailTemplate
  data?: Record<string, unknown>
  language?: 'de' | 'en'
}

export async function POST(request: Request): Promise<Response> {
  try {
    const body = (await request.json()) as TestEmailRequest

    // Verify test secret
    const testSecret = process.env.EMAIL_TEST_SECRET
    if (!testSecret || body.secret !== testSecret) {
      return Response.json(
        { error: 'Invalid or missing test secret' },
        { status: 401 }
      )
    }

    // Validate required fields
    if (!body.to || !body.template) {
      return Response.json(
        { error: 'Missing required fields: to, template' },
        { status: 400 }
      )
    }

    // Validate template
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

    if (!validTemplates.includes(body.template)) {
      return Response.json(
        { error: `Invalid template. Valid templates: ${validTemplates.join(', ')}` },
        { status: 400 }
      )
    }

    const language = body.language || 'de'
    const subject = getEmailSubject(body.template, language, body.data)

    // Default test data for each template
    const defaultTestData: Record<EmailTemplate, Record<string, unknown>> = {
      welcome: { name: 'Test User' },
      'verify-email': {
        name: 'Test User',
        verificationUrl: 'https://noblaze.app/verify?token=test123',
      },
      'password-reset': {
        name: 'Test User',
        resetUrl: 'https://noblaze.app/reset?token=test123',
      },
      'trial-ending': { name: 'Test User', daysRemaining: 2 },
      'trial-expired': { name: 'Test User' },
      'subscription-activated': { name: 'Test User', plan: 'monthly' },
      'subscription-cancelled': { name: 'Test User', endDate: '31.12.2025' },
      'payment-failed': {
        name: 'Test User',
        updatePaymentUrl: 'https://noblaze.app/billing',
      },
      'session-milestone': { name: 'Test User', milestone: 25 },
      'weekly-summary': {
        name: 'Test User',
        sessionsCompleted: 7,
        totalMinutes: 45,
        avgMood: 7.5,
        avgCraving: 3.2,
        streak: 5,
        mostUsedCategory: 'Breathwork',
      },
    }

    const data = body.data || defaultTestData[body.template]

    // Send the test email
    const result = await sendEmail({
      to: body.to,
      subject: `[TEST] ${subject}`,
      template: body.template,
      data,
      language,
    })

    if (!result.success) {
      return Response.json(
        {
          success: false,
          error: result.error,
        },
        { status: 500 }
      )
    }

    return Response.json({
      success: true,
      messageId: result.messageId,
      template: body.template,
      language,
      to: body.to,
    })
  } catch (error) {
    console.error('Test email API error:', error)
    return Response.json(
      {
        success: false,
        error: error instanceof Error ? error.message : 'Unknown error',
      },
      { status: 500 }
    )
  }
}
