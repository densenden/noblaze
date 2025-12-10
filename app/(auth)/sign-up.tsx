/**
 * Sign Up Screen
 * Email + password registration using Clerk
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
import { useSignUp } from '@clerk/clerk-expo'
import { useRouter, Link } from 'expo-router'

export default function SignUpScreen() {
  const { isLoaded, signUp, setActive } = useSignUp()
  const router = useRouter()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [pendingVerification, setPendingVerification] = useState(false)
  const [verificationCode, setVerificationCode] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')

  /**
   * Handle initial sign up - creates account and sends verification email
   */
  const handleSignUp = useCallback(async () => {
    if (!isLoaded) return

    setIsLoading(true)
    setError('')

    try {
      await signUp.create({
        emailAddress: email,
        password,
      })

      // Send email verification code
      await signUp.prepareEmailAddressVerification({ strategy: 'email_code' })

      setPendingVerification(true)
    } catch (err: unknown) {
      const clerkError = err as { errors?: Array<{ message: string }> }
      const errorMessage = clerkError?.errors?.[0]?.message || 'Sign up failed. Please try again.'
      setError(errorMessage)
      console.error('Sign up error:', err)
    } finally {
      setIsLoading(false)
    }
  }, [isLoaded, signUp, email, password])

  /**
   * Handle email verification with code
   */
  const handleVerification = useCallback(async () => {
    if (!isLoaded) return

    setIsLoading(true)
    setError('')

    try {
      const completeSignUp = await signUp.attemptEmailAddressVerification({
        code: verificationCode,
      })

      if (completeSignUp.status === 'complete') {
        await setActive({ session: completeSignUp.createdSessionId })
        // Navigate to main app after successful sign up
        router.replace('/')
      } else {
        setError('Verification incomplete. Please try again.')
        console.error('Incomplete verification:', completeSignUp)
      }
    } catch (err: unknown) {
      const clerkError = err as { errors?: Array<{ message: string }> }
      const errorMessage = clerkError?.errors?.[0]?.message || 'Verification failed. Please try again.'
      setError(errorMessage)
      console.error('Verification error:', err)
    } finally {
      setIsLoading(false)
    }
  }, [isLoaded, signUp, verificationCode, setActive, router])

  // Verification code entry screen
  if (pendingVerification) {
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
                Check your email
              </Text>
              <Text className="text-base text-gray-400">
                We sent a verification code to {email}
              </Text>
            </View>

            {/* Error Message */}
            {error ? (
              <View className="bg-red-500/20 border border-red-500 rounded-xl px-4 py-3 mb-6">
                <Text className="text-red-400 text-sm">{error}</Text>
              </View>
            ) : null}

            {/* Verification Code Input */}
            <View className="mb-6">
              <Text className="text-sm font-medium text-gray-400 mb-2">
                Verification code
              </Text>
              <TextInput
                className="bg-surface-dark border border-gray-700 rounded-xl px-4 py-4 text-white text-lg tracking-widest"
                placeholder="000000"
                placeholderTextColor="#666"
                value={verificationCode}
                onChangeText={setVerificationCode}
                keyboardType="number-pad"
                autoComplete="one-time-code"
                maxLength={6}
              />
            </View>

            {/* Verify Button */}
            <Pressable
              onPress={handleVerification}
              disabled={isLoading || verificationCode.length < 6}
              className={`rounded-xl py-4 items-center mb-4 ${
                isLoading || verificationCode.length < 6
                  ? 'bg-gray-700'
                  : 'bg-accent-primary'
              }`}
            >
              {isLoading ? (
                <ActivityIndicator color="#0A0A0A" />
              ) : (
                <Text className="text-background-dark font-semibold text-lg">
                  Verify Email
                </Text>
              )}
            </Pressable>

            {/* Back Button */}
            <Pressable
              onPress={() => setPendingVerification(false)}
              className="py-4 items-center"
            >
              <Text className="text-gray-400 text-base">
                Back to sign up
              </Text>
            </Pressable>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    )
  }

  // Main sign up form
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
              Create account
            </Text>
            <Text className="text-base text-gray-400">
              Start your journey to clarity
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
          <View className="mb-6">
            <Text className="text-sm font-medium text-gray-400 mb-2">
              Password
            </Text>
            <TextInput
              className="bg-surface-dark border border-gray-700 rounded-xl px-4 py-4 text-white text-base"
              placeholder="Create a strong password"
              placeholderTextColor="#666"
              value={password}
              onChangeText={setPassword}
              secureTextEntry
              autoComplete="password-new"
            />
            <Text className="text-xs text-gray-500 mt-2">
              At least 8 characters
            </Text>
          </View>

          {/* Sign Up Button */}
          <Pressable
            onPress={handleSignUp}
            disabled={isLoading || !email || password.length < 8}
            className={`rounded-xl py-4 items-center mb-6 ${
              isLoading || !email || password.length < 8
                ? 'bg-gray-700'
                : 'bg-accent-primary'
            }`}
          >
            {isLoading ? (
              <ActivityIndicator color="#0A0A0A" />
            ) : (
              <Text className="text-background-dark font-semibold text-lg">
                Create Account
              </Text>
            )}
          </Pressable>

          {/* Divider */}
          <View className="flex-row items-center mb-6">
            <View className="flex-1 h-px bg-gray-700" />
            <Text className="px-4 text-gray-500 text-sm">or</Text>
            <View className="flex-1 h-px bg-gray-700" />
          </View>

          {/* Sign In Link */}
          <View className="flex-row justify-center">
            <Text className="text-gray-400 text-base">
              Already have an account?{' '}
            </Text>
            <Link href="/(auth)/sign-in" asChild>
              <Pressable>
                <Text className="text-accent-primary font-semibold text-base">
                  Sign in
                </Text>
              </Pressable>
            </Link>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  )
}
