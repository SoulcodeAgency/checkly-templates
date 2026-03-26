import { EmailAlertChannel } from 'checkly/constructs'

// Alert channel configuration.
// Add additional channels (Slack, Webhook, Phone) as needed.
// See https://www.checklyhq.com/docs/alerting-and-retries/alert-channels/

const sendDefaults = {
  sendFailure: true,
  sendRecovery: true,
  sendDegraded: false,
  sslExpiry: true,
  sslExpiryThreshold: 30,
}

const env = (process.env.CHECKLY_ENVIRONMENT || 'production').toLowerCase()

export const emailChannel = new EmailAlertChannel(`email-channel-1-${env}`, {
  address: process.env.ALERT_EMAIL_ADDRESS || 'dev@soulcode.ch',
  ...sendDefaults,
})

// Slack alert channel — uncomment and configure:
// import { SlackAlertChannel } from 'checkly/constructs'
// import { URL } from 'node:url'
//
// export const slackChannel = new SlackAlertChannel('slack-channel-1', {
//   url: new URL('https://hooks.slack.com/services/YOUR/SLACK/WEBHOOK'),
//   channel: '#monitoring',
//   ...sendDefaults,
// })

// Webhook alert channel — uncomment and configure:
// import { WebhookAlertChannel } from 'checkly/constructs'
// import { URL } from 'node:url'
//
// export const webhookChannel = new WebhookAlertChannel('webhook-channel-1', {
//   name: 'Custom Webhook',
//   method: 'POST',
//   url: new URL('https://your-webhook-endpoint.com/alerts'),
//   template: `{
//     "title": "{{ALERT_TITLE}}",
//     "type": "{{ALERT_TYPE}}",
//     "started_at": "{{STARTED_AT}}",
//     "response_time": "{{RESPONSE_TIME}}ms",
//     "link": "{{RESULT_LINK}}"
//   }`,
//   ...sendDefaults,
// })
