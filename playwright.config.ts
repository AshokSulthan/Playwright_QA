import { defineConfig, devices } from '@playwright/test';
const baseURL = 'http://127.0.0.1:4174';
export default defineConfig({
  testDir: './tests', testMatch: '**/*.spec.ts', fullyParallel: true,
  forbidOnly: !!process.env.CI, retries: 0, workers: process.env.CI ? 2 : 3,
  timeout: 30_000, expect: { timeout: 7_000 },
  reporter: [['list'], ['html',{open:'never'}], ['json',{outputFile:'test-results/playwright.json'}], ['junit',{outputFile:'test-results/junit.xml'}]],
  use: { baseURL, trace:'retain-on-failure', screenshot:'only-on-failure', video:'retain-on-failure' },
  projects: [
    {name:'desktop-chromium', testMatch:['**/e2e/*.spec.ts','**/accessibility/*.spec.ts'],use:{...devices['Desktop Chrome']}},
    {name:'desktop-firefox', testMatch:'**/e2e/*.spec.ts',use:{...devices['Desktop Firefox']}},
    {name:'desktop-webkit', testMatch:'**/e2e/*.spec.ts',use:{...devices['Desktop Safari']}},
    {name:'mobile-chromium', testMatch:['**/e2e/*.spec.ts','**/accessibility/*.spec.ts'],use:{...devices['Pixel 7']}},
    {name:'mobile-webkit', testMatch:'**/e2e/*.spec.ts',use:{...devices['iPhone 13']}},
    {name:'api-contracts', testMatch:['**/api/*.spec.ts','**/security/*.spec.ts']}
  ],
  webServer: { command:'node src/server.js', env:{PORT:'4174'}, url:baseURL+'/api/health', reuseExistingServer:false, timeout:30_000 }
});
