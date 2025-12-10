/**
 * Onboarding Index
 * Redirects to the welcome screen
 */

import { Redirect, Href } from 'expo-router'

export default function OnboardingIndex() {
  return <Redirect href={'/(onboarding)/welcome' as Href} />
}
