import { defineConfig, devices } from '@playwright/test';

// Port musi być ten sam, na którym startuje aplikacja (`npm run start` → 3040).
// Rozjazd tej wartości oznacza testy, które nigdy się nie uruchamiają.
const BASE_URL = 'http://localhost:3040';

export default defineConfig({
  testDir: './tests/e2e',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: 'html',
  use: {
    baseURL: BASE_URL,
    trace: 'on-first-retry',
  },
  // Używamy Chrome zainstalowanego w systemie zamiast przeglądarki dostarczanej
  // przez Playwrighta. Powód praktyczny: jej pobranie bywa zablokowane, a do
  // tych testów wystarczy dowolny silnik Chromium.
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'], channel: 'chrome' },
    },
    {
      name: 'mobile',
      use: { ...devices['Pixel 7'], channel: 'chrome' },
    },
  ],
  webServer: {
    command: 'npm run start',
    url: BASE_URL,
    reuseExistingServer: !process.env.CI,
  },
});



