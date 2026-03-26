import * as path from 'path'
import dotenv from 'dotenv'
import { defineConfig } from 'checkly'
import { AlertEscalationBuilder, RetryStrategyBuilder } from 'checkly/constructs'

const env = (process.env.CHECKLY_ENVIRONMENT || 'production').toLowerCase()

// Load .env first, then .env.{environment} overrides (e.g. .env.staging)
dotenv.config({ path: path.resolve(__dirname, '.env') })
dotenv.config({ path: path.resolve(__dirname, `.env.${env}`), override: true })

/**
 * Checkly Baseline Configuration
 *
 * Customize `projectName` and `logicalId` for your project.
 * The logicalId must be unique across your Checkly account.
 *
 * Set CHECKLY_ENVIRONMENT to deploy separate projects per environment
 * (e.g. production, staging). Each environment gets its own logicalId.
 * Environment-specific values go in .env.{environment} (e.g. .env.staging).
 *
 * See https://www.checklyhq.com/docs/cli/project-structure/
 */

const config = defineConfig({
  /* TODO: Change to your project name */
  projectName: `Website Monitoring Baseline (${env})`,
  /* TODO: Change to a unique logical ID for your project */
  logicalId: `website-monitoring-baseline-${env}`,
  /* An optional URL to your Git repo */
  /* repoUrl: 'https://dev.azure.com/your-org/your-project', */
  checks: {
    activated: true,
    muted: false,
    frequency: 10,
    /* EU-only locations — add or change regions as needed */
    locations: ['eu-central-1', 'eu-west-1'],
    tags: ['baseline'],
    runtimeId: '2025.04',
    checkMatch: '**/__checks__/**/*.check.ts',
    ignoreDirectoriesMatch: ['node_modules/**', 'dist/**'],
    /* Failed check runs will not be retried by default */
    retryStrategy: RetryStrategyBuilder.noRetries(),
    /* Alert after 1 consecutive failure */
    alertEscalationPolicy: AlertEscalationBuilder.runBasedEscalation(1),
    playwrightConfig: {
      timeout: 30000,
      use: {
        baseURL: process.env.ENVIRONMENT_URL || 'https://www.example.com',
        viewport: { width: 1280, height: 720 },
      },
    },
    browserChecks: {
      testMatch: '**/__checks__/**/*.spec.ts',
      /* Browser checks get 2 retries before alerting */
      retryStrategy: RetryStrategyBuilder.fixedStrategy({
        baseBackoffSeconds: 60,
        maxRetries: 2,
        sameRegion: true,
      }),
    },
    // Playwright Check Suites are not used in this baseline.
    // Uncomment and configure if needed:
    // playwrightConfigPath: './playwright.config.ts',
    // playwrightChecks: [
    //   {
    //     logicalId: 'playwright-check-suite',
    //     name: 'Playwright Check Suite',
    //   }
    // ],
  },
  cli: {
    runLocation: 'eu-central-1',
    reporters: ['list'],
    retries: 0,
  },
})

export default config
