/**
 * Email Send API Route
 * POST /api/email/send - Send a single email
 */

import { prisma } from '../../../lib/prisma'
import {
  sendEmail,
  getEmailSubject,
  type EmailTemplate,
} from '../../../lib/email'
import type { EmailStatus } from '../../../generated/prisma'

interface SendEmailRequest {
  userId: string
  to: string
  template: EmailTemplate
  data: Record<string, unknown>
  language?: 'de' | 'en'
}

export async function POST(request: Request): Promise<Response> {
  try {
    const body = (await request.json()) as SendEmailRequest

    // Validate required fields
    if (!body.userId || !body.to || !body.template) {
      return Response.json(
        { error: 'Missing required fields: userId, to, template' },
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

    // Create email log entry with PENDING status
    const emailLog = await prisma.email_logs.create({
      data: {
        user_id: body.userId,
        template: body.template,
        subject,
        status: 'PENDING' as EmailStatus,
      },
    })

    // Send the email
    const result = await sendEmail({
      to: body.to,
      subject,
      template: body.template,
      data: body.data || {},
      language,
    })

    // Update email log with result
    await prisma.email_logs.update({
      where: { id: emailLog.id },
      data: {
        status: result.success ? ('SENT' as EmailStatus) : ('FAILED' as EmailStatus),
        resend_id: result.messageId || null,
        sent_at: result.success ? new Date() : null,
      },
    })

    if (!result.success) {
      return Response.json(
        {
          success: false,
          error: result.error,
          logId: emailLog.id,
        },
        { status: 500 }
      )
    }

    return Response.json({
      success: true,
      messageId: result.messageId,
      logId: emailLog.id,
    })
  } catch (error) {
    console.error('Email API error:', error)
    return Response.json(
      {
        success: false,
        error: error instanceof Error ? error.message : 'Unknown error',
      },
      { status: 500 }
    )
  }
}
