/**
 * Admin Dashboard Page
 * Shows key metrics, charts, and recent activity
 */

'use client'

export const dynamic = 'force-dynamic'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import {
  Users,
  DollarSign,
  Activity,
  TrendingUp,
  ArrowUpRight,
  ArrowDownRight,
  Clock,
  UserPlus,
  CreditCard,
  Mail,
} from 'lucide-react'

// Types for dashboard data
interface DashboardStats {
  totalUsers: number
  totalUsersChange: number
  mrr: number
  mrrChange: number
  activeUsers: number
  activeUsersChange: number
  trialConversion: number
  trialConversionChange: number
}

interface ChartDataPoint {
  date: string
  value: number
}

interface ActivityItem {
  id: string
  type: 'user_signup' | 'subscription' | 'session' | 'email'
  description: string
  timestamp: Date
  userId?: string
}

// Mock data for MVP
const mockStats: DashboardStats = {
  totalUsers: 247,
  totalUsersChange: 12.5,
  mrr: 892,
  mrrChange: 8.3,
  activeUsers: 184,
  activeUsersChange: -2.1,
  trialConversion: 34.2,
  trialConversionChange: 5.7,
}

const mockSignupsData: ChartDataPoint[] = [
  { date: '2024-12-01', value: 12 },
  { date: '2024-12-02', value: 8 },
  { date: '2024-12-03', value: 15 },
  { date: '2024-12-04', value: 11 },
  { date: '2024-12-05', value: 18 },
  { date: '2024-12-06', value: 22 },
  { date: '2024-12-07', value: 16 },
]

const mockRevenueData: ChartDataPoint[] = [
  { date: '2024-12-01', value: 680 },
  { date: '2024-12-02', value: 720 },
  { date: '2024-12-03', value: 750 },
  { date: '2024-12-04', value: 790 },
  { date: '2024-12-05', value: 830 },
  { date: '2024-12-06', value: 860 },
  { date: '2024-12-07', value: 892 },
]

const mockActivity: ActivityItem[] = [
  {
    id: '1',
    type: 'user_signup',
    description: 'New user signed up: max@example.com',
    timestamp: new Date(Date.now() - 1000 * 60 * 5),
  },
  {
    id: '2',
    type: 'subscription',
    description: 'User upgraded to NoBlaze Plus',
    timestamp: new Date(Date.now() - 1000 * 60 * 15),
  },
  {
    id: '3',
    type: 'session',
    description: 'User completed 10th session',
    timestamp: new Date(Date.now() - 1000 * 60 * 30),
  },
  {
    id: '4',
    type: 'email',
    description: 'Trial ending email sent to 12 users',
    timestamp: new Date(Date.now() - 1000 * 60 * 45),
  },
  {
    id: '5',
    type: 'user_signup',
    description: 'New user signed up: anna@example.com',
    timestamp: new Date(Date.now() - 1000 * 60 * 60),
  },
]

// Metric card component
function MetricCard({
  title,
  value,
  change,
  icon: Icon,
  format = 'number',
}: {
  title: string
  value: number
  change: number
  icon: React.ElementType
  format?: 'number' | 'currency' | 'percentage'
}) {
  const isPositive = change >= 0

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
        <div
          className={`flex items-center gap-1 text-sm ${
            isPositive ? 'text-green-500' : 'text-red-500'
          }`}
        >
          {isPositive ? (
            <ArrowUpRight className="w-4 h-4" />
          ) : (
            <ArrowDownRight className="w-4 h-4" />
          )}
          <span>{Math.abs(change).toFixed(1)}%</span>
        </div>
      </div>
    </div>
  )
}

// Simple bar chart component
function SimpleChart({
  data,
  title,
  format = 'number',
}: {
  data: ChartDataPoint[]
  title: string
  format?: 'number' | 'currency'
}) {
  const maxValue = Math.max(...data.map((d) => d.value))

  return (
    <div className="bg-[#1A1A1A] rounded-xl border border-white/10 p-6">
      <h3 className="text-white font-semibold mb-4">{title}</h3>
      <div className="flex items-end gap-2 h-40">
        {data.map((point) => {
          const height = (point.value / maxValue) * 100
          return (
            <div key={point.date} className="flex-1 flex flex-col items-center gap-2">
              <div className="w-full relative flex-1 flex items-end">
                <div
                  className="w-full bg-[#D4A853] rounded-t-sm transition-all duration-300 hover:bg-[#E5B75F]"
                  style={{ height: `${height}%` }}
                  title={`${point.date}: ${format === 'currency' ? 'EUR ' : ''}${point.value}`}
                />
              </div>
              <span className="text-[10px] text-white/40">
                {new Date(point.date).getDate()}
              </span>
            </div>
          )
        })}
      </div>
    </div>
  )
}

// Activity feed component
function ActivityFeed({ activities }: { activities: ActivityItem[] }) {
  const getIcon = (type: ActivityItem['type']) => {
    switch (type) {
      case 'user_signup':
        return UserPlus
      case 'subscription':
        return CreditCard
      case 'session':
        return Activity
      case 'email':
        return Mail
    }
  }

  const formatTime = (date: Date) => {
    const diff = Date.now() - date.getTime()
    const minutes = Math.floor(diff / 1000 / 60)
    if (minutes < 60) return `${minutes}m ago`
    const hours = Math.floor(minutes / 60)
    if (hours < 24) return `${hours}h ago`
    return `${Math.floor(hours / 24)}d ago`
  }

  return (
    <div className="bg-[#1A1A1A] rounded-xl border border-white/10 p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-white font-semibold">Recent Activity</h3>
        <Link
          href="/admin/analytics"
          className="text-[#D4A853] text-sm hover:underline"
        >
          View all
        </Link>
      </div>
      <div className="space-y-4">
        {activities.map((activity) => {
          const Icon = getIcon(activity.type)
          return (
            <div key={activity.id} className="flex items-start gap-3">
              <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center flex-shrink-0">
                <Icon className="w-4 h-4 text-white/60" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-white/80 text-sm truncate">{activity.description}</p>
                <p className="text-white/40 text-xs flex items-center gap-1 mt-0.5">
                  <Clock className="w-3 h-3" />
                  {formatTime(activity.timestamp)}
                </p>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default function AdminDashboardPage() {
  const [stats, setStats] = useState<DashboardStats>(mockStats)
  const [signupsData, setSignupsData] = useState<ChartDataPoint[]>(mockSignupsData)
  const [revenueData, setRevenueData] = useState<ChartDataPoint[]>(mockRevenueData)
  const [activity, setActivity] = useState<ActivityItem[]>(mockActivity)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // In production, fetch real data from API
    // For MVP, use mock data
    const fetchData = async () => {
      try {
        // const response = await fetch('/api/admin/stats')
        // const data = await response.json()
        // setStats(data.stats)
        // setSignupsData(data.signups)
        // setRevenueData(data.revenue)
        // setActivity(data.activity)
      } catch (error) {
        console.error('Failed to fetch dashboard data:', error)
      } finally {
        setIsLoading(false)
      }
    }

    fetchData()
  }, [])

  if (isLoading) {
    return (
      <div className="space-y-6">
        {/* Skeleton loading */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {[...Array(4)].map((_, i) => (
            <div
              key={i}
              className="bg-[#1A1A1A] rounded-xl border border-white/10 p-6 animate-pulse"
            >
              <div className="h-4 bg-white/10 rounded w-24 mb-4" />
              <div className="h-8 bg-white/10 rounded w-32" />
            </div>
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Welcome message */}
      <div className="bg-gradient-to-r from-[#D4A853]/10 to-transparent rounded-xl border border-[#D4A853]/20 p-6">
        <h2 className="text-xl font-semibold text-white mb-1">Welcome back</h2>
        <p className="text-white/60">
          Here is what is happening with NoBlaze today.
        </p>
      </div>

      {/* Metric cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard
          title="Total Users"
          value={stats.totalUsers}
          change={stats.totalUsersChange}
          icon={Users}
        />
        <MetricCard
          title="MRR"
          value={stats.mrr}
          change={stats.mrrChange}
          icon={DollarSign}
          format="currency"
        />
        <MetricCard
          title="Active Users"
          value={stats.activeUsers}
          change={stats.activeUsersChange}
          icon={Activity}
        />
        <MetricCard
          title="Trial Conversion"
          value={stats.trialConversion}
          change={stats.trialConversionChange}
          icon={TrendingUp}
          format="percentage"
        />
      </div>

      {/* Charts row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <SimpleChart data={signupsData} title="Signups (Last 7 Days)" />
        <SimpleChart data={revenueData} title="Revenue (Last 7 Days)" format="currency" />
      </div>

      {/* Activity feed */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ActivityFeed activities={activity} />

        {/* Quick actions */}
        <div className="bg-[#1A1A1A] rounded-xl border border-white/10 p-6">
          <h3 className="text-white font-semibold mb-4">Quick Actions</h3>
          <div className="grid grid-cols-2 gap-3">
            <Link
              href="/admin/users"
              className="flex items-center gap-3 p-4 rounded-lg bg-white/5 hover:bg-white/10 transition-colors"
            >
              <Users className="w-5 h-5 text-[#D4A853]" />
              <span className="text-white/80 text-sm">Manage Users</span>
            </Link>
            <Link
              href="/admin/emails/compose"
              className="flex items-center gap-3 p-4 rounded-lg bg-white/5 hover:bg-white/10 transition-colors"
            >
              <Mail className="w-5 h-5 text-[#D4A853]" />
              <span className="text-white/80 text-sm">Send Newsletter</span>
            </Link>
            <Link
              href="/admin/subscriptions"
              className="flex items-center gap-3 p-4 rounded-lg bg-white/5 hover:bg-white/10 transition-colors"
            >
              <CreditCard className="w-5 h-5 text-[#D4A853]" />
              <span className="text-white/80 text-sm">View Subscriptions</span>
            </Link>
            <Link
              href="/admin/analytics"
              className="flex items-center gap-3 p-4 rounded-lg bg-white/5 hover:bg-white/10 transition-colors"
            >
              <TrendingUp className="w-5 h-5 text-[#D4A853]" />
              <span className="text-white/80 text-sm">View Analytics</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
