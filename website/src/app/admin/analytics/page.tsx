/**
 * Admin Analytics Dashboard
 * User growth, revenue, session analytics, conversion funnel
 */

'use client'

export const dynamic = 'force-dynamic'

import { useState } from 'react'
import {
  Users,
  DollarSign,
  Activity,
  TrendingUp,
  ArrowUpRight,
  ArrowDownRight,
  Target,
  Clock,
  Heart,
  Wind,
  Brain,
  Moon,
  Sparkles,
} from 'lucide-react'

// Types
interface TimeSeriesData {
  date: string
  value: number
}

interface CategoryStats {
  name: string
  icon: React.ElementType
  sessions: number
  completionRate: number
  avgMoodChange: number
}

interface FunnelStep {
  name: string
  count: number
  percentage: number
}

// Mock data
const mockUserGrowth: TimeSeriesData[] = [
  { date: '2024-11-01', value: 150 },
  { date: '2024-11-08', value: 168 },
  { date: '2024-11-15', value: 185 },
  { date: '2024-11-22', value: 198 },
  { date: '2024-11-29', value: 215 },
  { date: '2024-12-06', value: 235 },
  { date: '2024-12-08', value: 247 },
]

const mockRevenueGrowth: TimeSeriesData[] = [
  { date: '2024-11-01', value: 520 },
  { date: '2024-11-08', value: 580 },
  { date: '2024-11-15', value: 650 },
  { date: '2024-11-22', value: 720 },
  { date: '2024-11-29', value: 790 },
  { date: '2024-12-06', value: 850 },
  { date: '2024-12-08', value: 892 },
]

const mockCategoryStats: CategoryStats[] = [
  { name: 'Breath', icon: Wind, sessions: 1245, completionRate: 87, avgMoodChange: 2.3 },
  { name: 'Yoga', icon: Activity, sessions: 892, completionRate: 78, avgMoodChange: 2.1 },
  { name: 'Mind', icon: Brain, sessions: 567, completionRate: 82, avgMoodChange: 1.8 },
  { name: 'Sleep', icon: Moon, sessions: 423, completionRate: 91, avgMoodChange: 2.5 },
  { name: 'Create', icon: Sparkles, sessions: 234, completionRate: 74, avgMoodChange: 1.5 },
]

const mockFunnel: FunnelStep[] = [
  { name: 'Website Visit', count: 5420, percentage: 100 },
  { name: 'Sign Up', count: 892, percentage: 16.5 },
  { name: 'Complete Onboarding', count: 654, percentage: 73.3 },
  { name: 'First Session', count: 512, percentage: 78.3 },
  { name: 'Trial Completion', count: 298, percentage: 58.2 },
  { name: 'Subscription', count: 142, percentage: 47.7 },
]

// Line chart component
function LineChart({
  data,
  title,
  format = 'number',
  color = '#D4A853',
}: {
  data: TimeSeriesData[]
  title: string
  format?: 'number' | 'currency'
  color?: string
}) {
  const maxValue = Math.max(...data.map((d) => d.value))
  const minValue = Math.min(...data.map((d) => d.value))
  const range = maxValue - minValue || 1
  const currentValue = data[data.length - 1]?.value || 0
  const previousValue = data[data.length - 2]?.value || currentValue
  const change = ((currentValue - previousValue) / previousValue) * 100

  // Create SVG path
  const points = data.map((d, i) => {
    const x = (i / (data.length - 1)) * 100
    const y = 100 - ((d.value - minValue) / range) * 80
    return `${x},${y}`
  })
  const pathD = `M ${points.join(' L ')}`

  return (
    <div className="bg-[#1A1A1A] rounded-xl border border-white/10 p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-white font-semibold">{title}</h3>
        <div className="flex items-center gap-2">
          <span className="text-xl font-bold text-white">
            {format === 'currency' ? `EUR ${currentValue}` : currentValue}
          </span>
          <span
            className={`flex items-center gap-0.5 text-sm ${
              change >= 0 ? 'text-green-500' : 'text-red-500'
            }`}
          >
            {change >= 0 ? (
              <ArrowUpRight className="w-4 h-4" />
            ) : (
              <ArrowDownRight className="w-4 h-4" />
            )}
            {Math.abs(change).toFixed(1)}%
          </span>
        </div>
      </div>

      {/* Chart */}
      <div className="h-48 relative">
        <svg viewBox="0 0 100 100" className="w-full h-full" preserveAspectRatio="none">
          {/* Grid lines */}
          {[0, 25, 50, 75, 100].map((y) => (
            <line
              key={y}
              x1="0"
              y1={y}
              x2="100"
              y2={y}
              stroke="rgba(255,255,255,0.05)"
              strokeWidth="0.5"
            />
          ))}

          {/* Area fill */}
          <path
            d={`${pathD} L 100,100 L 0,100 Z`}
            fill={`url(#gradient-${title.replace(/\s/g, '')})`}
          />

          {/* Line */}
          <path d={pathD} fill="none" stroke={color} strokeWidth="2" />

          {/* Gradient definition */}
          <defs>
            <linearGradient
              id={`gradient-${title.replace(/\s/g, '')}`}
              x1="0%"
              y1="0%"
              x2="0%"
              y2="100%"
            >
              <stop offset="0%" stopColor={color} stopOpacity="0.3" />
              <stop offset="100%" stopColor={color} stopOpacity="0" />
            </linearGradient>
          </defs>
        </svg>

        {/* X-axis labels */}
        <div className="absolute bottom-0 left-0 right-0 flex justify-between text-xs text-white/40 -mb-5">
          {data.map((d, i) =>
            i % 2 === 0 ? (
              <span key={d.date}>
                {new Date(d.date).toLocaleDateString('de-DE', {
                  day: '2-digit',
                  month: '2-digit',
                })}
              </span>
            ) : (
              <span key={d.date} />
            )
          )}
        </div>
      </div>
    </div>
  )
}

// Category card
function CategoryCard({ category }: { category: CategoryStats }) {
  const Icon = category.icon
  return (
    <div className="bg-[#1A1A1A] rounded-xl border border-white/10 p-4">
      <div className="flex items-center gap-3 mb-4">
        <div className="w-10 h-10 rounded-lg bg-[#D4A853]/10 flex items-center justify-center">
          <Icon className="w-5 h-5 text-[#D4A853]" />
        </div>
        <span className="text-white font-medium">{category.name}</span>
      </div>
      <div className="space-y-2">
        <div className="flex justify-between text-sm">
          <span className="text-white/60">Total Sessions</span>
          <span className="text-white">{category.sessions.toLocaleString()}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-white/60">Completion Rate</span>
          <span className="text-white">{category.completionRate}%</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-white/60">Avg Mood Change</span>
          <span className="text-green-400">+{category.avgMoodChange.toFixed(1)}</span>
        </div>
      </div>
    </div>
  )
}

// Funnel component
function ConversionFunnel({ steps }: { steps: FunnelStep[] }) {
  return (
    <div className="bg-[#1A1A1A] rounded-xl border border-white/10 p-6">
      <h3 className="text-white font-semibold mb-6">Conversion Funnel</h3>
      <div className="space-y-4">
        {steps.map((step, index) => {
          const width = (step.count / steps[0].count) * 100
          return (
            <div key={step.name}>
              <div className="flex items-center justify-between mb-1">
                <span className="text-white/80 text-sm">{step.name}</span>
                <div className="flex items-center gap-2 text-sm">
                  <span className="text-white">{step.count.toLocaleString()}</span>
                  {index > 0 && (
                    <span className="text-white/40">({step.percentage.toFixed(1)}%)</span>
                  )}
                </div>
              </div>
              <div className="h-8 bg-white/5 rounded-lg overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-[#D4A853] to-[#E5B75F] rounded-lg transition-all duration-500"
                  style={{ width: `${width}%` }}
                />
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default function AdminAnalyticsPage() {
  const [timeRange, setTimeRange] = useState<'7d' | '30d' | '90d'>('30d')

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-xl font-semibold text-white">Analytics</h2>
          <p className="text-white/60 text-sm mt-1">
            Track growth, engagement, and conversion metrics
          </p>
        </div>
        <div className="flex gap-2">
          {(['7d', '30d', '90d'] as const).map((range) => (
            <button
              key={range}
              onClick={() => setTimeRange(range)}
              className={`px-4 py-2 rounded-lg text-sm transition-colors ${
                timeRange === range
                  ? 'bg-[#D4A853] text-[#0A0A0A] font-medium'
                  : 'bg-white/5 text-white/60 hover:text-white hover:bg-white/10'
              }`}
            >
              {range === '7d' ? '7 Days' : range === '30d' ? '30 Days' : '90 Days'}
            </button>
          ))}
        </div>
      </div>

      {/* Key metrics */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-[#1A1A1A] rounded-xl border border-white/10 p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-[#D4A853]/10 flex items-center justify-center">
              <Users className="w-5 h-5 text-[#D4A853]" />
            </div>
            <div>
              <p className="text-white/60 text-sm">Total Users</p>
              <p className="text-white text-xl font-semibold">247</p>
            </div>
          </div>
        </div>
        <div className="bg-[#1A1A1A] rounded-xl border border-white/10 p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-[#D4A853]/10 flex items-center justify-center">
              <DollarSign className="w-5 h-5 text-[#D4A853]" />
            </div>
            <div>
              <p className="text-white/60 text-sm">MRR</p>
              <p className="text-white text-xl font-semibold">EUR 892</p>
            </div>
          </div>
        </div>
        <div className="bg-[#1A1A1A] rounded-xl border border-white/10 p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-[#D4A853]/10 flex items-center justify-center">
              <Activity className="w-5 h-5 text-[#D4A853]" />
            </div>
            <div>
              <p className="text-white/60 text-sm">Sessions/Day</p>
              <p className="text-white text-xl font-semibold">124</p>
            </div>
          </div>
        </div>
        <div className="bg-[#1A1A1A] rounded-xl border border-white/10 p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-[#D4A853]/10 flex items-center justify-center">
              <Target className="w-5 h-5 text-[#D4A853]" />
            </div>
            <div>
              <p className="text-white/60 text-sm">Conversion</p>
              <p className="text-white text-xl font-semibold">34.2%</p>
            </div>
          </div>
        </div>
      </div>

      {/* Charts row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <LineChart data={mockUserGrowth} title="User Growth" />
        <LineChart
          data={mockRevenueGrowth}
          title="Revenue Growth"
          format="currency"
          color="#4ADE80"
        />
      </div>

      {/* Session analytics */}
      <div>
        <h3 className="text-white font-semibold mb-4">Session Analytics by Category</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {mockCategoryStats.map((category) => (
            <CategoryCard key={category.name} category={category} />
          ))}
        </div>
      </div>

      {/* Conversion funnel and insights */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ConversionFunnel steps={mockFunnel} />

        {/* Key insights */}
        <div className="bg-[#1A1A1A] rounded-xl border border-white/10 p-6">
          <h3 className="text-white font-semibold mb-4">Key Insights</h3>
          <div className="space-y-4">
            <div className="flex items-start gap-3 p-3 rounded-lg bg-green-500/10 border border-green-500/20">
              <TrendingUp className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-green-400 font-medium">Strong Breath Sessions</p>
                <p className="text-green-400/70 text-sm mt-0.5">
                  Breath exercises have the highest completion rate at 87%
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3 p-3 rounded-lg bg-[#D4A853]/10 border border-[#D4A853]/20">
              <Heart className="w-5 h-5 text-[#D4A853] flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-[#D4A853] font-medium">Sleep Shows Best Mood Impact</p>
                <p className="text-[#D4A853]/70 text-sm mt-0.5">
                  Sleep sessions improve mood by an average of +2.5 points
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3 p-3 rounded-lg bg-blue-500/10 border border-blue-500/20">
              <Clock className="w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-blue-400 font-medium">Peak Usage: Evening</p>
                <p className="text-blue-400/70 text-sm mt-0.5">
                  Most sessions are completed between 7-10 PM
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3 p-3 rounded-lg bg-purple-500/10 border border-purple-500/20">
              <Target className="w-5 h-5 text-purple-400 flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-purple-400 font-medium">Trial Conversion Opportunity</p>
                <p className="text-purple-400/70 text-sm mt-0.5">
                  47.7% of completed trials convert - focus on trial engagement
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
