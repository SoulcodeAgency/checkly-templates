import { HeartbeatMonitor } from 'checkly/constructs'

// Heartbeat monitor for tracking recurring jobs or scheduled tasks.
// After deploying, Checkly provides a ping URL — your job should
// send a request to it on each successful run.
// Deactivated by default.
// See https://www.checklyhq.com/docs/heartbeat-monitors/

new HeartbeatMonitor('heartbeat-monitor', {
  name: 'Scheduled Job Heartbeat',
  activated: false,
  period: 1,
  periodUnit: 'hours',
  grace: 30,
  graceUnit: 'minutes',
})
