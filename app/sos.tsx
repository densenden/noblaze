/**
 * SOS Flow Entry Point
 * Redirects to the SOS flow route group
 * This file exists to handle navigation from /sos to /(sos)/
 */

import { useEffect } from 'react'
import { useRouter, Href } from 'expo-router'
import { View, ActivityIndicator, StyleSheet } from 'react-native'
import { useTheme } from '@/contexts/theme-context'
import { COLORS } from '@/constants/theme'

export default function SOSScreen() {
  const router = useRouter()
  const { colors } = useTheme()

  useEffect(() => {
    // Redirect to the SOS flow
    router.replace('/(sos)' as Href)
  }, [router])

  // Show loading state while redirecting
  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <ActivityIndicator size="large" color={COLORS.accent.primary} />
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
})
