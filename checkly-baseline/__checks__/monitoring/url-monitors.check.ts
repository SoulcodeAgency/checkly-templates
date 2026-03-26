import { UrlAssertionBuilder, UrlMonitor } from 'checkly/constructs'
import { monitoringGroup } from '../utils/check-groups.check'

// Primary URL monitor for the main environment URL.
// Note: UrlMonitor uses process.env (build-time), not {{handlebar}} syntax.
// The {{handlebar}} syntax only works inside ApiCheck requests.
// See https://www.checklyhq.com/docs/url-monitors/

const env = (process.env.CHECKLY_ENVIRONMENT || 'production').toLowerCase()
const envUrl = process.env.ENVIRONMENT_URL || 'https://www.example.com'

new UrlMonitor(`primary-url-monitor-${env}`, {
  name: `Primary URL Monitor [${env}] (${envUrl})`,
  activated: true,
  group: monitoringGroup,
  degradedResponseTime: 5000,
  maxResponseTime: 10000,
  request: {
    url: envUrl,
    followRedirects: true,
    assertions: [
      UrlAssertionBuilder.statusCode().equals(200),
    ],
  },
})

// Sitemap-based URL monitors — uncomment and adapt for your site:

// const sitemapPaths = [
//   '/about',
//   '/contact',
//   '/products',
// ]
//
// sitemapPaths.forEach((urlPath) => {
//   const slug = urlPath.replace(/\//g, '-').replace(/^-+|-+$/g, '') || 'root'
//
//   new UrlMonitor(`url-monitor-${slug}-${env}`, {
//     name: `${slug.replace(/-/g, ' ')} URL Monitor`,
//     activated: true,
//     group: monitoringGroup,
//     request: {
//       url: `${process.env.ENVIRONMENT_URL || 'https://www.example.com'}${urlPath}`,
//       followRedirects: true,
//       assertions: [
//         UrlAssertionBuilder.statusCode().equals(200),
//       ],
//     },
//   })
// })
