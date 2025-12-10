/**
 * Admin Email Management Page
 * Email log table with search/filter
 * Email statistics
 * Template list view
 */

'use client'

export const dynamic = 'force-dynamic'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import {
  Mail,
  Send,
  Eye,
  MousePointer,
  AlertCircle,
  Search,
  Filter,
  ChevronLeft,
  ChevronRight,
  Plus,
  FileText,
} from 'lucide-react'

// Types
interface EmailStats {
  sent: number
  opens: number
  clicks: number
  bounces: number
  openRate: number
  clickRate: number
}

interface EmailLogEntry {
  id: string
  userId: string
  userEmail: string
  template: string
  subject: string
  status: 'sent' | 'delivered' | 'opened' | 'clicked' | 'bounced' | 'failed'
  sentAt: Date
  openedAt: Date | null
  clickedAt: Date | null
}

interface EmailTemplate {
  id: string
  name: string
  description: string
  lastUsed: Date | null
  totalSent: number
}

// Mock data
const mockStats: EmailStats = {
  sent: 1247,
  opens: 892,
  clicks: 234,
  bounces: 12,
  openRate: 71.5,
  clickRate: 18.8,
}

const mockEmailLog: EmailLogEntry[] = [
  {
    id: '1',
    userId: '1',
    userEmail: 'max@example.com',
    template: 'weekly-summary',
    subject: 'Deine Woche bei NoBlaze',
    status: 'opened',
    sentAt: new Date('2024-12-08T09:00:00'),
    openedAt: new Date('2024-12-08T10:15:00'),
    clickedAt: null,
  },
  {
    id: '2',
    userId: '2',
    userEmail: 'anna@example.com',
    template: 'trial-ending',
    subject: 'Deine Testphase endet bald',
    status: 'clicked',
    sentAt: new Date('2024-12-07T14:00:00'),
    openedAt: new Date('2024-12-07T14:30:00'),
    clickedAt: new Date('2024-12-07T14:32:00'),
  },
  {
    id: '3',
    userId: '3',
    userEmail: 'tom@example.com',
    template: 'session-milestone',
    subject: 'Meilenstein erreicht: 50 Sessions',
    status: 'delivered',
    sentAt: new Date('2024-12-07T12:00:00'),
    openedAt: null,
    clickedAt: null,
  },
  {
    id: '4',
    userId: '4',
    userEmail: 'invalid@test.com',
    template: 'welcome',
    subject: 'Willkommen bei NoBlaze',
    status: 'bounced',
    sentAt: new Date('2024-12-06T10:00:00'),
    openedAt: null,
    clickedAt: null,
  },
]

const mockTemplates: EmailTemplate[] = [
  {
    id: '1',
    name: 'Welcome',
    description: 'Sent when a new user signs up',
    lastUsed: new Date('2024-12-08'),
    totalSent: 247,
  },
  {
    id: '2',
    name: 'Trial Ending',
    description: 'Reminder sent 2 days before trial ends',
    lastUsed: new Date('2024-12-07'),
    totalSent: 189,
  },
  {
    id: '3',
    name: 'Weekly Summary',
    description: 'Weekly activity summary for active users',
    lastUsed: new Date('2024-12-08'),
    totalSent: 456,
  },
  {
    id: '4',
    name: 'Session Milestone',
    description: 'Congratulations at 10, 25, 50, 100 sessions',
    lastUsed: new Date('2024-12-07'),
    totalSent: 78,
  },
  {
    id: '5',
    name: 'Payment Failed',
    description: 'Alert when subscription payment fails',
    lastUsed: new Date('2024-12-01'),
    totalSent: 23,
  },
]

// Stat card component
function StatCard({
  title,
  value,
  icon: Icon,
  format = 'number',
}: {
  title: string
  value: number
  icon: React.ElementType
  format?: 'number' | 'percentage'
}) {
  const formattedValue =
    format === 'percentage' ? `${value.toFixed(1)}%` : value.toLocaleString('de-DE')

  return (
    <div className="bg-[#1A1A1A] rounded-xl border border-white/10 p-4">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-lg bg-[#D4A853]/10 flex items-center justify-center">
          <Icon className="w-5 h-5 text-[#D4A853]" />
        </div>
        <div>
          <p className="text-white/60 text-sm">{title}</p>
          <p className="text-white text-xl font-semibold">{formattedValue}</p>
        </div>
      </div>
    </div>
  )
}

// Status badge
function StatusBadge({ status }: { status: EmailLogEntry['status'] }) {
  const styles = {
    sent: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
    delivered: 'bg-green-500/10 text-green-400 border-green-500/20',
    opened: 'bg-purple-500/10 text-purple-400 border-purple-500/20',
    clicked: 'bg-[#D4A853]/10 text-[#D4A853] border-[#D4A853]/20',
    bounced: 'bg-red-500/10 text-red-400 border-red-500/20',
    failed: 'bg-red-500/10 text-red-400 border-red-500/20',
  }

  const labels = {
    sent: 'Sent',
    delivered: 'Delivered',
    opened: 'Opened',
    clicked: 'Clicked',
    bounced: 'Bounced',
    failed: 'Failed',
  }

  return (
    <span
      className={`inline-flex items-center px-2 py-0.5 text-xs font-medium rounded-full border ${styles[status]}`}
    >
      {labels[status]}
    </span>
  )
}

export default function AdminEmailsPage() {
  const [stats, setStats] = useState<EmailStats>(mockStats)
  const [emailLog, setEmailLog] = useState<EmailLogEntry[]>(mockEmailLog)
  const [templates, setTemplates] = useState<EmailTemplate[]>(mockTemplates)
  const [filteredLog, setFilteredLog] = useState<EmailLogEntry[]>(mockEmailLog)
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState<string>('all')
  const [templateFilter, setTemplateFilter] = useState<string>('all')
  const [activeTab, setActiveTab] = useState<'log' | 'templates'>('log')

  // Filter email log
  useEffect(() => {
    let result = emailLog

    if (search) {
      const searchLower = search.toLowerCase()
      result = result.filter(
        (entry) =>
          entry.userEmail.toLowerCase().includes(searchLower) ||
          entry.subject.toLowerCase().includes(searchLower)
      )
    }

    if (statusFilter !== 'all') {
      result = result.filter((entry) => entry.status === statusFilter)
    }

    if (templateFilter !== 'all') {
      result = result.filter((entry) => entry.template === templateFilter)
    }

    setFilteredLog(result)
  }, [emailLog, search, statusFilter, templateFilter])

  // Format date
  const formatDateTime = (date: Date) => {
    return date.toLocaleDateString('de-DE', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    })
  }

  const formatDate = (date: Date | null) => {
    if (!date) return '-'
    return date.toLocaleDateString('de-DE', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
    })
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-xl font-semibold text-white">Email Management</h2>
          <p className="text-white/60 text-sm mt-1">
            View email logs, statistics, and compose newsletters
          </p>
        </div>
        <Link
          href="/admin/emails/compose"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#D4A853] hover:bg-[#E5B75F] text-[#0A0A0A] font-medium text-sm transition-colors"
        >
          <Plus className="w-4 h-4" />
          Compose Newsletter
        </Link>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
        <StatCard title="Sent" value={stats.sent} icon={Send} />
        <StatCard title="Opens" value={stats.opens} icon={Eye} />
        <StatCard title="Clicks" value={stats.clicks} icon={MousePointer} />
        <StatCard title="Bounces" value={stats.bounces} icon={AlertCircle} />
        <StatCard title="Open Rate" value={stats.openRate} icon={Eye} format="percentage" />
        <StatCard
          title="Click Rate"
          value={stats.clickRate}
          icon={MousePointer}
          format="percentage"
        />
      </div>

      {/* Tabs */}
      <div className="flex border-b border-white/10">
        <button
          onClick={() => setActiveTab('log')}
          className={`px-4 py-2 text-sm font-medium border-b-2 transition-colors ${
            activeTab === 'log'
              ? 'border-[#D4A853] text-[#D4A853]'
              : 'border-transparent text-white/60 hover:text-white'
          }`}
        >
          Email Log
        </button>
        <button
          onClick={() => setActiveTab('templates')}
          className={`px-4 py-2 text-sm font-medium border-b-2 transition-colors ${
            activeTab === 'templates'
              ? 'border-[#D4A853] text-[#D4A853]'
              : 'border-transparent text-white/60 hover:text-white'
          }`}
        >
          Templates
        </button>
      </div>

      {activeTab === 'log' && (
        <>
          {/* Filters */}
          <div className="flex flex-col sm:flex-row gap-4">
            {/* Search */}
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
              <input
                type="text"
                placeholder="Search by email or subject..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-lg bg-[#1A1A1A] border border-white/10 text-white placeholder:text-white/40 focus:outline-none focus:border-[#D4A853]/50"
              />
            </div>

            {/* Status filter */}
            <div className="relative">
              <Filter className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="pl-10 pr-8 py-2.5 rounded-lg bg-[#1A1A1A] border border-white/10 text-white appearance-none focus:outline-none focus:border-[#D4A853]/50 cursor-pointer"
              >
                <option value="all">All Status</option>
                <option value="sent">Sent</option>
                <option value="delivered">Delivered</option>
                <option value="opened">Opened</option>
                <option value="clicked">Clicked</option>
                <option value="bounced">Bounced</option>
                <option value="failed">Failed</option>
              </select>
            </div>

            {/* Template filter */}
            <select
              value={templateFilter}
              onChange={(e) => setTemplateFilter(e.target.value)}
              className="px-4 py-2.5 rounded-lg bg-[#1A1A1A] border border-white/10 text-white appearance-none focus:outline-none focus:border-[#D4A853]/50 cursor-pointer"
            >
              <option value="all">All Templates</option>
              <option value="welcome">Welcome</option>
              <option value="trial-ending">Trial Ending</option>
              <option value="weekly-summary">Weekly Summary</option>
              <option value="session-milestone">Session Milestone</option>
              <option value="payment-failed">Payment Failed</option>
            </select>
          </div>

          {/* Email log table */}
          <div className="bg-[#1A1A1A] rounded-xl border border-white/10 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-white/10">
                    <th className="text-left text-white/60 text-xs font-medium uppercase tracking-wider px-4 py-3">
                      Recipient
                    </th>
                    <th className="text-left text-white/60 text-xs font-medium uppercase tracking-wider px-4 py-3">
                      Subject
                    </th>
                    <th className="text-left text-white/60 text-xs font-medium uppercase tracking-wider px-4 py-3">
                      Template
                    </th>
                    <th className="text-left text-white/60 text-xs font-medium uppercase tracking-wider px-4 py-3">
                      Status
                    </th>
                    <th className="text-left text-white/60 text-xs font-medium uppercase tracking-wider px-4 py-3">
                      Sent
                    </th>
                    <th className="text-left text-white/60 text-xs font-medium uppercase tracking-wider px-4 py-3">
                      Opened
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {filteredLog.map((entry) => (
                    <tr key={entry.id} className="hover:bg-white/5 transition-colors">
                      <td className="px-4 py-3 text-white">{entry.userEmail}</td>
                      <td className="px-4 py-3 text-white/80 max-w-xs truncate">
                        {entry.subject}
                      </td>
                      <td className="px-4 py-3">
                        <span className="text-white/60 text-sm capitalize">
                          {entry.template.replace('-', ' ')}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <StatusBadge status={entry.status} />
                      </td>
                      <td className="px-4 py-3 text-white/60 text-sm">
                        {formatDateTime(entry.sentAt)}
                      </td>
                      <td className="px-4 py-3 text-white/60 text-sm">
                        {entry.openedAt ? formatDateTime(entry.openedAt) : '-'}
                      </td>
                    </tr>
                  ))}
                  {filteredLog.length === 0 && (
                    <tr>
                      <td colSpan={6} className="px-4 py-8 text-center text-white/40">
                        No emails found
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}

      {activeTab === 'templates' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {templates.map((template) => (
            <div
              key={template.id}
              className="bg-[#1A1A1A] rounded-xl border border-white/10 p-4 hover:border-[#D4A853]/30 transition-colors"
            >
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-lg bg-[#D4A853]/10 flex items-center justify-center flex-shrink-0">
                  <FileText className="w-5 h-5 text-[#D4A853]" />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-white font-medium">{template.name}</h3>
                  <p className="text-white/40 text-sm mt-1">{template.description}</p>
                  <div className="flex items-center gap-4 mt-3 text-xs text-white/40">
                    <span>Sent: {template.totalSent}</span>
                    <span>Last: {formatDate(template.lastUsed)}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
