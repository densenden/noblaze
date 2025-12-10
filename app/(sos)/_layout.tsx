/**
 * SOS Flow Layout
 * Handles SOS route group navigation
 * Wraps screens with SosProvider for shared state
 */

import { Stack, useRouter } from 'expo-router'
import { View, Pressable, StyleSheet } from 'react-native'
import { useTheme } from '@/contexts/theme-context'
import { SosProvider } from '@/contexts/sos-context'
import { Typography } from '@/components/ui/typography'
import { SPACING } from '@/constants/theme'

/**
 * Close button component for SOS flow header
 */
function CloseButton() {
  const router = useRouter()
  const { colors } = useTheme()

  const handleClose = () => {
    router.replace('/')
  }

  return (
    <Pressable
      onPress={handleClose}
      style={styles.closeButton}
      accessibilityRole="button"
      accessibilityLabel="Close SOS flow and return home"
    >
      <Typography variant="h3" color="secondary">
        X
      </Typography>
    </Pressable>
  )
}

export default function SosLayout() {
  const { colors } = useTheme()

  return (
    <SosProvider>
      <View style={[styles.container, { backgroundColor: colors.background }]}>
        <Stack
          screenOptions={{
            headerShown: false,
            contentStyle: { backgroundColor: colors.background },
            animation: 'slide_from_right',
            gestureEnabled: true,
          }}
        >
          <Stack.Screen name="index" options={{ title: 'Mood' }} />
          <Stack.Screen name="time" options={{ title: 'Time' }} />
          <Stack.Screen name="recommendations" options={{ title: 'Options' }} />
        </Stack>
      </View>
    </SosProvider>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  closeButton: {
    padding: SPACING.sm,
  },
})
