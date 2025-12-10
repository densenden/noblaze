/**
 * Reset Password Screen
 * Triggers Clerk password reset flow via email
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
import { useRouter } from 'expo-router'

export default function ResetPasswordScreen() {
  const { isLoaded, signIn } = useSignIn()
  const router = useRouter()

  const [email, setEmail] = useState('')
  const [code, setCode] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')
  const [successMessage, setSuccessMessage] = useState('')
  const [pendingReset, setPendingReset] = useState(false)

  /**
   * Request password reset code
   */
  const handleRequestReset = useCallback(async () => {
    if (!isLoaded) return

    setIsLoading(true)
    setError('')
    setSuccessMessage('')

    try {
      await signIn?.create({
        strategy: 'reset_password_email_code',
        identifier: email,
      })

      setPendingReset(true)
      setSuccessMessage('Check your email for the reset code')
    } catch (err: unknown) {
      const clerkError = err as { errors?: Array<{ message: string }> }
      const errorMessage =
        clerkError?.errors?.[0]?.message || 'Failed to send reset email. Please try again.'
      setError(errorMessage)
      console.error('Reset request error:', err)
    } finally {
      setIsLoading(false)
    }
  }, [isLoaded, signIn, email])

  /**
   * Complete password reset with code and new password
   */
  const handleResetPassword = useCallback(async () => {
    if (!isLoaded) return

    setIsLoading(true)
    setError('')

    try {
      const result = await signIn?.attemptFirstFactor({
        strategy: 'reset_password_email_code',
        code,
        password: newPassword,
      })

      if (result?.status === 'complete') {
        setSuccessMessage('Password reset successfully!')
        // Navigate to sign in after short delay
        setTimeout(() => {
          router.replace('/(auth)/sign-in')
        }, 1500)
      } else {
        setError('Password reset incomplete. Please try again.')
      }
    } catch (err: unknown) {
      const clerkError = err as { errors?: Array<{ message: string }> }
      const errorMessage =
        clerkError?.errors?.[0]?.message || 'Failed to reset password. Please try again.'
      setError(errorMessage)
      console.error('Reset password error:', err)
    } finally {
      setIsLoading(false)
    }
  }, [isLoaded, signIn, code, newPassword, router])

  // Code entry and new password screen
  if (pendingReset) {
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
                Reset password
              </Text>
              <Text className="text-base text-gray-400">
                Enter the code sent to {email}
              </Text>
            </View>

            {/* Success Message */}
            {successMessage ? (
              <View className="bg-green-500/20 border border-green-500 rounded-xl px-4 py-3 mb-6">
                <Text className="text-green-400 text-sm">{successMessage}</Text>
              </View>
            ) : null}

            {/* Error Message */}
            {error ? (
              <View className="bg-red-500/20 border border-red-500 rounded-xl px-4 py-3 mb-6">
                <Text className="text-red-400 text-sm">{error}</Text>
              </View>
            ) : null}

            {/* Reset Code Input */}
            <View className="mb-4">
              <Text className="text-sm font-medium text-gray-400 mb-2">
                Reset code
              </Text>
              <TextInput
                className="bg-surface-dark border border-gray-700 rounded-xl px-4 py-4 text-white text-lg tracking-widest"
                placeholder="000000"
                placeholderTextColor="#666"
                value={code}
                onChangeText={setCode}
                keyboardType="number-pad"
                autoComplete="one-time-code"
                maxLength={6}
              />
            </View>

            {/* New Password Input */}
            <View className="mb-6">
              <Text className="text-sm font-medium text-gray-400 mb-2">
                New password
              </Text>
              <TextInput
                className="bg-surface-dark border border-gray-700 rounded-xl px-4 py-4 text-white text-base"
                placeholder="Create a strong password"
                placeholderTextColor="#666"
                value={newPassword}
                onChangeText={setNewPassword}
                secureTextEntry
                autoComplete="password-new"
              />
              <Text className="text-xs text-gray-500 mt-2">
                At least 8 characters
              </Text>
            </View>

            {/* Reset Button */}
            <Pressable
              onPress={handleResetPassword}
              disabled={isLoading || code.length < 6 || newPassword.length < 8}
              className={`rounded-xl py-4 items-center mb-4 ${
                isLoading || code.length < 6 || newPassword.length < 8
                  ? 'bg-gray-700'
                  : 'bg-accent-primary'
              }`}
            >
              {isLoading ? (
                <ActivityIndicator color="#0A0A0A" />
              ) : (
                <Text className="text-background-dark font-semibold text-lg">
                  Reset Password
                </Text>
              )}
            </Pressable>

            {/* Back Button */}
            <Pressable
              onPress={() => setPendingReset(false)}
              className="py-4 items-center"
            >
              <Text className="text-gray-400 text-base">
                Try a different email
              </Text>
            </Pressable>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    )
  }

  // Email entry screen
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
              Forgot password?
            </Text>
            <Text className="text-base text-gray-400">
              Enter your email to receive a reset code
            </Text>
          </View>

          {/* Error Message */}
          {error ? (
            <View className="bg-red-500/20 border border-red-500 rounded-xl px-4 py-3 mb-6">
              <Text className="text-red-400 text-sm">{error}</Text>
            </View>
          ) : null}

          {/* Email Input */}
          <View className="mb-6">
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

          {/* Send Reset Code Button */}
          <Pressable
            onPress={handleRequestReset}
            disabled={isLoading || !email}
            className={`rounded-xl py-4 items-center mb-6 ${
              isLoading || !email ? 'bg-gray-700' : 'bg-accent-primary'
            }`}
          >
            {isLoading ? (
              <ActivityIndicator color="#0A0A0A" />
            ) : (
              <Text className="text-background-dark font-semibold text-lg">
                Send Reset Code
              </Text>
            )}
          </Pressable>

          {/* Back to Sign In Link */}
          <Pressable
            onPress={() => router.back()}
            className="py-4 items-center"
          >
            <Text className="text-gray-400 text-base">
              Back to sign in
            </Text>
          </Pressable>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  )
}
