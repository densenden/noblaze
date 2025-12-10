/**
 * Admin Layout Component
 * Provides sidebar navigation and header for admin panel
 * Dark theme matching the main app (#0A0A0A background)
 */

'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { ClerkProvider, UserButton, SignedIn, SignedOut, RedirectToSignIn } from '@clerk/nextjs'
import {
  LayoutDashboard,
  Users,
  CreditCard,
  Mail,
  BarChart3,
  Settings,
  Menu,
  X,
  ChevronRight,
} from 'lucide-react'

// Navigation items for admin sidebar
const navigationItems = [
  { name: 'Dashboard', href: '/admin', icon: LayoutDashboard },
  { name: 'Users', href: '/admin/users', icon: Users },
  { name: 'Subscriptions', href: '/admin/subscriptions', icon: CreditCard },
  { name: 'Emails', href: '/admin/emails', icon: Mail },
  { name: 'Analytics', href: '/admin/analytics', icon: BarChart3 },
  { name: 'Settings', href: '/admin/settings', icon: Settings },
]

function AdminSidebar({
  isOpen,
  onClose,
}: {
  isOpen: boolean
  onClose: () => void
}) {
  const pathname = usePathname()

  return (
    <>
      {/* Mobile backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed top-0 left-0 z-50 h-full w-64 bg-[#1A1A1A] border-r border-white/10 transform transition-transform duration-300 lg:translate-x-0 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Logo */}
        <div className="flex items-center justify-between h-16 px-4 border-b border-white/10">
          <Link href="/admin" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#D4A853] to-[#E5B75F] flex items-center justify-center">
              <span className="text-[#0A0A0A] font-bold text-sm">N</span>
            </div>
            <span className="text-white font-semibold">NoBlaze Admin</span>
          </Link>
          <button
            onClick={onClose}
            className="lg:hidden p-2 text-white/70 hover:text-white"
            aria-label="Close menu"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation */}
        <nav className="p-4 space-y-1">
          {navigationItems.map((item) => {
            const isActive =
              pathname === item.href ||
              (item.href !== '/admin' && pathname.startsWith(item.href))
            const Icon = item.icon

            return (
              <Link
                key={item.name}
                href={item.href}
                onClick={onClose}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors ${
                  isActive
                    ? 'bg-[#D4A853]/10 text-[#D4A853]'
                    : 'text-white/70 hover:bg-white/5 hover:text-white'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span className="font-medium">{item.name}</span>
                {isActive && <ChevronRight className="w-4 h-4 ml-auto" />}
              </Link>
            )
          })}
        </nav>

        {/* Footer */}
        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-white/10">
          <Link
            href="/"
            className="flex items-center gap-2 text-white/50 hover:text-white text-sm transition-colors"
          >
            <span>Back to Website</span>
          </Link>
        </div>
      </aside>
    </>
  )
}

function AdminHeader({ onMenuClick }: { onMenuClick: () => void }) {
  const pathname = usePathname()

  // Get current page title from navigation
  const currentPage = navigationItems.find(
    (item) =>
      pathname === item.href ||
      (item.href !== '/admin' && pathname.startsWith(item.href))
  )

  return (
    <header className="sticky top-0 z-30 h-16 bg-[#0A0A0A] border-b border-white/10">
      <div className="flex items-center justify-between h-full px-4 lg:px-6">
        {/* Left side */}
        <div className="flex items-center gap-4">
          <button
            onClick={onMenuClick}
            className="lg:hidden p-2 text-white/70 hover:text-white"
            aria-label="Open menu"
          >
            <Menu className="w-5 h-5" />
          </button>
          <h1 className="text-lg font-semibold text-white">
            {currentPage?.name || 'Admin'}
          </h1>
        </div>

        {/* Right side */}
        <div className="flex items-center gap-4">
          <SignedIn>
            <UserButton
              appearance={{
                elements: {
                  avatarBox: 'w-8 h-8',
                  userButtonPopoverCard: 'bg-[#1A1A1A] border border-white/10',
                  userButtonPopoverActionButton: 'text-white hover:bg-white/5',
                  userButtonPopoverActionButtonText: 'text-white',
                  userButtonPopoverFooter: 'hidden',
                },
              }}
            />
          </SignedIn>
        </div>
      </div>
    </header>
  )
}

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const [sidebarOpen, setSidebarOpen] = useState(false)

  return (
    <ClerkProvider>
      <SignedIn>
        <div className="min-h-screen bg-[#0A0A0A]">
          {/* Sidebar */}
          <AdminSidebar
            isOpen={sidebarOpen}
            onClose={() => setSidebarOpen(false)}
          />

          {/* Main content */}
          <div className="lg:pl-64">
            <AdminHeader onMenuClick={() => setSidebarOpen(true)} />
            <main className="p-4 lg:p-6">{children}</main>
          </div>
        </div>
      </SignedIn>
      <SignedOut>
        <RedirectToSignIn />
      </SignedOut>
    </ClerkProvider>
  )
}
