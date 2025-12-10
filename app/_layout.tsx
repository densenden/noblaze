import '../global.css'
import '@/lib/i18n' // Initialize i18n

import { useFonts } from 'expo-font'
import { Stack } from 'expo-router'
import * as SplashScreen from 'expo-splash-screen'
import { StatusBar } from 'expo-status-bar'
import { useEffect } from 'react'
import { View } from 'react-native'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { ClerkProvider, ClerkLoaded } from '@clerk/clerk-expo'
import { AuthProvider, useAuth } from '../lib/auth'
import { tokenCache } from '../lib/auth/token-cache'
import { ThemeProvider, useTheme } from '../contexts/theme-context'
import { LanguageProvider } from '../contexts/language-context'
import { StripeProvider } from '../contexts/stripe-context'

// Font imports
import InterRegular from '../assets/fonts/Inter-Regular.ttf'
import InterMedium from '../assets/fonts/Inter-Medium.ttf'
import InterSemiBold from '../assets/fonts/Inter-SemiBold.ttf'
import InterBold from '../assets/fonts/Inter-Bold.ttf'

// Prevent the splash screen from auto-hiding before asset loading is complete
SplashScreen.preventAutoHideAsync()

// Get Clerk publishable key from environment
const clerkPublishableKey = process.env.EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY

if (!clerkPublishableKey) {
  console.warn(
    'Missing EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY. Auth features will not work.'
  )
}

// Create a client for TanStack Query
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5, // 5 minutes
      gcTime: 1000 * 60 * 30, // 30 minutes (formerly cacheTime)
      retry: 2,
      refetchOnWindowFocus: false,
    },
  },
})

/**
 * Inner layout component that uses theme and language context
 */
function ThemedLayout() {
  const { isDark, colors } = useTheme()
  const { user } = useAuth()

  return (
    <LanguageProvider userId={user?.id}>
      <StripeProvider>
        <View
          style={{ flex: 1, backgroundColor: colors.background }}
          className={isDark ? 'dark' : ''}
        >
          <Stack
            screenOptions={{
              headerShown: false,
              contentStyle: { backgroundColor: colors.background },
              animation: 'slide_from_right',
            }}
          />
          <StatusBar style={isDark ? 'light' : 'dark'} />
        </View>
      </StripeProvider>
    </LanguageProvider>
  )
}

export default function RootLayout() {
  const [fontsLoaded, fontError] = useFonts({
    Inter: InterRegular,
    'Inter-Medium': InterMedium,
    'Inter-SemiBold': InterSemiBold,
    'Inter-Bold': InterBold,
  })

  useEffect(() => {
    if (fontsLoaded || fontError) {
      SplashScreen.hideAsync()
    }
  }, [fontsLoaded, fontError])

  // Show loading state while fonts are loading
  if (!fontsLoaded && !fontError) {
    return (
      <View className="flex-1 bg-background-dark items-center justify-center">
        <StatusBar style="light" />
      </View>
    )
  }

  return (
    <ClerkProvider
      publishableKey={clerkPublishableKey || ''}
      tokenCache={tokenCache}
    >
      <ClerkLoaded>
        <QueryClientProvider client={queryClient}>
          <AuthProvider>
            <ThemeProvider>
              <ThemedLayout />
            </ThemeProvider>
          </AuthProvider>
        </QueryClientProvider>
      </ClerkLoaded>
    </ClerkProvider>
  )
}
