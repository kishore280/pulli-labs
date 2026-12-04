// The site's checks run on the built site, served by `astro preview` (npm test builds it first).
import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: 'tests',
  fullyParallel: true,
  // One worker per core: each test is its own page on the same static server.
  workers: '100%',
  reporter: 'list',
  // Reduced motion: the site's own calm mode (no smooth scroll, no fades), so a check needs no sleep; the layout is the same.
  use: { baseURL: 'http://localhost:4321', trace: 'off', reducedMotion: 'reduce' },
  webServer: { command: 'npx astro preview --port 4321', url: 'http://localhost:4321', reuseExistingServer: true },
});
