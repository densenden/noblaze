/**
 * Admin Settings Page
 * Configuration display and app settings
 */

'use client'

export const dynamic = 'force-dynamic'

import { useState } from 'react'
import {
  CreditCard,
  Mail,
  Clock,
  Shield,
  Users,
  Eye,
  EyeOff,
  CheckCircle,
  AlertCircle,
  Save,
} from 'lucide-react'

// Types
interface AppConfig {
  trialDuration: number
  gracePeriod: number
  maxSessionsPerDay: number
}

interface AdminUser {
  id: string
  email: string
  name: string | null
  role: 'admin' | 'moderator'
  lastActive: Date | null
}

// Mock data
const mockAdminUsers: AdminUser[] = [
  {
    id: '1',
    email: 'admin@noblaze.app',
    name: 'Denis Admin',
    role: 'admin',
    lastActive: new Date('2024-12-08T15:30:00'),
  },
  {
    id: '2',
    email: 'support@noblaze.app',
    name: 'Support Team',
    role: 'moderator',
    lastActive: new Date('2024-12-07T12:00:00'),
  },
]

// Config card component
function ConfigCard({
  title,
  icon: Icon,
  children,
}: {
  title: string
  icon: React.ElementType
  children: React.ReactNode
}) {
  return (
    <div className="bg-[#1A1A1A] rounded-xl border border-white/10 p-6">
      <div className="flex items-center gap-3 mb-4">
        <div className="w-10 h-10 rounded-lg bg-[#D4A853]/10 flex items-center justify-center">
          <Icon className="w-5 h-5 text-[#D4A853]" />
        </div>
        <h3 className="text-white font-semibold">{title}</h3>
      </div>
      {children}
    </div>
  )
}

// Key display component
function KeyDisplay({
  label,
  value,
  masked = true,
}: {
  label: string
  value: string
  masked?: boolean
}) {
  const [isVisible, setIsVisible] = useState(false)

  const displayValue = masked && !isVisible ? value.replace(/./g, '*') : value

  return (
    <div className="flex items-center justify-between py-3 border-b border-white/5 last:border-0">
      <span className="text-white/60 text-sm">{label}</span>
      <div className="flex items-center gap-2">
        <code className="text-white/80 text-sm bg-white/5 px-2 py-1 rounded font-mono">
          {displayValue}
        </code>
        {masked && (
          <button
            onClick={() => setIsVisible(!isVisible)}
            className="p-1 text-white/40 hover:text-white transition-colors"
            aria-label={isVisible ? 'Hide' : 'Show'}
          >
            {isVisible ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
          </button>
        )}
      </div>
    </div>
  )
}

// Status indicator
function StatusIndicator({ connected }: { connected: boolean }) {
  return (
    <div
      className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-sm ${
        connected
          ? 'bg-green-500/10 text-green-400'
          : 'bg-red-500/10 text-red-400'
      }`}
    >
      {connected ? (
        <CheckCircle className="w-4 h-4" />
      ) : (
        <AlertCircle className="w-4 h-4" />
      )}
      {connected ? 'Connected' : 'Not Connected'}
    </div>
  )
}

export default function AdminSettingsPage() {
  const [appConfig, setAppConfig] = useState<AppConfig>({
    trialDuration: 7,
    gracePeriod: 3,
    maxSessionsPerDay: 10,
  })
  const [adminUsers] = useState<AdminUser[]>(mockAdminUsers)
  const [isSaving, setIsSaving] = useState(false)

  // Save app config
  const handleSaveConfig = async () => {
    setIsSaving(true)
    try {
      // API call would go here
      await new Promise((resolve) => setTimeout(resolve, 1000))
      console.log('Config saved:', appConfig)
    } catch (error) {
      console.error('Failed to save config:', error)
    } finally {
      setIsSaving(false)
    }
  }

  // Format date
  const formatDateTime = (date: Date | null) => {
    if (!date) return 'Never'
    return date.toLocaleDateString('de-DE', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    })
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-xl font-semibold text-white">Settings</h2>
        <p className="text-white/60 text-sm mt-1">
          Manage app configuration and integrations
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Stripe Configuration */}
        <ConfigCard title="Stripe Configuration" icon={CreditCard}>
          <div className="mb-4">
            <StatusIndicator connected={true} />
          </div>
          <div className="space-y-1">
            <KeyDisplay
              label="Publishable Key"
              value="pk_test_51ScByyAND..."
              masked={true}
            />
            <KeyDisplay
              label="Secret Key"
              value="sk_test_51ScByyAND..."
              masked={true}
            />
            <KeyDisplay
              label="Webhook Secret"
              value="whsec_..."
              masked={true}
            />
          </div>
          <div className="mt-4 pt-4 border-t border-white/10">
            <h4 className="text-white/80 text-sm font-medium mb-2">Price IDs</h4>
            <div className="space-y-1">
              <KeyDisplay
                label="Monthly"
                value="price_monthly..."
                masked={false}
              />
              <KeyDisplay
                label="Annual"
                value="price_annual..."
                masked={false}
              />
            </div>
          </div>
          <a
            href="https://dashboard.stripe.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block mt-4 text-[#D4A853] text-sm hover:underline"
          >
            Open Stripe Dashboard
          </a>
        </ConfigCard>

        {/* Email Configuration */}
        <ConfigCard title="Email Configuration" icon={Mail}>
          <div className="mb-4">
            <StatusIndicator connected={true} />
          </div>
          <div className="space-y-1">
            <KeyDisplay
              label="Resend API Key"
              value="re_WzdqCLJU_..."
              masked={true}
            />
            <KeyDisplay
              label="From Address"
              value="NoBlaze <noreply@noblaze.app>"
              masked={false}
            />
            <KeyDisplay
              label="Reply To"
              value="support@noblaze.app"
              masked={false}
            />
          </div>
          <a
            href="https://resend.com/overview"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block mt-4 text-[#D4A853] text-sm hover:underline"
          >
            Open Resend Dashboard
          </a>
        </ConfigCard>

        {/* App Configuration */}
        <ConfigCard title="App Configuration" icon={Clock}>
          <div className="space-y-4">
            <div>
              <label className="block text-white/60 text-sm mb-2">
                Trial Duration (days)
              </label>
              <input
                type="number"
                value={appConfig.trialDuration}
                onChange={(e) =>
                  setAppConfig((prev) => ({
                    ...prev,
                    trialDuration: Number(e.target.value),
                  }))
                }
                min={1}
                max={30}
                className="w-full px-4 py-2.5 rounded-lg bg-white/5 border border-white/10 text-white focus:outline-none focus:border-[#D4A853]/50"
              />
              <p className="text-white/40 text-xs mt-1">
                Default: 7 days. Users can access all features during trial.
              </p>
            </div>

            <div>
              <label className="block text-white/60 text-sm mb-2">
                Grace Period (days)
              </label>
              <input
                type="number"
                value={appConfig.gracePeriod}
                onChange={(e) =>
                  setAppConfig((prev) => ({
                    ...prev,
                    gracePeriod: Number(e.target.value),
                  }))
                }
                min={0}
                max={14}
                className="w-full px-4 py-2.5 rounded-lg bg-white/5 border border-white/10 text-white focus:outline-none focus:border-[#D4A853]/50"
              />
              <p className="text-white/40 text-xs mt-1">
                Days after trial/subscription expires before content is locked.
              </p>
            </div>

            <div>
              <label className="block text-white/60 text-sm mb-2">
                Max Sessions Per Day (free users)
              </label>
              <input
                type="number"
                value={appConfig.maxSessionsPerDay}
                onChange={(e) =>
                  setAppConfig((prev) => ({
                    ...prev,
                    maxSessionsPerDay: Number(e.target.value),
                  }))
                }
                min={1}
                max={50}
                className="w-full px-4 py-2.5 rounded-lg bg-white/5 border border-white/10 text-white focus:outline-none focus:border-[#D4A853]/50"
              />
              <p className="text-white/40 text-xs mt-1">
                Limit for expired trial users. Unlimited for subscribers.
              </p>
            </div>

            <button
              onClick={handleSaveConfig}
              disabled={isSaving}
              className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[#D4A853] hover:bg-[#E5B75F] text-[#0A0A0A] font-medium transition-colors disabled:opacity-50"
            >
              <Save className="w-4 h-4" />
              {isSaving ? 'Saving...' : 'Save Configuration'}
            </button>
          </div>
        </ConfigCard>

        {/* Admin Users */}
        <ConfigCard title="Admin Users" icon={Shield}>
          <div className="space-y-3">
            {adminUsers.map((user) => (
              <div
                key={user.id}
                className="flex items-center justify-between p-3 rounded-lg bg-white/5"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-[#D4A853]/10 flex items-center justify-center">
                    <span className="text-[#D4A853] font-medium">
                      {user.name?.charAt(0) || user.email.charAt(0).toUpperCase()}
                    </span>
                  </div>
                  <div>
                    <p className="text-white font-medium">
                      {user.name || user.email}
                    </p>
                    <p className="text-white/40 text-sm">{user.email}</p>
                  </div>
                </div>
                <div className="text-right">
                  <span
                    className={`inline-flex items-center px-2 py-0.5 text-xs font-medium rounded-full ${
                      user.role === 'admin'
                        ? 'bg-[#D4A853]/10 text-[#D4A853]'
                        : 'bg-white/10 text-white/60'
                    }`}
                  >
                    {user.role === 'admin' ? 'Admin' : 'Moderator'}
                  </span>
                  <p className="text-white/40 text-xs mt-1">
                    Active: {formatDateTime(user.lastActive)}
                  </p>
                </div>
              </div>
            ))}
          </div>
          <p className="text-white/40 text-xs mt-4">
            Admin users are managed through Clerk organization settings.
          </p>
        </ConfigCard>
      </div>

      {/* Danger zone */}
      <div className="bg-red-500/5 rounded-xl border border-red-500/20 p-6">
        <h3 className="text-red-400 font-semibold mb-4">Danger Zone</h3>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-white font-medium">Clear All Cache</p>
              <p className="text-white/40 text-sm">
                Clear application cache. This may temporarily slow down the app.
              </p>
            </div>
            <button className="px-4 py-2 rounded-lg border border-red-500/30 text-red-400 hover:bg-red-500/10 text-sm transition-colors">
              Clear Cache
            </button>
          </div>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-white font-medium">Reset All Statistics</p>
              <p className="text-white/40 text-sm">
                Reset all analytics data. This action cannot be undone.
              </p>
            </div>
            <button className="px-4 py-2 rounded-lg border border-red-500/30 text-red-400 hover:bg-red-500/10 text-sm transition-colors">
              Reset Stats
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
