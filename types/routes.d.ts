/**
 * Route type declarations for expo-router
 * Extends the default route types to include all app routes
 */

import 'expo-router'

declare module 'expo-router' {
  export interface StaticRoutes {
    '/': undefined
    '/(auth)/sign-in': undefined
    '/(auth)/sign-up': undefined
    '/(auth)/reset-password': undefined
    '/_sitemap': undefined
  }
}
