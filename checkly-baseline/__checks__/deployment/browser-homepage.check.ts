import * as path from 'path'
import { BrowserCheck } from 'checkly/constructs'
import { deploymentGroup } from '../utils/check-groups.check'

// Browser check for the homepage.
// Deactivated by default — update the spec file with real selectors before activating.
// See https://www.checklyhq.com/docs/browser-checks/

const env = (process.env.CHECKLY_ENVIRONMENT || 'production').toLowerCase()

new BrowserCheck(`browser-homepage-check-${env}`, {
  name: `Homepage Browser Check [${env}]`,
  activated: false,
  group: deploymentGroup,
  code: {
    entrypoint: path.join(__dirname, 'browser-homepage.spec.ts'),
  },
  runParallel: true,
})
