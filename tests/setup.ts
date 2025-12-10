/**
 * Test setup file for Vitest
 * Configures environment variables and global test utilities
 */

import 'dotenv/config'

// Ensure test environment
process.env.NODE_ENV = 'test'

// Set default test database URL if not provided
if (!process.env.DATABASE_URL) {
  console.warn('DATABASE_URL not set. Tests requiring database will be skipped.')
}
