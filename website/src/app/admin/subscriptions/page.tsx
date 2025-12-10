/**
 * Admin Subscriptions Page
 * Overview stats, subscription list with filters
 * Actions: View in Stripe, Cancel, Refund
 */

'use client'

export const dynamic = 'force-dynamic'

import { useState, useEffect } from 'react'
import {
  DollarSign,
  TrendingUp,
  TrendingDown,
  RefreshCw,
  ExternalLink,
  Filter,
  Search,
  MoreHorizontal,
  XCircle,
  RotateCcw,
  Eye,
} from 'lucide-react'

// Types
interface SubscriptionStats {
  activeSubscriptions: number
  mrr: number
  arr: number
  churnRate: number
}

interface Subscription {
  id: string
  userId: string
  userEmail: string
  userName: string | null
  plan: 'monthly' | 'annual'
  status: 'active' | 'cancelled' | 'past_due' | 'trialing'
  amount: number
  startDate: Date
  currentPeriodEnd: Date
  cancelAtPeriodEnd: boolean
  stripeSubscriptionId: string
}

// Mock data
const mockStats: SubscriptionStats = {
  activeSubscriptions: 142,
  mrr: 892,
  arr: 10704,
  churnRate: 4.2,
}

const mockSubscriptions: Subscription[] = [
  {
    id: '1',
    userId: '1',
    userEmail: 'max@example.com',
    userName: 'Max Mustermann',
    plan: 'monthly',
    status: 'active',
    amount: 3.99,
    startDate: new Date('2024-11-15'),
    currentPeriodEnd: new Date('2024-12-15'),
    cancelAtPeriodEnd: false,
    stripeSubscriptionId: 'sub_Abc123',
  },
  {
    id: '2',
    userId: '3',
    userEmail: 'tom@example.com',
    userName: 'Tom Weber',
    plan: 'annual',
    status: 'active',
    amount: 39.0,
    startDate: new Date('2024-09-20'),
    currentPeriodEnd: new Date('2025-09-20'),
    cancelAtPeriodEnd: false,
    stripeSubscriptionId: 'sub_Def456',
  },
  {
    id: '3',
    userId: '5',
    userEmail: 'jan@example.com',
    userName: 'Jan Fischer',
    plan: 'monthly',
    status: 'trialing',
    amount: 3.99,
    startDate: new Date('2024-12-07'),
    currentPeriodEnd: new Date('2024-12-14'),
    cancelAtPeriodEnd: false,
    stripeSubscriptionId: 'sub_Ghi789',
  },
  {
    id: '4',
    userId: '6',
    userEmail: 'sarah@example.com',
    userName: 'Sarah Klein',
    plan: 'monthly',
    status: 'cancelled',
    amount: 3.99,
    startDate: new Date('2024-10-01'),
    currentPeriodEnd: new Date('2024-12-01'),
    cancelAtPeriodEnd: true,
    stripeSubscriptionId: 'sub_Jkl012',
  },
]

// Stat card component
function StatCard({
  title,
  value,
  format,
  icon: Icon,
  trend,
}: {
  title: string
  value: number
  format: 'number' | 'currency' | 'percentage'
  icon: React.ElementType
  trend?: number
}) {
  const formattedValue = () => {
    switch (format) {
      case 'currency':
        return `EUR ${value.toLocaleString('de-DE')}`
      case 'percentage':
        return `${value.toFixed(1)}%`
      default:
        return value.toLocaleString('de-DE')
    }
  }

  return (
    <div className="bg-[#1A1A1A] rounded-xl border border-white/10 p-6">
      <div className="flex items-center justify-between mb-4">
        <span className="text-white/60 text-sm font-medium">{title}</span>
        <div className="w-10 h-10 rounded-lg bg-[#D4A853]/10 flex items-center justify-center">
          <Icon className="w-5 h-5 text-[#D4A853]" />
        </div>
      </div>
      <div className="flex items-end justify-between">
        <span className="text-2xl font-bold text-white">{formattedValue()}</span>
        {trend !== undefined && (
          <div
            className={`flex items-center gap-1 text-sm ${
              trend >= 0 ? 'text-green-500' : 'text-red-500'
            }`}
          >
            {trend >= 0 ? (
              <TrendingUp className="w-4 h-4" />
            ) : (
              <TrendingDown className="w-4 h-4" />
            )}
            <span>{Math.abs(trend).toFixed(1)}%</span>
          </div>
        )}
      </div>
    </div>
  )
}

// Status badge
function StatusBadge({ status }: { status: Subscription['status'] }) {
  const styles = {
    active: 'bg-green-500/10 text-green-400 border-green-500/20',
    cancelled: 'bg-red-500/10 text-red-400 border-red-500/20',
    past_due: 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20',
    trialing: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
  }

  const labels = {
    active: 'Active',
    cancelled: 'Cancelled',
    past_due: 'Past Due',
    trialing: 'Trial',
  }

  return (
    <span
      className={`inline-flex items-center px-2 py-0.5 text-xs font-medium rounded-full border ${styles[status]}`}
    >
      {labels[status]}
    </span>
  )
}

// Subscription row actions
function SubscriptionActions({
  subscription,
  onRefresh,
}: {
  subscription: Subscription
  onRefresh: () => void
}) {
  const [isOpen, setIsOpen] = useState(false)

  const handleViewInStripe = () => {
    window.open(
      `https://dashboard.stripe.com/subscriptions/${subscription.stripeSubscriptionId}`,
      '_blank'
    )
    setIsOpen(false)
  }

  const handleCancel = async () => {
    // API call would go here
    console.log('Cancelling subscription:', subscription.id)
    setIsOpen(false)
    onRefresh()
  }

  const handleRefund = async () => {
    // API call would go here
    console.log('Refunding subscription:', subscription.id)
    setIsOpen(false)
    onRefresh()
  }

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="p-1.5 rounded-lg hover:bg-white/5 text-white/40 hover:text-white transition-colors"
      >
        <MoreHorizontal className="w-4 h-4" />
      </button>
      {isOpen && (
        <>
          <div className="fixed inset-0 z-10" onClick={() => setIsOpen(false)} />
          <div className="absolute right-0 top-full mt-1 w-48 bg-[#1A1A1A] border border-white/10 rounded-lg shadow-xl z-20 py-1">
            <button
              onClick={handleViewInStripe}
              className="flex items-center gap-2 px-3 py-2 text-sm text-white/70 hover:bg-white/5 hover:text-white w-full"
            >
              <ExternalLink className="w-4 h-4" />
              View in Stripe
            </button>
            {subscription.status === 'active' && (
              <button
                onClick={handleCancel}
                className="flex items-center gap-2 px-3 py-2 text-sm text-white/70 hover:bg-white/5 hover:text-white w-full"
              >
                <XCircle className="w-4 h-4" />
                Cancel Subscription
              </button>
            )}
            {subscription.status !== 'trialing' && (
              <button
                onClick={handleRefund}
                className="flex items-center gap-2 px-3 py-2 text-sm text-red-400 hover:bg-red-500/10 w-full"
              >
                <RotateCcw className="w-4 h-4" />
                Refund
              </button>
            )}
          </div>
        </>
      )}
    </div>
  )
}

export default function AdminSubscriptionsPage() {
  const [stats, setStats] = useState<SubscriptionStats>(mockStats)
  const [subscriptions, setSubscriptions] = useState<Subscription[]>(mockSubscriptions)
  const [filteredSubscriptions, setFilteredSubscriptions] =
    useState<Subscription[]>(mockSubscriptions)
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState<string>('all')
  const [planFilter, setPlanFilter] = useState<string>('all')
  const [isSyncing, setIsSyncing] = useState(false)

  // Filter subscriptions
  useEffect(() => {
    let result = subscriptions

    if (search) {
      const searchLower = search.toLowerCase()
      result = result.filter(
        (sub) =>
          sub.userEmail.toLowerCase().includes(searchLower) ||
          sub.userName?.toLowerCase().includes(searchLower)
      )
    }

    if (statusFilter !== 'all') {
      result = result.filter((sub) => sub.status === statusFilter)
    }

    if (planFilter !== 'all') {
      result = result.filter((sub) => sub.plan === planFilter)
    }

    setFilteredSubscriptions(result)
  }, [subscriptions, search, statusFilter, planFilter])

  // Sync with Stripe
  const handleStripeSync = async () => {
    setIsSyncing(true)
    try {
      // API call would go here
      // await fetch('/api/admin/subscriptions/sync', { method: 'POST' })
      await new Promise((resolve) => setTimeout(resolve, 1500))
      console.log('Synced with Stripe')
    } catch (error) {
      console.error('Sync failed:', error)
    } finally {
      setIsSyncing(false)
    }
  }

  // Format date
  const formatDate = (date: Date) => {
    return date.toLocaleDateString('de-DE', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
    })
  }

  const handleRefresh = () => {
    // Re-fetch subscriptions
    console.log('Refreshing subscriptions')
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-xl font-semibold text-white">Subscriptions</h2>
          <p className="text-white/60 text-sm mt-1">
            Manage all NoBlaze Plus subscriptions
          </p>
        </div>
        <button
          onClick={handleStripeSync}
          disabled={isSyncing}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#D4A853] hover:bg-[#E5B75F] text-[#0A0A0A] font-medium text-sm transition-colors disabled:opacity-50"
        >
          <RefreshCw className={`w-4 h-4 ${isSyncing ? 'animate-spin' : ''}`} />
          {isSyncing ? 'Syncing...' : 'Sync with Stripe'}
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Active Subscriptions"
          value={stats.activeSubscriptions}
          format="number"
          icon={TrendingUp}
          trend={5.2}
        />
        <StatCard
          title="MRR"
          value={stats.mrr}
          format="currency"
          icon={DollarSign}
          trend={8.3}
        />
        <StatCard
          title="ARR"
          value={stats.arr}
          format="currency"
          icon={DollarSign}
        />
        <StatCard
          title="Churn Rate"
          value={stats.churnRate}
          format="percentage"
          icon={TrendingDown}
          trend={-1.2}
        />
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        {/* Search */}
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
          <input
            type="text"
            placeholder="Search by email or name..."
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
            <option value="active">Active</option>
            <option value="trialing">Trial</option>
            <option value="cancelled">Cancelled</option>
            <option value="past_due">Past Due</option>
          </select>
        </div>

        {/* Plan filter */}
        <select
          value={planFilter}
          onChange={(e) => setPlanFilter(e.target.value)}
          className="px-4 py-2.5 rounded-lg bg-[#1A1A1A] border border-white/10 text-white appearance-none focus:outline-none focus:border-[#D4A853]/50 cursor-pointer"
        >
          <option value="all">All Plans</option>
          <option value="monthly">Monthly</option>
          <option value="annual">Annual</option>
        </select>
      </div>

      {/* Subscriptions table */}
      <div className="bg-[#1A1A1A] rounded-xl border border-white/10 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-white/10">
                <th className="text-left text-white/60 text-xs font-medium uppercase tracking-wider px-4 py-3">
                  User
                </th>
                <th className="text-left text-white/60 text-xs font-medium uppercase tracking-wider px-4 py-3">
                  Plan
                </th>
                <th className="text-left text-white/60 text-xs font-medium uppercase tracking-wider px-4 py-3">
                  Status
                </th>
                <th className="text-left text-white/60 text-xs font-medium uppercase tracking-wider px-4 py-3">
                  Amount
                </th>
                <th className="text-left text-white/60 text-xs font-medium uppercase tracking-wider px-4 py-3">
                  Started
                </th>
                <th className="text-left text-white/60 text-xs font-medium uppercase tracking-wider px-4 py-3">
                  Renews
                </th>
                <th className="text-right text-white/60 text-xs font-medium uppercase tracking-wider px-4 py-3">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {filteredSubscriptions.map((subscription) => (
                <tr key={subscription.id} className="hover:bg-white/5 transition-colors">
                  <td className="px-4 py-3">
                    <div>
                      <p className="text-white font-medium">
                        {subscription.userName || 'Unknown'}
                      </p>
                      <p className="text-white/40 text-sm">{subscription.userEmail}</p>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <span className="inline-flex items-center px-2 py-0.5 text-xs font-medium rounded-full bg-[#D4A853]/10 text-[#D4A853] border border-[#D4A853]/20">
                      {subscription.plan === 'monthly' ? 'Monthly' : 'Annual'}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <StatusBadge status={subscription.status} />
                    {subscription.cancelAtPeriodEnd && (
                      <span className="ml-2 text-xs text-white/40">
                        (cancels at period end)
                      </span>
                    )}
                  </td>
                  <td className="px-4 py-3 text-white/80">
                    EUR {subscription.amount.toFixed(2)}
                  </td>
                  <td className="px-4 py-3 text-white/60 text-sm">
                    {formatDate(subscription.startDate)}
                  </td>
                  <td className="px-4 py-3 text-white/60 text-sm">
                    {formatDate(subscription.currentPeriodEnd)}
                  </td>
                  <td className="px-4 py-3 text-right">
                    <SubscriptionActions
                      subscription={subscription}
                      onRefresh={handleRefresh}
                    />
                  </td>
                </tr>
              ))}
              {filteredSubscriptions.length === 0 && (
                <tr>
                  <td colSpan={7} className="px-4 py-8 text-center text-white/40">
                    No subscriptions found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
