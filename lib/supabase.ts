import 'react-native-url-polyfill/auto'
import AsyncStorage from '@react-native-async-storage/async-storage'
import { createClient, SupabaseClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.EXPO_PUBLIC_SUPABASE_URL || ''
const supabaseAnonKey = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY || ''

// Check if Supabase is properly configured
export const isSupabaseConfigured = Boolean(
  supabaseUrl &&
  supabaseAnonKey &&
  supabaseUrl !== 'https://your-project.supabase.co' &&
  supabaseAnonKey !== 'your-anon-key'
)

if (!isSupabaseConfigured) {
  console.warn(
    '⚠️ Supabase not configured. Add EXPO_PUBLIC_SUPABASE_URL and EXPO_PUBLIC_SUPABASE_ANON_KEY to .env\n' +
    'Get credentials from: https://supabase.com/dashboard/project/_/settings/api'
  )
}

/**
 * Supabase client configured for React Native with AsyncStorage persistence
 * Returns a mock client if not configured to prevent crashes
 */
export const supabase: SupabaseClient<Database> = isSupabaseConfigured
  ? createClient<Database>(supabaseUrl, supabaseAnonKey, {
      auth: {
        storage: AsyncStorage,
        autoRefreshToken: true,
        persistSession: true,
        detectSessionInUrl: false,
      },
    })
  : createClient<Database>('https://placeholder.supabase.co', 'placeholder-key', {
      auth: {
        storage: AsyncStorage,
        autoRefreshToken: false,
        persistSession: false,
        detectSessionInUrl: false,
      },
    })

// ============================================
// Database Types (synced with Prisma schema)
// ============================================

export type SubscriptionStatus = 'TRIAL' | 'ACTIVE' | 'CANCELLED' | 'EXPIRED'
export type UserSituation = 'QUIT' | 'REDUCE' | 'CURIOUS'
export type SessionTypeKey = 'YOGA' | 'BREATH' | 'MIND' | 'SLEEP' | 'CREATE'
export type MediaType = 'VIDEO' | 'AUDIO' | 'TEXT'

export type Database = {
  public: {
    Tables: {
      users: {
        Row: {
          id: string
          email: string
          clerk_id: string | null
          trial_start_date: string | null
          subscription_status: SubscriptionStatus
          subscription_end_date: string | null
          language_preference: string
          theme_preference: string
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          email: string
          clerk_id?: string | null
          trial_start_date?: string | null
          subscription_status?: SubscriptionStatus
          subscription_end_date?: string | null
          language_preference?: string
          theme_preference?: string
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          email?: string
          clerk_id?: string | null
          trial_start_date?: string | null
          subscription_status?: SubscriptionStatus
          subscription_end_date?: string | null
          language_preference?: string
          theme_preference?: string
          updated_at?: string
        }
      }
      user_preferences: {
        Row: {
          id: string
          user_id: string
          situation: UserSituation
          consumption_times: string[]
          priority_goals: string[]
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          user_id: string
          situation?: UserSituation
          consumption_times?: string[]
          priority_goals?: string[]
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          situation?: UserSituation
          consumption_times?: string[]
          priority_goals?: string[]
          updated_at?: string
        }
      }
      languages: {
        Row: {
          id: string
          code: string
          name: string
          created_at: string
        }
        Insert: {
          id?: string
          code: string
          name: string
          created_at?: string
        }
        Update: {
          id?: string
          code?: string
          name?: string
        }
      }
      session_types: {
        Row: {
          id: string
          key: SessionTypeKey
          name: string
          icon: string | null
          created_at: string
        }
        Insert: {
          id?: string
          key: SessionTypeKey
          name: string
          icon?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          key?: SessionTypeKey
          name?: string
          icon?: string | null
        }
      }
      sessions: {
        Row: {
          id: string
          type_id: string
          duration_minutes: number
          difficulty: number
          media_type: MediaType
          media_url: string
          thumbnail_url: string | null
          is_sos: boolean
          tags: string[]
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          type_id: string
          duration_minutes: number
          difficulty?: number
          media_type?: MediaType
          media_url: string
          thumbnail_url?: string | null
          is_sos?: boolean
          tags?: string[]
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          type_id?: string
          duration_minutes?: number
          difficulty?: number
          media_type?: MediaType
          media_url?: string
          thumbnail_url?: string | null
          is_sos?: boolean
          tags?: string[]
          updated_at?: string
        }
      }
      session_translations: {
        Row: {
          id: string
          session_id: string
          language_id: string
          title: string
          short_description: string
          long_description: string | null
          why_it_helps: string[]
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          session_id: string
          language_id: string
          title: string
          short_description: string
          long_description?: string | null
          why_it_helps?: string[]
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          session_id?: string
          language_id?: string
          title?: string
          short_description?: string
          long_description?: string | null
          why_it_helps?: string[]
          updated_at?: string
        }
      }
      user_sessions: {
        Row: {
          id: string
          user_id: string
          session_id: string
          mood_before: number | null
          mood_after: number | null
          craving_before: number | null
          craving_after: number | null
          completed_at: string
        }
        Insert: {
          id?: string
          user_id: string
          session_id: string
          mood_before?: number | null
          mood_after?: number | null
          craving_before?: number | null
          craving_after?: number | null
          completed_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          session_id?: string
          mood_before?: number | null
          mood_after?: number | null
          craving_before?: number | null
          craving_after?: number | null
          completed_at?: string
        }
      }
      user_favorites: {
        Row: {
          id: string
          user_id: string
          session_id: string
          created_at: string
        }
        Insert: {
          id?: string
          user_id: string
          session_id: string
          created_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          session_id?: string
        }
      }
      user_reflections: {
        Row: {
          id: string
          user_id: string
          week_start: string
          reflection_text: string
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          user_id: string
          week_start: string
          reflection_text: string
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          week_start?: string
          reflection_text?: string
          updated_at?: string
        }
      }
    }
    Views: Record<string, never>
    Functions: Record<string, never>
    Enums: {
      SubscriptionStatus: SubscriptionStatus
      UserSituation: UserSituation
      SessionTypeKey: SessionTypeKey
      MediaType: MediaType
    }
  }
}

export default supabase
