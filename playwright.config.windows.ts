import { defineConfig, devices } from '@playwright/test'

/**
 * Windows環境向けのPlaywright設定
 * 使用方法: npx playwright test --config=playwright.config.windows.ts
 * @see https://playwright.dev/docs/test-configuration
 */
export default defineConfig({
  testDir: './tests/e2e',
  /* Run tests in files in parallel */
  fullyParallel: false, // Windowsでは並列実行を無効化
  /* Fail the build on CI if you accidentally left test.only in the source code. */
  forbidOnly: !!process.env.CI,
  /* Retry on CI only */
  retries: 2, // Windows環境では再試行を増やす
  /* Opt out of parallel tests on CI. */
  workers: 1, // Windows環境では1つのワーカーに制限
  /* Reporter to use. See https://playwright.dev/docs/test-reporters */
  reporter: [['html'], ['line']],
  /* Global timeout for each test */
  timeout: 90 * 1000, // 90秒（Windows環境では長めに設定）
  /* Expect timeout for assertions */
  expect: {
    timeout: 15 * 1000, // 15秒
  },
  /* Shared settings for all the projects below. See https://playwright.dev/docs/api/class-testoptions. */
  use: {
    /* Base URL to use in actions like `await page.goto('/')`. */
    baseURL: 'http://localhost:3000',

    /* Collect trace when retrying the failed test. See https://playwright.dev/docs/trace-viewer */
    trace: 'on-first-retry',

    /* Take screenshot on failure */
    screenshot: 'only-on-failure',

    /* Record video on failure */
    video: 'retain-on-failure',

    /* Navigation timeout */
    navigationTimeout: 45 * 1000, // 45秒

    /* Action timeout */
    actionTimeout: 15 * 1000, // 15秒
    
    /* Ignore HTTPS errors */
    ignoreHTTPSErrors: true,
    
    /* Slow operation timeout */
    launchOptions: {
      slowMo: 100, // Windows環境では操作を少し遅くする
    },
  },

  /* Configure projects for major browsers */
  projects: [
    {
      name: 'chromium',
      use: { 
        ...devices['Desktop Chrome'],
        launchOptions: {
          args: [
            '--disable-web-security',
            '--disable-features=VizDisplayCompositor',
            '--no-sandbox',
            '--disable-setuid-sandbox',
          ],
        },
      },
    },

    // Windows環境ではChromeのみでテスト（安定性重視）
    // {
    //   name: 'firefox',
    //   use: { ...devices['Desktop Firefox'] },
    // },

    // {
    //   name: 'webkit',
    //   use: { ...devices['Desktop Safari'] },
    // },
  ],

  /* Run your local dev server before starting the tests */
  webServer: process.env.CI
    ? undefined
    : {
        command: 'npm run dev',
        url: 'http://localhost:3000',
        reuseExistingServer: true,
        timeout: 180 * 1000, // 3分（Windows環境では長めに設定）
        stdout: 'ignore',
        stderr: 'pipe',
      },
})
