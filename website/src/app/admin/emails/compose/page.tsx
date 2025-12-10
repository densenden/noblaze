/**
 * Admin Email Compose Page
 * Newsletter composer with bilingual support
 * Recipient segment selection
 * Schedule or send now
 */

'use client'

export const dynamic = 'force-dynamic'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import {
  ArrowLeft,
  Send,
  Clock,
  Eye,
  Users,
  Activity,
  AlertCircle,
} from 'lucide-react'

// Types
type Segment = 'all' | 'active' | 'trial' | 'custom'

interface NewsletterForm {
  subjectDe: string
  subjectEn: string
  contentDe: string
  contentEn: string
  segment: Segment
  customFilter: string
  scheduleAt: string | null
}

// Segment options with counts
const segmentOptions = [
  { value: 'all', label: 'All Users', icon: Users, count: 247, description: 'Send to all registered users' },
  { value: 'active', label: 'Active Subscribers', icon: Activity, count: 142, description: 'Users with active subscription' },
  { value: 'trial', label: 'Trial Users', icon: Clock, count: 45, description: 'Users currently in trial period' },
  { value: 'custom', label: 'Custom Filter', icon: AlertCircle, count: null, description: 'Define custom filter criteria' },
]

export default function AdminEmailComposePage() {
  const router = useRouter()
  const [form, setForm] = useState<NewsletterForm>({
    subjectDe: '',
    subjectEn: '',
    contentDe: '',
    contentEn: '',
    segment: 'all',
    customFilter: '',
    scheduleAt: null,
  })
  const [isPreview, setIsPreview] = useState(false)
  const [previewLanguage, setPreviewLanguage] = useState<'de' | 'en'>('de')
  const [isSending, setIsSending] = useState(false)
  const [isScheduling, setIsScheduling] = useState(false)

  // Get selected segment info
  const selectedSegment = segmentOptions.find((s) => s.value === form.segment)

  // Handle form changes
  const updateForm = (field: keyof NewsletterForm, value: string | null) => {
    setForm((prev) => ({ ...prev, [field]: value }))
  }

  // Send test email
  const handleSendTest = async () => {
    console.log('Sending test email...')
    // API call would go here
    alert('Test email sent to your address')
  }

  // Send newsletter
  const handleSend = async () => {
    if (!form.subjectDe || !form.contentDe) {
      alert('Please fill in at least the German subject and content')
      return
    }

    setIsSending(true)
    try {
      // API call would go here
      // await fetch('/api/admin/emails/broadcast', {
      //   method: 'POST',
      //   body: JSON.stringify(form),
      // })
      console.log('Sending newsletter:', form)
      await new Promise((resolve) => setTimeout(resolve, 1500))
      router.push('/admin/emails')
    } catch (error) {
      console.error('Failed to send:', error)
      alert('Failed to send newsletter')
    } finally {
      setIsSending(false)
    }
  }

  // Schedule newsletter
  const handleSchedule = async () => {
    if (!form.scheduleAt) {
      alert('Please select a date and time')
      return
    }

    setIsScheduling(true)
    try {
      console.log('Scheduling newsletter:', form)
      await new Promise((resolve) => setTimeout(resolve, 1500))
      router.push('/admin/emails')
    } catch (error) {
      console.error('Failed to schedule:', error)
      alert('Failed to schedule newsletter')
    } finally {
      setIsScheduling(false)
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link
            href="/admin/emails"
            className="p-2 rounded-lg hover:bg-white/5 text-white/60 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <div>
            <h2 className="text-xl font-semibold text-white">Compose Newsletter</h2>
            <p className="text-white/60 text-sm mt-1">
              Create and send newsletters to your users
            </p>
          </div>
        </div>
        <button
          onClick={() => setIsPreview(!isPreview)}
          className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg transition-colors ${
            isPreview
              ? 'bg-[#D4A853] text-[#0A0A0A]'
              : 'bg-white/5 hover:bg-white/10 text-white/80'
          }`}
        >
          <Eye className="w-4 h-4" />
          {isPreview ? 'Edit' : 'Preview'}
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main content area */}
        <div className="lg:col-span-2 space-y-6">
          {!isPreview ? (
            <>
              {/* German content */}
              <div className="bg-[#1A1A1A] rounded-xl border border-white/10 p-6">
                <div className="flex items-center gap-2 mb-4">
                  <span className="px-2 py-0.5 rounded text-xs font-medium bg-white/10 text-white">
                    DE
                  </span>
                  <h3 className="text-white font-medium">German Content</h3>
                </div>
                <div className="space-y-4">
                  <div>
                    <label className="block text-white/60 text-sm mb-2">
                      Subject Line
                    </label>
                    <input
                      type="text"
                      value={form.subjectDe}
                      onChange={(e) => updateForm('subjectDe', e.target.value)}
                      placeholder="E.g., Deine Woche bei NoBlaze"
                      className="w-full px-4 py-2.5 rounded-lg bg-white/5 border border-white/10 text-white placeholder:text-white/40 focus:outline-none focus:border-[#D4A853]/50"
                    />
                  </div>
                  <div>
                    <label className="block text-white/60 text-sm mb-2">
                      Email Content
                    </label>
                    <textarea
                      value={form.contentDe}
                      onChange={(e) => updateForm('contentDe', e.target.value)}
                      placeholder="Write your newsletter content here..."
                      rows={10}
                      className="w-full px-4 py-2.5 rounded-lg bg-white/5 border border-white/10 text-white placeholder:text-white/40 focus:outline-none focus:border-[#D4A853]/50 resize-none font-mono text-sm"
                    />
                  </div>
                </div>
              </div>

              {/* English content */}
              <div className="bg-[#1A1A1A] rounded-xl border border-white/10 p-6">
                <div className="flex items-center gap-2 mb-4">
                  <span className="px-2 py-0.5 rounded text-xs font-medium bg-white/10 text-white">
                    EN
                  </span>
                  <h3 className="text-white font-medium">English Content</h3>
                </div>
                <div className="space-y-4">
                  <div>
                    <label className="block text-white/60 text-sm mb-2">
                      Subject Line
                    </label>
                    <input
                      type="text"
                      value={form.subjectEn}
                      onChange={(e) => updateForm('subjectEn', e.target.value)}
                      placeholder="E.g., Your Week at NoBlaze"
                      className="w-full px-4 py-2.5 rounded-lg bg-white/5 border border-white/10 text-white placeholder:text-white/40 focus:outline-none focus:border-[#D4A853]/50"
                    />
                  </div>
                  <div>
                    <label className="block text-white/60 text-sm mb-2">
                      Email Content
                    </label>
                    <textarea
                      value={form.contentEn}
                      onChange={(e) => updateForm('contentEn', e.target.value)}
                      placeholder="Write your newsletter content here..."
                      rows={10}
                      className="w-full px-4 py-2.5 rounded-lg bg-white/5 border border-white/10 text-white placeholder:text-white/40 focus:outline-none focus:border-[#D4A853]/50 resize-none font-mono text-sm"
                    />
                  </div>
                </div>
              </div>
            </>
          ) : (
            /* Preview mode */
            <div className="bg-[#1A1A1A] rounded-xl border border-white/10 p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-white font-medium">Preview</h3>
                <div className="flex gap-2">
                  <button
                    onClick={() => setPreviewLanguage('de')}
                    className={`px-3 py-1 rounded text-sm transition-colors ${
                      previewLanguage === 'de'
                        ? 'bg-[#D4A853] text-[#0A0A0A]'
                        : 'bg-white/5 text-white/60 hover:text-white'
                    }`}
                  >
                    DE
                  </button>
                  <button
                    onClick={() => setPreviewLanguage('en')}
                    className={`px-3 py-1 rounded text-sm transition-colors ${
                      previewLanguage === 'en'
                        ? 'bg-[#D4A853] text-[#0A0A0A]'
                        : 'bg-white/5 text-white/60 hover:text-white'
                    }`}
                  >
                    EN
                  </button>
                </div>
              </div>

              {/* Email preview */}
              <div className="bg-white rounded-lg overflow-hidden">
                {/* Header */}
                <div className="bg-[#0A0A0A] p-6 text-center">
                  <div className="inline-flex items-center gap-2">
                    <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#D4A853] to-[#E5B75F] flex items-center justify-center">
                      <span className="text-[#0A0A0A] font-bold text-sm">N</span>
                    </div>
                    <span className="text-white font-semibold">NoBlaze</span>
                  </div>
                </div>

                {/* Subject */}
                <div className="p-4 border-b border-gray-200">
                  <p className="text-gray-500 text-sm">Subject:</p>
                  <p className="text-gray-900 font-medium">
                    {previewLanguage === 'de'
                      ? form.subjectDe || '(No subject)'
                      : form.subjectEn || '(No subject)'}
                  </p>
                </div>

                {/* Content */}
                <div className="p-6 min-h-[300px]">
                  <div className="prose prose-sm max-w-none text-gray-800 whitespace-pre-wrap">
                    {previewLanguage === 'de'
                      ? form.contentDe || 'Your newsletter content will appear here...'
                      : form.contentEn || 'Your newsletter content will appear here...'}
                  </div>
                </div>

                {/* Footer */}
                <div className="bg-gray-50 p-4 text-center text-xs text-gray-500">
                  <p>NoBlaze - Clear Mind. Free Life.</p>
                  <p className="mt-1">
                    <a href="#" className="text-[#D4A853]">Unsubscribe</a>
                    {' | '}
                    <a href="#" className="text-[#D4A853]">View in browser</a>
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Recipient segment */}
          <div className="bg-[#1A1A1A] rounded-xl border border-white/10 p-6">
            <h3 className="text-white font-medium mb-4">Recipients</h3>
            <div className="space-y-2">
              {segmentOptions.map((option) => {
                const Icon = option.icon
                const isSelected = form.segment === option.value
                return (
                  <button
                    key={option.value}
                    onClick={() => updateForm('segment', option.value)}
                    className={`w-full flex items-start gap-3 p-3 rounded-lg transition-colors text-left ${
                      isSelected
                        ? 'bg-[#D4A853]/10 border border-[#D4A853]/30'
                        : 'bg-white/5 hover:bg-white/10 border border-transparent'
                    }`}
                  >
                    <div
                      className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${
                        isSelected ? 'bg-[#D4A853]/20' : 'bg-white/10'
                      }`}
                    >
                      <Icon
                        className={`w-4 h-4 ${
                          isSelected ? 'text-[#D4A853]' : 'text-white/60'
                        }`}
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <span
                          className={`font-medium ${
                            isSelected ? 'text-[#D4A853]' : 'text-white'
                          }`}
                        >
                          {option.label}
                        </span>
                        {option.count !== null && (
                          <span className="text-white/40 text-sm">
                            {option.count}
                          </span>
                        )}
                      </div>
                      <p className="text-white/40 text-xs mt-0.5">
                        {option.description}
                      </p>
                    </div>
                  </button>
                )
              })}
            </div>

            {form.segment === 'custom' && (
              <div className="mt-4">
                <label className="block text-white/60 text-sm mb-2">
                  Custom Filter (JSON)
                </label>
                <textarea
                  value={form.customFilter}
                  onChange={(e) => updateForm('customFilter', e.target.value)}
                  placeholder='{"status": "active", "sessions_gt": 10}'
                  rows={3}
                  className="w-full px-3 py-2 rounded-lg bg-white/5 border border-white/10 text-white placeholder:text-white/40 focus:outline-none focus:border-[#D4A853]/50 font-mono text-sm resize-none"
                />
              </div>
            )}
          </div>

          {/* Schedule */}
          <div className="bg-[#1A1A1A] rounded-xl border border-white/10 p-6">
            <h3 className="text-white font-medium mb-4">Schedule</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-white/60 text-sm mb-2">
                  Send Date & Time (optional)
                </label>
                <input
                  type="datetime-local"
                  value={form.scheduleAt || ''}
                  onChange={(e) =>
                    updateForm('scheduleAt', e.target.value || null)
                  }
                  className="w-full px-4 py-2.5 rounded-lg bg-white/5 border border-white/10 text-white focus:outline-none focus:border-[#D4A853]/50"
                />
                <p className="text-white/40 text-xs mt-2">
                  Leave empty to send immediately
                </p>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="bg-[#1A1A1A] rounded-xl border border-white/10 p-6 space-y-3">
            <button
              onClick={handleSendTest}
              className="w-full px-4 py-2.5 rounded-lg bg-white/5 hover:bg-white/10 text-white/80 text-sm transition-colors"
            >
              Send Test Email
            </button>
            {form.scheduleAt ? (
              <button
                onClick={handleSchedule}
                disabled={isScheduling || !form.subjectDe || !form.contentDe}
                className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[#D4A853] hover:bg-[#E5B75F] text-[#0A0A0A] font-medium text-sm transition-colors disabled:opacity-50"
              >
                <Clock className="w-4 h-4" />
                {isScheduling ? 'Scheduling...' : 'Schedule Newsletter'}
              </button>
            ) : (
              <button
                onClick={handleSend}
                disabled={isSending || !form.subjectDe || !form.contentDe}
                className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[#D4A853] hover:bg-[#E5B75F] text-[#0A0A0A] font-medium text-sm transition-colors disabled:opacity-50"
              >
                <Send className="w-4 h-4" />
                {isSending ? 'Sending...' : 'Send Now'}
              </button>
            )}
            {selectedSegment && selectedSegment.count !== null && (
              <p className="text-white/40 text-xs text-center">
                Will be sent to {selectedSegment.count} recipients
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
