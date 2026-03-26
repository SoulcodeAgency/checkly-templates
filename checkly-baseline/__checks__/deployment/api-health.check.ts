import { ApiCheck, AssertionBuilder } from 'checkly/constructs'
import { deploymentGroup } from '../utils/check-groups.check'

// API health check — validates that the API endpoint returns a 200 status.
// Uses handlebar syntax {{VAR}} for runtime environment variable resolution.
// See https://www.checklyhq.com/docs/api-checks/

new ApiCheck('api-health-check', {
  name: 'API Health Check',
  group: deploymentGroup,
  degradedResponseTime: 5000,
  maxResponseTime: 20000,
  request: {
    url: '{{ENVIRONMENT_URL}}/api/health',
    method: 'GET',
    followRedirects: true,
    skipSSL: false,
    assertions: [
      AssertionBuilder.statusCode().equals(200),
    ],
  },
  runParallel: true,
})
