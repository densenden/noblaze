/**
 * Onboarding Layout
 * Handles onboarding route group navigation
 * Wraps screens with OnboardingProvider for shared state
 */

import { Stack } from 'expo-router'
import { View } from 'react-native'
import { useTheme } from '@/contexts/theme-context'
import { OnboardingProvider } from '@/contexts/onboarding-context'

export default function OnboardingLayout() {
  const { colors } = useTheme()

  return (
    <OnboardingProvider>
      <View style={{ flex: 1, backgroundColor: colors.background }}>
        <Stack
          screenOptions={{
            headerShown: false,
            contentStyle: { backgroundColor: colors.background },
            animation: 'slide_from_right',
          }}
        >
          <Stack.Screen name="welcome" />
          <Stack.Screen name="situation" />
          <Stack.Screen name="times" />
          <Stack.Screen name="goals" />
        </Stack>
      </View>
    </OnboardingProvider>
  )
}
