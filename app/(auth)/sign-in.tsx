/**
 * Sign In Screen
 * Email + password login using Clerk
 */

import { useState, useCallback } from 'react'
import {
  View,
  Text,
  TextInput,
  Pressable,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  ActivityIndicator,
} from 'react-native'
import { useSignIn } from '@clerk/clerk-expo'
import { useRouter, Link } from 'expo-router'

export default function SignInScreen() {
  const { isLoaded, signIn, setActive } = useSignIn()
  const router = useRouter()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')

  /**
   * Handle sign in with email and password
   */
  const handleSignIn = useCallback(async () => {
    if (!isLoaded) return

    setIsLoading(true)
    setError('')

    try {
      const completeSignIn = await signIn.create({
        identifier: email,
        password,
      })

      if (completeSignIn.status === 'complete') {
        await setActive({ session: completeSignIn.createdSessionId })
        // Navigate to main app after successful sign in
        router.replace('/')
      } else {
        // Handle other statuses if needed (e.g., 2FA)
        setError('Sign in incomplete. Please try again.')
        console.warn('Incomplete sign in:', completeSignIn)
      }
    } catch (err: unknown) {
      const clerkError = err as { errors?: Array<{ message: string }> }
      const errorMessage =
        clerkError?.errors?.[0]?.message || 'Sign in failed. Please check your credentials.'
      setError(errorMessage)
      console.error('Sign in error:', err)
    } finally {
      setIsLoading(false)
    }
  }, [isLoaded, signIn, email, password, setActive, router])

  /**
   * Handle forgot password - navigates to reset password screen
   */
  const handleForgotPassword = useCallback(() => {
    router.push('/(auth)/reset-password')
  }, [router])

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      className="flex-1 bg-background-dark"
    >
      <ScrollView
        contentContainerStyle={{ flexGrow: 1 }}
        keyboardShouldPersistTaps="handled"
      >
        <View className="flex-1 px-6 pt-20">
          {/* Header */}
          <View className="mb-8">
            <Text className="text-3xl font-bold text-white mb-2">
              Welcome back
            </Text>
            <Text className="text-base text-gray-400">
              Sign in to continue your journey
            </Text>
          </View>

          {/* Error Message */}
          {error ? (
            <View className="bg-red-500/20 border border-red-500 rounded-xl px-4 py-3 mb-6">
              <Text className="text-red-400 text-sm">{error}</Text>
            </View>
          ) : null}

          {/* Email Input */}
          <View className="mb-4">
            <Text className="text-sm font-medium text-gray-400 mb-2">
              Email
            </Text>
            <TextInput
              className="bg-surface-dark border border-gray-700 rounded-xl px-4 py-4 text-white text-base"
              placeholder="you@example.com"
              placeholderTextColor="#666"
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
              autoCorrect={false}
              autoComplete="email"
            />
          </View>

          {/* Password Input */}
          <View className="mb-4">
            <Text className="text-sm font-medium text-gray-400 mb-2">
              Password
            </Text>
            <TextInput
              className="bg-surface-dark border border-gray-700 rounded-xl px-4 py-4 text-white text-base"
              placeholder="Enter your password"
              placeholderTextColor="#666"
              value={password}
              onChangeText={setPassword}
              secureTextEntry
              autoComplete="password"
            />
          </View>

          {/* Forgot Password Link */}
          <Pressable onPress={handleForgotPassword} className="mb-6">
            <Text className="text-accent-primary text-sm text-right">
              Forgot password?
            </Text>
          </Pressable>

          {/* Sign In Button */}
          <Pressable
            onPress={handleSignIn}
            disabled={isLoading || !email || !password}
            className={`rounded-xl py-4 items-center mb-6 ${
              isLoading || !email || !password
                ? 'bg-gray-700'
                : 'bg-accent-primary'
            }`}
          >
            {isLoading ? (
              <ActivityIndicator color="#0A0A0A" />
            ) : (
              <Text className="text-background-dark font-semibold text-lg">
                Sign In
              </Text>
            )}
          </Pressable>

          {/* Divider */}
          <View className="flex-row items-center mb-6">
            <View className="flex-1 h-px bg-gray-700" />
            <Text className="px-4 text-gray-500 text-sm">or</Text>
            <View className="flex-1 h-px bg-gray-700" />
          </View>

          {/* Sign Up Link */}
          <View className="flex-row justify-center">
            <Text className="text-gray-400 text-base">
              Don't have an account?{' '}
            </Text>
            <Link href="/(auth)/sign-up" asChild>
              <Pressable>
                <Text className="text-accent-primary font-semibold text-base">
                  Sign up
                </Text>
              </Pressable>
            </Link>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  )
}
