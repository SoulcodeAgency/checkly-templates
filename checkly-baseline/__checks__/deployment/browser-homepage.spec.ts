import { test, expect } from '@playwright/test'

test('homepage loads successfully', async ({ page }) => {
  const response = await page.goto('/')
  expect(response?.status()).toBeLessThan(400)

  // Verify page has a title
  const title = await page.title()
  expect(title).toBeTruthy()

  // Verify main content area is visible — update selector for your site
  const mainContent = page.locator('main, [role="main"], #content, .content')
  await expect(mainContent.first()).toBeVisible({ timeout: 10000 })

  await page.screenshot({ path: 'homepage.png' })
})
