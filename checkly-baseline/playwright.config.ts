import { defineConfig, devices } from '@playwright/test'
import dotenv from 'dotenv'
import path from 'path'

dotenv.config({ path: path.resolve(__dirname, '.env') })

/**
 * Playwright configuration for local test development.
 * See https://playwright.dev/docs/test-configuration
 */
export default defineConfig({
  timeout: 30000,
  testDir: './__checks__',
  use: {
    baseURL: process.env.ENVIRONMENT_URL || 'https://www.example.com',
    viewport: { width: 1280, height: 720 },
    trace: 'on-first-retry',
  },
  projects: [
    {
      name: 'Chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ],
})
