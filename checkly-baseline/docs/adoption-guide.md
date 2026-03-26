# Adoption Guide

Step-by-step instructions for adopting the Checkly baseline into your project.

## Prerequisites

- Node.js 20+
- A [Checkly account](https://app.checklyhq.com/) with API key and account ID
- Access to your project's CI/CD system (Azure DevOps or GitHub Actions)

## Step 1: Copy the baseline

Copy the `checkly-baseline/` folder into your project repository. You can rename it to whatever makes sense (e.g. `checkly/`, `monitoring/`, `e2e-monitoring/`).

```bash
# Example: copy into your project as "checkly/"
cp -r checkly-baseline/ /path/to/your-project/checkly/
```

## Step 2: Update project identity

Edit `checkly.config.ts` and set the project-specific values (marked with `TODO` comments):

```typescript
projectName: 'Your Project Monitoring',  // Human-readable name
logicalId: 'your-project-monitoring',     // Must be unique across your Checkly account
// repoUrl: 'https://dev.azure.com/your-org/your-project',
```

## Step 3: Configure environment

```bash
cp .env.example .env
```

Fill in your values:
- `CHECKLY_API_KEY` — from Checkly account settings
- `CHECKLY_ACCOUNT_ID` — from Checkly account settings
- `ENVIRONMENT_URL` — the URL of the site you want to monitor
- `ALERT_EMAIL_ADDRESS` — where to send alert notifications

## Step 4: Customize checks

Checks are organized into two directories based on their purpose:

- **`__checks__/monitoring/`** — Always-on checks deployed to Checkly, run on schedule 24/7 (tagged `monitoring`)
- **`__checks__/deployment/`** — On-demand checks run via CLI after a release (tagged `deployment`)

### Monitoring checks
Edit `__checks__/monitoring/url-monitors.check.ts` — the primary monitor uses `{{ENVIRONMENT_URL}}` which works out of the box. Uncomment the sitemap section to add more paths.

If you have scheduled jobs, set `activated: true` in `heartbeat.check.ts`. After deploying, Checkly provides a ping URL.

### Deployment checks
Edit `__checks__/deployment/api-health.check.ts` — update the endpoint path (`/api/health`) to match your API.

Edit `__checks__/deployment/browser-homepage.spec.ts` — update selectors for your site's DOM structure. Then set `activated: true` in `browser-homepage.check.ts`.

### Remove what you don't need
Delete any check files that aren't relevant to your project. Place new checks in the directory matching their purpose.

## Step 5: Update locations (if needed)

The default locations are EU-only: `eu-central-1`, `eu-west-1`.

If you need different regions, update both:
- `checkly.config.ts` — the `locations` array in `checks`
- `__checks__/utils/check-groups.check.ts` — the `locations` in both groups

## Step 6: Update pipeline paths

If you named your folder something other than `checkly/`, update the default `checklyWorkingDirectory` in:
- `ci-cd/azure-pipelines/checkly-standalone.yml` (line 44)
- `ci-cd/azure-pipelines/templates/checkly-job.yml` (line 23)
- `.github/workflows/checkly.yml` (lines 17, 42, 43) — if using GitHub Actions

## Step 7: Set up CI/CD secrets

### Azure DevOps
Create a variable group named `checkly-secrets` with:
- `CHECKLY_API_KEY`
- `CHECKLY_ACCOUNT_ID`

### GitHub Actions
Add repository secrets:
- `CHECKLY_API_KEY`
- `CHECKLY_ACCOUNT_ID`

## Step 8: Verify

```bash
cd checkly/  # or whatever you named it
npm install
npx checkly test -e ENVIRONMENT_URL=https://your-site.com --verbose
npx checkly deploy --preview
```

## Updating from the baseline

When the baseline template receives updates (new check patterns, config improvements, dependency bumps):

1. Check the CHANGELOG / git tags on the baseline repo for what changed
2. Compare versions: `git diff v1.0.0..v1.1.0` on the baseline repo
3. Apply relevant changes to your project's copy manually

The files most likely to receive updates are pipeline templates, `checkly.config.ts`, and `package.json`. Your check files (`__checks__/`) will have diverged and typically don't need upstream updates.

## Checklist

- [ ] Copied baseline into project
- [ ] Updated `projectName` and `logicalId` in `checkly.config.ts`
- [ ] Created `.env` with credentials and target URL
- [ ] Customized or removed example checks
- [ ] Verified locations match your infrastructure
- [ ] Updated pipeline paths (if folder isn't named `checkly/`)
- [ ] Set up CI/CD secrets (variable group or repository secrets)
- [ ] Ran `npx checkly test` successfully
- [ ] Ran `npx checkly deploy --preview` to verify
