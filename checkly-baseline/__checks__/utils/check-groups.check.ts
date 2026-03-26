import { CheckGroupV2, Frequency, AlertEscalationBuilder } from 'checkly/constructs'
import { emailChannel } from './alert-channels'

// Check groups for organizing monitors.
//
// - monitoringGroup: Always-on checks deployed to Checkly cloud, run on schedule 24/7.
//   Filter with: npx checkly test --tags monitoring
//   Deploy with: npx checkly deploy --force
//
// - deploymentGroup: On-demand checks run via CLI after a release/deployment.
//   Filter with: npx checkly test --tags deployment
//   These are deployed with activated: false — they won't run on schedule.
//
// See https://www.checklyhq.com/docs/groups/

const env = (process.env.CHECKLY_ENVIRONMENT || 'production').toLowerCase()

export const monitoringGroup = new CheckGroupV2(`check-group-monitoring-${env}`, {
  name: `Monitoring (always-on) [${env}]`,
  activated: true,
  muted: false,
  frequency: Frequency.EVERY_5M,
  locations: ['eu-central-1', 'eu-west-1'],
  tags: ['monitoring'],
  alertEscalationPolicy: AlertEscalationBuilder.runBasedEscalation(
    2, // Alert after 2 consecutive failures
    { amount: 2, interval: 5 }, // Send 2 reminders, 5 minutes apart
    { enabled: false, percentage: 10 },
  ),
  alertChannels: [emailChannel],
  concurrency: 10,
})

export const deploymentGroup = new CheckGroupV2(`check-group-deployment-${env}`, {
  name: `Deployment validation (on-demand) [${env}]`,
  activated: false,
  muted: false,
  frequency: Frequency.EVERY_15M,
  locations: ['eu-central-1', 'eu-west-1'],
  tags: ['deployment'],
  alertChannels: [emailChannel],
  concurrency: 10,
})
