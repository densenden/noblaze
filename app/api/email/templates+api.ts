/**
 * Email Templates API Route
 * GET /api/email/templates - List all available email templates
 */

import { type EmailTemplate } from '../../../lib/email'

interface TemplateInfo {
  id: EmailTemplate
  name: string
  description: string
  requiredData: string[]
  optionalData: string[]
}

const templates: TemplateInfo[] = [
  {
    id: 'welcome',
    name: 'Welcome Email',
    description: 'Sent when a new user signs up',
    requiredData: ['name'],
    optionalData: [],
  },
  {
    id: 'verify-email',
    name: 'Email Verification',
    description: 'Sent to verify email address',
    requiredData: ['name', 'verificationUrl'],
    optionalData: [],
  },
  {
    id: 'password-reset',
    name: 'Password Reset',
    description: 'Sent when user requests password reset',
    requiredData: ['name', 'resetUrl'],
    optionalData: [],
  },
  {
    id: 'trial-ending',
    name: 'Trial Ending Reminder',
    description: 'Sent on day 5 of trial (2 days remaining)',
    requiredData: ['name', 'daysRemaining'],
    optionalData: [],
  },
  {
    id: 'trial-expired',
    name: 'Trial Expired',
    description: 'Sent when trial period ends',
    requiredData: ['name'],
    optionalData: [],
  },
  {
    id: 'subscription-activated',
    name: 'Subscription Activated',
    description: 'Sent when user subscribes to NoBlaze Plus',
    requiredData: ['name', 'plan'],
    optionalData: [],
  },
  {
    id: 'subscription-cancelled',
    name: 'Subscription Cancelled',
    description: 'Sent when user cancels subscription',
    requiredData: ['name', 'endDate'],
    optionalData: [],
  },
  {
    id: 'payment-failed',
    name: 'Payment Failed',
    description: 'Sent when subscription payment fails',
    requiredData: ['name', 'updatePaymentUrl'],
    optionalData: [],
  },
  {
    id: 'session-milestone',
    name: 'Session Milestone',
    description: 'Sent when user reaches 10, 25, 50, or 100 sessions',
    requiredData: ['name', 'milestone'],
    optionalData: [],
  },
  {
    id: 'weekly-summary',
    name: 'Weekly Summary',
    description: 'Sent every Sunday with weekly stats',
    requiredData: [
      'name',
      'sessionsCompleted',
      'totalMinutes',
      'avgMood',
      'avgCraving',
      'streak',
      'mostUsedCategory',
    ],
    optionalData: [],
  },
]

export async function GET(): Promise<Response> {
  return Response.json({
    success: true,
    count: templates.length,
    templates,
  })
}
