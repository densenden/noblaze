/**
 * Admin User Detail Page
 * Shows user profile, subscription history, session activity
 * Provides admin actions: extend trial, grant subscription, send email, delete
 */

'use client'

export const dynamic = 'force-dynamic'

import { useState, useEffect } from 'react'
import { useParams, useRouter } from 'next/navigation'
import Link from 'next/link'
import {
  ArrowLeft,
  Mail,
  Calendar,
  Clock,
  Activity,
  CreditCard,
  Trash2,
  Gift,
  Send,
  AlertTriangle,
  CheckCircle,
  X,
} from 'lucide-react'

// Types
interface UserDetail {
  id: string
  email: string
  name: string | null
  avatar: string | null
  status: 'trial' | 'active' | 'expired' | 'cancelled'
  plan: 'free' | 'monthly' | 'annual' | null
  language: 'de' | 'en'
  trialStartDate: Date | null
  trialEndDate: Date | null
  subscriptionStartDate: Date | null
  subscriptionEndDate: Date | null
  joinedAt: Date
  lastActiveAt: Date | null
  totalSessions: number
  favoriteCategory: string | null
  stripeCustomerId: string | null
}

interface SessionRecord {
  id: string
  sessionTitle: string
  category: string
  duration: number
  completedAt: Date
  moodBefore: number | null
  moodAfter: number | null
}

interface SubscriptionEvent {
  id: string
  type: 'trial_start' | 'subscription' | 'cancellation' | 'renewal' | 'payment_failed'
  description: string
  timestamp: Date
}

// Mock data
const mockUser: UserDetail = {
  id: '1',
  email: 'max@example.com',
  name: 'Max Mustermann',
  avatar: null,
  status: 'active',
  plan: 'monthly',
  language: 'de',
  trialStartDate: new Date('2024-11-08'),
  trialEndDate: new Date('2024-11-15'),
  subscriptionStartDate: new Date('2024-11-15'),
  subscriptionEndDate: null,
  joinedAt: new Date('2024-11-08'),
  lastActiveAt: new Date('2024-12-08'),
  totalSessions: 24,
  favoriteCategory: 'Breath',
  stripeCustomerId: 'cus_Abc123',
}

const mockSessions: SessionRecord[] = [
  {
    id: '1',
    sessionTitle: 'Box Breathing',
    category: 'Breath',
    duration: 5,
    completedAt: new Date('2024-12-08T14:30:00'),
    moodBefore: 4,
    moodAfter: 7,
  },
  {
    id: '2',
    sessionTitle: 'Morning Wake-Up Flow',
    category: 'Yoga',
    duration: 7,
    completedAt: new Date('2024-12-08T07:15:00'),
    moodBefore: 5,
    moodAfter: 8,
  },
  {
    id: '3',
    sessionTitle: 'Urge Surfing',
    category: 'Mind',
    duration: 5,
    completedAt: new Date('2024-12-07T20:00:00'),
    moodBefore: 3,
    moodAfter: 6,
  },
]

const mockSubscriptionHistory: SubscriptionEvent[] = [
  {
    id: '1',
    type: 'subscription',
    description: 'Upgraded to NoBlaze Plus (Monthly)',
    timestamp: new Date('2024-11-15'),
  },
  {
    id: '2',
    type: 'trial_start',
    description: 'Started 7-day free trial',
    timestamp: new Date('2024-11-08'),
  },
]

// Modal component
function Modal({
  isOpen,
  onClose,
  title,
  children,
}: {
  isOpen: boolean
  onClose: () => void
  title: string
  children: React.ReactNode
}) {
  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/50" onClick={onClose} />
      <div className="relative bg-[#1A1A1A] rounded-xl border border-white/10 w-full max-w-md mx-4 p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-white">{title}</h3>
          <button
            onClick={onClose}
            className="p-1 text-white/40 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        {children}
      </div>
    </div>
  )
}

export default function AdminUserDetailPage() {
  const params = useParams()
  const router = useRouter()
  const userId = params.id as string

  const [user, setUser] = useState<UserDetail | null>(mockUser)
  const [sessions, setSessions] = useState<SessionRecord[]>(mockSessions)
  const [subscriptionHistory, setSubscriptionHistory] =
    useState<SubscriptionEvent[]>(mockSubscriptionHistory)
  const [isLoading, setIsLoading] = useState(false)

  // Modal states
  const [extendTrialModal, setExtendTrialModal] = useState(false)
  const [grantSubModal, setGrantSubModal] = useState(false)
  const [sendEmailModal, setSendEmailModal] = useState(false)
  const [deleteModal, setDeleteModal] = useState(false)

  // Action form states
  const [extendDays, setExtendDays] = useState(7)
  const [grantPlan, setGrantPlan] = useState<'monthly' | 'annual'>('monthly')
  const [grantDuration, setGrantDuration] = useState(1)
  const [emailSubject, setEmailSubject] = useState('')
  const [emailContent, setEmailContent] = useState('')

  // Format date
  const formatDate = (date: Date | null) => {
    if (!date) return '-'
    return date.toLocaleDateString('de-DE', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
    })
  }

  const formatDateTime = (date: Date) => {
    return date.toLocaleDateString('de-DE', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    })
  }

  // Action handlers
  const handleExtendTrial = async () => {
    setIsLoading(true)
    try {
      // API call would go here
      // await fetch(`/api/admin/users/${userId}/extend-trial`, {
      //   method: 'POST',
      //   body: JSON.stringify({ days: extendDays }),
      // })
      console.log(`Extending trial by ${extendDays} days`)
      setExtendTrialModal(false)
    } catch (error) {
      console.error('Failed to extend trial:', error)
    } finally {
      setIsLoading(false)
    }
  }

  const handleGrantSubscription = async () => {
    setIsLoading(true)
    try {
      console.log(`Granting ${grantPlan} subscription for ${grantDuration} months`)
      setGrantSubModal(false)
    } catch (error) {
      console.error('Failed to grant subscription:', error)
    } finally {
      setIsLoading(false)
    }
  }

  const handleSendEmail = async () => {
    setIsLoading(true)
    try {
      console.log(`Sending email: ${emailSubject}`)
      setSendEmailModal(false)
      setEmailSubject('')
      setEmailContent('')
    } catch (error) {
      console.error('Failed to send email:', error)
    } finally {
      setIsLoading(false)
    }
  }

  const handleDeleteUser = async () => {
    setIsLoading(true)
    try {
      console.log(`Deleting user ${userId}`)
      setDeleteModal(false)
      router.push('/admin/users')
    } catch (error) {
      console.error('Failed to delete user:', error)
    } finally {
      setIsLoading(false)
    }
  }

  if (!user) {
    return (
      <div className="flex items-center justify-center h-64">
        <p className="text-white/40">User not found</p>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Back button */}
      <Link
        href="/admin/users"
        className="inline-flex items-center gap-2 text-white/60 hover:text-white transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Users
      </Link>

      {/* User header */}
      <div className="bg-[#1A1A1A] rounded-xl border border-white/10 p-6">
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
          <div className="flex items-center gap-4">
            {user.avatar ? (
              <img
                src={user.avatar}
                alt={user.name || 'User'}
                className="w-16 h-16 rounded-full object-cover"
              />
            ) : (
              <div className="w-16 h-16 rounded-full bg-[#D4A853]/10 flex items-center justify-center">
                <span className="text-[#D4A853] text-2xl font-semibold">
                  {user.name?.charAt(0).toUpperCase() || 'U'}
                </span>
              </div>
            )}
            <div>
              <h2 className="text-xl font-semibold text-white">
                {user.name || 'Unknown'}
              </h2>
              <p className="text-white/60">{user.email}</p>
              <div className="flex items-center gap-2 mt-2">
                <span
                  className={`inline-flex items-center px-2 py-0.5 text-xs font-medium rounded-full border ${
                    user.status === 'active'
                      ? 'bg-green-500/10 text-green-400 border-green-500/20'
                      : user.status === 'trial'
                        ? 'bg-blue-500/10 text-blue-400 border-blue-500/20'
                        : 'bg-red-500/10 text-red-400 border-red-500/20'
                  }`}
                >
                  {user.status.charAt(0).toUpperCase() + user.status.slice(1)}
                </span>
                {user.plan && user.plan !== 'free' && (
                  <span className="inline-flex items-center px-2 py-0.5 text-xs font-medium rounded-full bg-[#D4A853]/10 text-[#D4A853] border border-[#D4A853]/20">
                    {user.plan === 'monthly' ? 'Monthly' : 'Annual'}
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setExtendTrialModal(true)}
              className="inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-white/5 hover:bg-white/10 text-white/80 text-sm transition-colors"
            >
              <Clock className="w-4 h-4" />
              Extend Trial
            </button>
            <button
              onClick={() => setGrantSubModal(true)}
              className="inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-white/5 hover:bg-white/10 text-white/80 text-sm transition-colors"
            >
              <Gift className="w-4 h-4" />
              Grant Subscription
            </button>
            <button
              onClick={() => setSendEmailModal(true)}
              className="inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-white/5 hover:bg-white/10 text-white/80 text-sm transition-colors"
            >
              <Send className="w-4 h-4" />
              Send Email
            </button>
            <button
              onClick={() => setDeleteModal(true)}
              className="inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-red-500/10 hover:bg-red-500/20 text-red-400 text-sm transition-colors"
            >
              <Trash2 className="w-4 h-4" />
              Delete
            </button>
          </div>
        </div>
      </div>

      {/* Info cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-[#1A1A1A] rounded-xl border border-white/10 p-4">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-8 h-8 rounded-lg bg-[#D4A853]/10 flex items-center justify-center">
              <Calendar className="w-4 h-4 text-[#D4A853]" />
            </div>
            <span className="text-white/60 text-sm">Joined</span>
          </div>
          <p className="text-white font-medium">{formatDate(user.joinedAt)}</p>
        </div>

        <div className="bg-[#1A1A1A] rounded-xl border border-white/10 p-4">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-8 h-8 rounded-lg bg-[#D4A853]/10 flex items-center justify-center">
              <Clock className="w-4 h-4 text-[#D4A853]" />
            </div>
            <span className="text-white/60 text-sm">Last Active</span>
          </div>
          <p className="text-white font-medium">{formatDate(user.lastActiveAt)}</p>
        </div>

        <div className="bg-[#1A1A1A] rounded-xl border border-white/10 p-4">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-8 h-8 rounded-lg bg-[#D4A853]/10 flex items-center justify-center">
              <Activity className="w-4 h-4 text-[#D4A853]" />
            </div>
            <span className="text-white/60 text-sm">Total Sessions</span>
          </div>
          <p className="text-white font-medium">{user.totalSessions}</p>
        </div>
      </div>

      {/* Content sections */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Session activity */}
        <div className="bg-[#1A1A1A] rounded-xl border border-white/10 p-6">
          <h3 className="text-white font-semibold mb-4">Recent Sessions</h3>
          <div className="space-y-3">
            {sessions.map((session) => (
              <div
                key={session.id}
                className="flex items-center justify-between p-3 rounded-lg bg-white/5"
              >
                <div>
                  <p className="text-white font-medium">{session.sessionTitle}</p>
                  <p className="text-white/40 text-sm">
                    {session.category} &middot; {session.duration} min
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-white/60 text-sm">
                    {formatDateTime(session.completedAt)}
                  </p>
                  {session.moodBefore !== null && session.moodAfter !== null && (
                    <p className="text-white/40 text-xs">
                      Mood: {session.moodBefore} -&gt; {session.moodAfter}
                    </p>
                  )}
                </div>
              </div>
            ))}
            {sessions.length === 0 && (
              <p className="text-white/40 text-center py-4">No sessions yet</p>
            )}
          </div>
        </div>

        {/* Subscription history */}
        <div className="bg-[#1A1A1A] rounded-xl border border-white/10 p-6">
          <h3 className="text-white font-semibold mb-4">Subscription History</h3>
          <div className="space-y-3">
            {subscriptionHistory.map((event) => (
              <div
                key={event.id}
                className="flex items-start gap-3 p-3 rounded-lg bg-white/5"
              >
                <div
                  className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${
                    event.type === 'subscription' || event.type === 'renewal'
                      ? 'bg-green-500/10'
                      : event.type === 'payment_failed'
                        ? 'bg-red-500/10'
                        : 'bg-blue-500/10'
                  }`}
                >
                  {event.type === 'subscription' || event.type === 'renewal' ? (
                    <CheckCircle className="w-4 h-4 text-green-400" />
                  ) : event.type === 'payment_failed' ? (
                    <AlertTriangle className="w-4 h-4 text-red-400" />
                  ) : (
                    <CreditCard className="w-4 h-4 text-blue-400" />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-white font-medium">{event.description}</p>
                  <p className="text-white/40 text-sm">
                    {formatDate(event.timestamp)}
                  </p>
                </div>
              </div>
            ))}
            {subscriptionHistory.length === 0 && (
              <p className="text-white/40 text-center py-4">No history</p>
            )}
          </div>
        </div>
      </div>

      {/* Extend Trial Modal */}
      <Modal
        isOpen={extendTrialModal}
        onClose={() => setExtendTrialModal(false)}
        title="Extend Trial"
      >
        <div className="space-y-4">
          <p className="text-white/60 text-sm">
            Extend this user&apos;s trial period by the selected number of days.
          </p>
          <div>
            <label className="block text-white/60 text-sm mb-2">Days to extend</label>
            <select
              value={extendDays}
              onChange={(e) => setExtendDays(Number(e.target.value))}
              className="w-full px-4 py-2.5 rounded-lg bg-white/5 border border-white/10 text-white focus:outline-none focus:border-[#D4A853]/50"
            >
              <option value={3}>3 days</option>
              <option value={7}>7 days</option>
              <option value={14}>14 days</option>
              <option value={30}>30 days</option>
            </select>
          </div>
          <div className="flex gap-3 pt-2">
            <button
              onClick={() => setExtendTrialModal(false)}
              className="flex-1 px-4 py-2.5 rounded-lg bg-white/5 hover:bg-white/10 text-white/80 transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={handleExtendTrial}
              disabled={isLoading}
              className="flex-1 px-4 py-2.5 rounded-lg bg-[#D4A853] hover:bg-[#E5B75F] text-[#0A0A0A] font-medium transition-colors disabled:opacity-50"
            >
              {isLoading ? 'Extending...' : 'Extend Trial'}
            </button>
          </div>
        </div>
      </Modal>

      {/* Grant Subscription Modal */}
      <Modal
        isOpen={grantSubModal}
        onClose={() => setGrantSubModal(false)}
        title="Grant Subscription"
      >
        <div className="space-y-4">
          <p className="text-white/60 text-sm">
            Grant a complimentary subscription to this user.
          </p>
          <div>
            <label className="block text-white/60 text-sm mb-2">Plan type</label>
            <select
              value={grantPlan}
              onChange={(e) => setGrantPlan(e.target.value as 'monthly' | 'annual')}
              className="w-full px-4 py-2.5 rounded-lg bg-white/5 border border-white/10 text-white focus:outline-none focus:border-[#D4A853]/50"
            >
              <option value="monthly">Monthly</option>
              <option value="annual">Annual</option>
            </select>
          </div>
          <div>
            <label className="block text-white/60 text-sm mb-2">Duration (months)</label>
            <select
              value={grantDuration}
              onChange={(e) => setGrantDuration(Number(e.target.value))}
              className="w-full px-4 py-2.5 rounded-lg bg-white/5 border border-white/10 text-white focus:outline-none focus:border-[#D4A853]/50"
            >
              <option value={1}>1 month</option>
              <option value={3}>3 months</option>
              <option value={6}>6 months</option>
              <option value={12}>12 months</option>
            </select>
          </div>
          <div className="flex gap-3 pt-2">
            <button
              onClick={() => setGrantSubModal(false)}
              className="flex-1 px-4 py-2.5 rounded-lg bg-white/5 hover:bg-white/10 text-white/80 transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={handleGrantSubscription}
              disabled={isLoading}
              className="flex-1 px-4 py-2.5 rounded-lg bg-[#D4A853] hover:bg-[#E5B75F] text-[#0A0A0A] font-medium transition-colors disabled:opacity-50"
            >
              {isLoading ? 'Granting...' : 'Grant Subscription'}
            </button>
          </div>
        </div>
      </Modal>

      {/* Send Email Modal */}
      <Modal
        isOpen={sendEmailModal}
        onClose={() => setSendEmailModal(false)}
        title="Send Email"
      >
        <div className="space-y-4">
          <div>
            <label className="block text-white/60 text-sm mb-2">Subject</label>
            <input
              type="text"
              value={emailSubject}
              onChange={(e) => setEmailSubject(e.target.value)}
              placeholder="Email subject..."
              className="w-full px-4 py-2.5 rounded-lg bg-white/5 border border-white/10 text-white placeholder:text-white/40 focus:outline-none focus:border-[#D4A853]/50"
            />
          </div>
          <div>
            <label className="block text-white/60 text-sm mb-2">Message</label>
            <textarea
              value={emailContent}
              onChange={(e) => setEmailContent(e.target.value)}
              placeholder="Write your message..."
              rows={4}
              className="w-full px-4 py-2.5 rounded-lg bg-white/5 border border-white/10 text-white placeholder:text-white/40 focus:outline-none focus:border-[#D4A853]/50 resize-none"
            />
          </div>
          <div className="flex gap-3 pt-2">
            <button
              onClick={() => setSendEmailModal(false)}
              className="flex-1 px-4 py-2.5 rounded-lg bg-white/5 hover:bg-white/10 text-white/80 transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={handleSendEmail}
              disabled={isLoading || !emailSubject || !emailContent}
              className="flex-1 px-4 py-2.5 rounded-lg bg-[#D4A853] hover:bg-[#E5B75F] text-[#0A0A0A] font-medium transition-colors disabled:opacity-50"
            >
              {isLoading ? 'Sending...' : 'Send Email'}
            </button>
          </div>
        </div>
      </Modal>

      {/* Delete User Modal */}
      <Modal
        isOpen={deleteModal}
        onClose={() => setDeleteModal(false)}
        title="Delete User"
      >
        <div className="space-y-4">
          <div className="flex items-start gap-3 p-4 rounded-lg bg-red-500/10 border border-red-500/20">
            <AlertTriangle className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-red-400 font-medium">This action cannot be undone</p>
              <p className="text-red-400/70 text-sm mt-1">
                All user data including sessions, preferences, and subscription history
                will be permanently deleted.
              </p>
            </div>
          </div>
          <div className="flex gap-3 pt-2">
            <button
              onClick={() => setDeleteModal(false)}
              className="flex-1 px-4 py-2.5 rounded-lg bg-white/5 hover:bg-white/10 text-white/80 transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={handleDeleteUser}
              disabled={isLoading}
              className="flex-1 px-4 py-2.5 rounded-lg bg-red-500 hover:bg-red-600 text-white font-medium transition-colors disabled:opacity-50"
            >
              {isLoading ? 'Deleting...' : 'Delete User'}
            </button>
          </div>
        </div>
      </Modal>
    </div>
  )
}
