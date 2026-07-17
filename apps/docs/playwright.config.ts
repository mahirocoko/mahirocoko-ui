import { fileURLToPath } from 'node:url'
import { defineConfig } from '@playwright/test'

const artifacts = fileURLToPath(
  new URL('../../.agent-state/artifacts/selected-base-ui', import.meta.url),
)

const desktop = { viewport: { width: 1440, height: 900 } }
const mobile = { viewport: { width: 390, height: 844 }, hasTouch: true }

export default defineConfig({
  testDir: './tests',
  outputDir: `${artifacts}/test-results`,
  fullyParallel: false,
  workers: 1,
  forbidOnly: true,
  retries: 0,
  reporter: [['list'], ['html', { outputFolder: `${artifacts}/report`, open: 'never' }]],
  use: {
    baseURL: 'http://127.0.0.1:4717',
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
  },
  webServer: {
    command:
      'pnpm --filter @mahirocoko/theme build && pnpm --filter @mahirocoko/ui build && pnpm build && PORT=4717 pnpm start',
    url: 'http://127.0.0.1:4717',
    reuseExistingServer: false,
    timeout: 120_000,
  },
  projects: [
    { name: 'chromium-desktop', use: { browserName: 'chromium', ...desktop } },
    { name: 'firefox-desktop', use: { browserName: 'firefox', ...desktop } },
    { name: 'webkit-desktop', use: { browserName: 'webkit', ...desktop } },
    { name: 'chromium-mobile', use: { browserName: 'chromium', ...mobile } },
    { name: 'firefox-mobile', use: { browserName: 'firefox', ...mobile } },
    { name: 'webkit-mobile', use: { browserName: 'webkit', ...mobile } },
  ],
})
