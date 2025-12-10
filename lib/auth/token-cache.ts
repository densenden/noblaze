/**
 * Token cache for Clerk authentication in React Native
 * Uses expo-secure-store for secure token persistence
 */

import * as SecureStore from 'expo-secure-store'
import { Platform } from 'react-native'
import { type TokenCache } from '@clerk/clerk-expo'

/**
 * Create a secure token cache for Clerk
 * Uses SecureStore on native platforms, localStorage on web
 */
function createTokenCache(): TokenCache {
  return {
    async getToken(key: string): Promise<string | null> {
      try {
        if (Platform.OS === 'web') {
          // Use localStorage on web
          return typeof window !== 'undefined' ? window.localStorage.getItem(key) : null
        }
        // Use SecureStore on native platforms
        const item = await SecureStore.getItemAsync(key)
        return item
      } catch (err) {
        console.error('Error getting token from cache:', err)
        return null
      }
    },

    async saveToken(key: string, token: string): Promise<void> {
      try {
        if (Platform.OS === 'web') {
          // Use localStorage on web
          if (typeof window !== 'undefined') {
            window.localStorage.setItem(key, token)
          }
          return
        }
        // Use SecureStore on native platforms
        await SecureStore.setItemAsync(key, token)
      } catch (err) {
        console.error('Error saving token to cache:', err)
      }
    },

    async clearToken(key: string): Promise<void> {
      try {
        if (Platform.OS === 'web') {
          // Use localStorage on web
          if (typeof window !== 'undefined') {
            window.localStorage.removeItem(key)
          }
          return
        }
        // Use SecureStore on native platforms
        await SecureStore.deleteItemAsync(key)
      } catch (err) {
        console.error('Error clearing token from cache:', err)
      }
    },
  }
}

export const tokenCache = createTokenCache()
