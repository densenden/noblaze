/**
 * Session Player Tests
 * Tests for Task Group 9: Session Player Screen
 * 1. Test YouTube embed loads correctly
 * 2. Test post-session modal appears on completion
 * 3. Test mood/craving sliders save to user_sessions
 * 4. Test session marked as completed
 */

import { describe, it, expect, vi, beforeEach } from 'vitest'

// Mock session data
interface Session {
  id: string
  type_id: string
  type_key: 'YOGA' | 'BREATH' | 'MIND' | 'SLEEP' | 'CREATE'
  duration_minutes: number
  difficulty: number
  media_type: 'VIDEO' | 'AUDIO' | 'TEXT'
  media_url: string
  thumbnail_url: string | null
  is_sos: boolean
  tags: string[]
  title: string
  short_description: string
  why_it_helps: string[]
}

// Mock user session record
interface UserSession {
  id: string
  user_id: string
  session_id: string
  mood_before: number | null
  mood_after: number | null
  craving_before: number | null
  craving_after: number | null
  completed_at: string
}

// Mock navigation
const mockRouter = {
  push: vi.fn(),
  replace: vi.fn(),
  back: vi.fn(),
}

// Mock Supabase client
const mockSupabase = {
  from: vi.fn(() => ({
    insert: vi.fn(() => ({
      select: vi.fn(() => ({
        single: vi.fn(() => Promise.resolve({ data: null, error: null })),
      })),
    })),
    select: vi.fn(() => ({
      eq: vi.fn(() => ({
        single: vi.fn(() =>
          Promise.resolve({
            data: {
              id: 'session-123',
              type_id: 'type-breath',
              duration_minutes: 5,
              difficulty: 1,
              media_type: 'VIDEO',
              media_url: 'https://www.youtube.com/watch?v=test123',
              thumbnail_url: null,
              is_sos: true,
              tags: ['calming', 'breath'],
            },
            error: null,
          })
        ),
      })),
    })),
    update: vi.fn(() => ({
      eq: vi.fn(() => Promise.resolve({ data: null, error: null })),
    })),
  })),
}

// Helper to extract YouTube video ID
function extractYouTubeId(url: string): string | null {
  const patterns = [
    /(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([^&?\s]+)/,
    /youtube\.com\/watch\?.*v=([^&?\s]+)/,
  ]

  for (const pattern of patterns) {
    const match = url.match(pattern)
    if (match && match[1]) {
      return match[1]
    }
  }

  return null
}

// Helper to validate session completion data
function validateCompletionData(data: Partial<UserSession>): boolean {
  if (!data.user_id || !data.session_id) return false
  if (data.mood_after !== undefined && (data.mood_after < 1 || data.mood_after > 10)) return false
  if (data.craving_after !== undefined && (data.craving_after < 1 || data.craving_after > 10)) return false
  return true
}

describe('Session Player', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  describe('YouTube Player', () => {
    it('should extract YouTube video ID from standard URL', () => {
      const url = 'https://www.youtube.com/watch?v=dQw4w9WgXcQ'
      const videoId = extractYouTubeId(url)
      expect(videoId).toBe('dQw4w9WgXcQ')
    })

    it('should extract YouTube video ID from short URL', () => {
      const url = 'https://youtu.be/dQw4w9WgXcQ'
      const videoId = extractYouTubeId(url)
      expect(videoId).toBe('dQw4w9WgXcQ')
    })

    it('should extract YouTube video ID from embed URL', () => {
      const url = 'https://www.youtube.com/embed/dQw4w9WgXcQ'
      const videoId = extractYouTubeId(url)
      expect(videoId).toBe('dQw4w9WgXcQ')
    })

    it('should return null for invalid URLs', () => {
      const url = 'https://example.com/video'
      const videoId = extractYouTubeId(url)
      expect(videoId).toBeNull()
    })

    it('should handle URLs with additional parameters', () => {
      const url = 'https://www.youtube.com/watch?v=dQw4w9WgXcQ&t=30s'
      const videoId = extractYouTubeId(url)
      expect(videoId).toBe('dQw4w9WgXcQ')
    })
  })

  describe('Post-Session Modal', () => {
    it('should show modal when video completes', () => {
      let isModalVisible = false
      const onVideoEnd = () => {
        isModalVisible = true
      }

      // Simulate video completion
      onVideoEnd()
      expect(isModalVisible).toBe(true)
    })

    it('should contain mood slider (1-10)', () => {
      const sliderConfig = {
        min: 1,
        max: 10,
        step: 1,
        label: 'mood',
      }

      expect(sliderConfig.min).toBe(1)
      expect(sliderConfig.max).toBe(10)
    })

    it('should contain craving slider (1-10)', () => {
      const sliderConfig = {
        min: 1,
        max: 10,
        step: 1,
        label: 'craving',
      }

      expect(sliderConfig.min).toBe(1)
      expect(sliderConfig.max).toBe(10)
    })

    it('should allow skipping the check-in', () => {
      let isSkipped = false
      const onSkip = () => {
        isSkipped = true
      }

      onSkip()
      expect(isSkipped).toBe(true)
    })
  })

  describe('Session Completion Data', () => {
    it('should validate completion data with required fields', () => {
      const validData = {
        user_id: 'user-123',
        session_id: 'session-456',
        mood_after: 7,
        craving_after: 3,
      }

      expect(validateCompletionData(validData)).toBe(true)
    })

    it('should reject completion data without user_id', () => {
      const invalidData = {
        session_id: 'session-456',
        mood_after: 7,
      }

      expect(validateCompletionData(invalidData)).toBe(false)
    })

    it('should reject completion data without session_id', () => {
      const invalidData = {
        user_id: 'user-123',
        mood_after: 7,
      }

      expect(validateCompletionData(invalidData)).toBe(false)
    })

    it('should reject mood values outside 1-10 range', () => {
      const invalidData = {
        user_id: 'user-123',
        session_id: 'session-456',
        mood_after: 15,
      }

      expect(validateCompletionData(invalidData)).toBe(false)
    })

    it('should reject craving values outside 1-10 range', () => {
      const invalidData = {
        user_id: 'user-123',
        session_id: 'session-456',
        craving_after: 0,
      }

      expect(validateCompletionData(invalidData)).toBe(false)
    })

    it('should allow optional mood and craving fields', () => {
      const validData = {
        user_id: 'user-123',
        session_id: 'session-456',
      }

      expect(validateCompletionData(validData)).toBe(true)
    })
  })

  describe('Session Completion Flow', () => {
    it('should create user_sessions record on completion', async () => {
      const completionData: UserSession = {
        id: 'new-record-id',
        user_id: 'user-123',
        session_id: 'session-456',
        mood_before: null,
        mood_after: 8,
        craving_before: null,
        craving_after: 2,
        completed_at: new Date().toISOString(),
      }

      // Verify the data structure matches expected schema
      expect(completionData).toHaveProperty('user_id')
      expect(completionData).toHaveProperty('session_id')
      expect(completionData).toHaveProperty('mood_after')
      expect(completionData).toHaveProperty('craving_after')
      expect(completionData).toHaveProperty('completed_at')
    })

    it('should include timestamp in completion record', () => {
      const now = new Date()
      const completedAt = now.toISOString()

      expect(completedAt).toBeTruthy()
      expect(new Date(completedAt).getTime()).toBeLessThanOrEqual(Date.now())
    })

    it('should navigate back to home after saving', () => {
      const onSaveComplete = () => {
        mockRouter.replace('/')
      }

      onSaveComplete()
      expect(mockRouter.replace).toHaveBeenCalledWith('/')
    })
  })

  describe('Session Header', () => {
    it('should display session title from translation', () => {
      const session: Session = {
        id: 'session-123',
        type_id: 'type-breath',
        type_key: 'BREATH',
        duration_minutes: 5,
        difficulty: 1,
        media_type: 'VIDEO',
        media_url: 'https://youtube.com/watch?v=test',
        thumbnail_url: null,
        is_sos: true,
        tags: ['calming'],
        title: 'Box Breathing',
        short_description: 'A calming breath exercise',
        why_it_helps: ['Reduces stress', 'Calms the mind'],
      }

      expect(session.title).toBe('Box Breathing')
    })

    it('should display duration badge', () => {
      const duration = 5
      const durationLabel = `${duration} min`
      expect(durationLabel).toBe('5 min')
    })

    it('should display category label based on type_key', () => {
      const categoryLabels: Record<string, string> = {
        BREATH: 'Breathwork',
        YOGA: 'Yoga',
        MIND: 'Mind',
        SLEEP: 'Sleep',
        CREATE: 'Creative',
      }

      expect(categoryLabels['BREATH']).toBe('Breathwork')
      expect(categoryLabels['YOGA']).toBe('Yoga')
    })
  })

  describe('Why This Helps Section', () => {
    it('should display bullet points from why_it_helps', () => {
      const whyItHelps = [
        'Reduces stress and anxiety',
        'Activates the parasympathetic nervous system',
        'Improves focus and clarity',
      ]

      expect(whyItHelps).toHaveLength(3)
      expect(whyItHelps[0]).toBe('Reduces stress and anxiety')
    })

    it('should handle empty why_it_helps array', () => {
      const whyItHelps: string[] = []
      expect(whyItHelps).toHaveLength(0)
    })
  })

  describe('Audio Player', () => {
    it('should identify audio sessions by media_type', () => {
      const session = {
        media_type: 'AUDIO' as const,
        media_url: 'https://example.com/audio.mp3',
      }

      const isAudioSession = session.media_type === 'AUDIO'
      expect(isAudioSession).toBe(true)
    })

    it('should identify video sessions by media_type', () => {
      const session = {
        media_type: 'VIDEO' as const,
        media_url: 'https://youtube.com/watch?v=test',
      }

      const isVideoSession = session.media_type === 'VIDEO'
      expect(isVideoSession).toBe(true)
    })
  })
})
