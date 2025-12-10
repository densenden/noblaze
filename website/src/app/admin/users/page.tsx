/**
 * Admin Users List Page
 * Searchable, filterable user table with pagination
 */

'use client'

export const dynamic = 'force-dynamic'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import {
  Search,
  Filter,
  Download,
  ChevronLeft,
  ChevronRight,
  MoreHorizontal,
  Eye,
  Mail,
  Trash2,
  Calendar,
  User,
} from 'lucide-react'

// Types
interface UserData {
  id: string
  email: string
  name: string | null
  avatar: string | null
  status: 'trial' | 'active' | 'expired' | 'cancelled'
  plan: 'free' | 'monthly' | 'annual' | null
  sessions: number
  joinedAt: Date
  lastActiveAt: Date | null
}

interface Pagination {
  page: number
  limit: number
  total: number
  totalPages: number
}

// Mock data
const mockUsers: UserData[] = [
  {
    id: '1',
    email: 'max@example.com',
    name: 'Max Mustermann',
    avatar: null,
    status: 'active',
    plan: 'monthly',
    sessions: 24,
    joinedAt: new Date('2024-11-15'),
    lastActiveAt: new Date('2024-12-08'),
  },
  {
    id: '2',
    email: 'anna@example.com',
    name: 'Anna Schmidt',
    avatar: null,
    status: 'trial',
    plan: null,
    sessions: 5,
    joinedAt: new Date('2024-12-05'),
    lastActiveAt: new Date('2024-12-07'),
  },
  {
    id: '3',
    email: 'tom@example.com',
    name: 'Tom Weber',
    avatar: null,
    status: 'active',
    plan: 'annual',
    sessions: 87,
    joinedAt: new Date('2024-09-20'),
    lastActiveAt: new Date('2024-12-08'),
  },
  {
    id: '4',
    email: 'lisa@example.com',
    name: 'Lisa Mueller',
    avatar: null,
    status: 'expired',
    plan: null,
    sessions: 12,
    joinedAt: new Date('2024-10-10'),
    lastActiveAt: new Date('2024-11-15'),
  },
  {
    id: '5',
    email: 'jan@example.com',
    name: 'Jan Fischer',
    avatar: null,
    status: 'trial',
    plan: null,
    sessions: 2,
    joinedAt: new Date('2024-12-07'),
    lastActiveAt: new Date('2024-12-08'),
  },
]

// Status badge component
function StatusBadge({ status }: { status: UserData['status'] }) {
  const styles = {
    trial: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
    active: 'bg-green-500/10 text-green-400 border-green-500/20',
    expired: 'bg-red-500/10 text-red-400 border-red-500/20',
    cancelled: 'bg-gray-500/10 text-gray-400 border-gray-500/20',
  }

  const labels = {
    trial: 'Trial',
    active: 'Active',
    expired: 'Expired',
    cancelled: 'Cancelled',
  }

  return (
    <span
      className={`inline-flex items-center px-2 py-0.5 text-xs font-medium rounded-full border ${styles[status]}`}
    >
      {labels[status]}
    </span>
  )
}

// Plan badge component
function PlanBadge({ plan }: { plan: UserData['plan'] }) {
  if (!plan || plan === 'free') {
    return <span className="text-white/40 text-sm">-</span>
  }

  const label = plan === 'monthly' ? 'Monthly' : 'Annual'
  return (
    <span className="inline-flex items-center px-2 py-0.5 text-xs font-medium rounded-full bg-[#D4A853]/10 text-[#D4A853] border border-[#D4A853]/20">
      {label}
    </span>
  )
}

// User avatar component
function UserAvatar({ name, avatar }: { name: string | null; avatar: string | null }) {
  if (avatar) {
    return (
      <img
        src={avatar}
        alt={name || 'User'}
        className="w-8 h-8 rounded-full object-cover"
      />
    )
  }

  const initial = name?.charAt(0).toUpperCase() || 'U'
  return (
    <div className="w-8 h-8 rounded-full bg-[#D4A853]/10 flex items-center justify-center">
      <span className="text-[#D4A853] text-sm font-medium">{initial}</span>
    </div>
  )
}

// User row dropdown
function UserRowActions({ userId }: { userId: string }) {
  const [isOpen, setIsOpen] = useState(false)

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
            <Link
              href={`/admin/users/${userId}`}
              className="flex items-center gap-2 px-3 py-2 text-sm text-white/70 hover:bg-white/5 hover:text-white"
            >
              <Eye className="w-4 h-4" />
              View Details
            </Link>
            <button className="flex items-center gap-2 px-3 py-2 text-sm text-white/70 hover:bg-white/5 hover:text-white w-full">
              <Mail className="w-4 h-4" />
              Send Email
            </button>
            <button className="flex items-center gap-2 px-3 py-2 text-sm text-red-400 hover:bg-red-500/10 w-full">
              <Trash2 className="w-4 h-4" />
              Delete User
            </button>
          </div>
        </>
      )}
    </div>
  )
}

export default function AdminUsersPage() {
  const [users, setUsers] = useState<UserData[]>(mockUsers)
  const [filteredUsers, setFilteredUsers] = useState<UserData[]>(mockUsers)
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState<string>('all')
  const [pagination, setPagination] = useState<Pagination>({
    page: 1,
    limit: 10,
    total: mockUsers.length,
    totalPages: 1,
  })
  const [isLoading, setIsLoading] = useState(false)

  // Filter users based on search and status
  useEffect(() => {
    let result = users

    if (search) {
      const searchLower = search.toLowerCase()
      result = result.filter(
        (user) =>
          user.email.toLowerCase().includes(searchLower) ||
          user.name?.toLowerCase().includes(searchLower)
      )
    }

    if (statusFilter !== 'all') {
      result = result.filter((user) => user.status === statusFilter)
    }

    setFilteredUsers(result)
    setPagination((prev) => ({
      ...prev,
      total: result.length,
      totalPages: Math.ceil(result.length / prev.limit),
      page: 1,
    }))
  }, [users, search, statusFilter])

  // Format date
  const formatDate = (date: Date | null) => {
    if (!date) return '-'
    return date.toLocaleDateString('de-DE', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
    })
  }

  // Export to CSV
  const exportCSV = () => {
    const headers = ['Email', 'Name', 'Status', 'Plan', 'Sessions', 'Joined', 'Last Active']
    const rows = filteredUsers.map((user) => [
      user.email,
      user.name || '',
      user.status,
      user.plan || 'free',
      user.sessions.toString(),
      formatDate(user.joinedAt),
      formatDate(user.lastActiveAt),
    ])

    const csv = [headers.join(','), ...rows.map((row) => row.join(','))].join('\n')
    const blob = new Blob([csv], { type: 'text/csv' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `noblaze-users-${new Date().toISOString().split('T')[0]}.csv`
    a.click()
    URL.revokeObjectURL(url)
  }

  // Get paginated users
  const paginatedUsers = filteredUsers.slice(
    (pagination.page - 1) * pagination.limit,
    pagination.page * pagination.limit
  )

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-xl font-semibold text-white">User Management</h2>
          <p className="text-white/60 text-sm mt-1">
            {pagination.total} users total
          </p>
        </div>
        <button
          onClick={exportCSV}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-white/5 hover:bg-white/10 text-white/80 text-sm transition-colors"
        >
          <Download className="w-4 h-4" />
          Export CSV
        </button>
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
            <option value="trial">Trial</option>
            <option value="active">Active</option>
            <option value="expired">Expired</option>
            <option value="cancelled">Cancelled</option>
          </select>
        </div>
      </div>

      {/* Table */}
      <div className="bg-[#1A1A1A] rounded-xl border border-white/10 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-white/10">
                <th className="text-left text-white/60 text-xs font-medium uppercase tracking-wider px-4 py-3">
                  User
                </th>
                <th className="text-left text-white/60 text-xs font-medium uppercase tracking-wider px-4 py-3">
                  Status
                </th>
                <th className="text-left text-white/60 text-xs font-medium uppercase tracking-wider px-4 py-3">
                  Plan
                </th>
                <th className="text-left text-white/60 text-xs font-medium uppercase tracking-wider px-4 py-3">
                  Sessions
                </th>
                <th className="text-left text-white/60 text-xs font-medium uppercase tracking-wider px-4 py-3">
                  Joined
                </th>
                <th className="text-left text-white/60 text-xs font-medium uppercase tracking-wider px-4 py-3">
                  Last Active
                </th>
                <th className="text-right text-white/60 text-xs font-medium uppercase tracking-wider px-4 py-3">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {paginatedUsers.map((user) => (
                <tr key={user.id} className="hover:bg-white/5 transition-colors">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <UserAvatar name={user.name} avatar={user.avatar} />
                      <div>
                        <Link
                          href={`/admin/users/${user.id}`}
                          className="text-white font-medium hover:text-[#D4A853] transition-colors"
                        >
                          {user.name || 'Unknown'}
                        </Link>
                        <p className="text-white/40 text-sm">{user.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <StatusBadge status={user.status} />
                  </td>
                  <td className="px-4 py-3">
                    <PlanBadge plan={user.plan} />
                  </td>
                  <td className="px-4 py-3 text-white/80">{user.sessions}</td>
                  <td className="px-4 py-3 text-white/60 text-sm">
                    {formatDate(user.joinedAt)}
                  </td>
                  <td className="px-4 py-3 text-white/60 text-sm">
                    {formatDate(user.lastActiveAt)}
                  </td>
                  <td className="px-4 py-3 text-right">
                    <UserRowActions userId={user.id} />
                  </td>
                </tr>
              ))}
              {paginatedUsers.length === 0 && (
                <tr>
                  <td colSpan={7} className="px-4 py-8 text-center text-white/40">
                    No users found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        {pagination.totalPages > 1 && (
          <div className="flex items-center justify-between px-4 py-3 border-t border-white/10">
            <p className="text-white/40 text-sm">
              Showing {(pagination.page - 1) * pagination.limit + 1} to{' '}
              {Math.min(pagination.page * pagination.limit, pagination.total)} of{' '}
              {pagination.total}
            </p>
            <div className="flex items-center gap-2">
              <button
                onClick={() =>
                  setPagination((prev) => ({ ...prev, page: prev.page - 1 }))
                }
                disabled={pagination.page === 1}
                className="p-2 rounded-lg hover:bg-white/5 text-white/60 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <span className="text-white/60 text-sm">
                Page {pagination.page} of {pagination.totalPages}
              </span>
              <button
                onClick={() =>
                  setPagination((prev) => ({ ...prev, page: prev.page + 1 }))
                }
                disabled={pagination.page === pagination.totalPages}
                className="p-2 rounded-lg hover:bg-white/5 text-white/60 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
