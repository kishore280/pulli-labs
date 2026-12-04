// Every window size from a small phone to a 2560 px screen: nothing off the screen, no text over other text or over
// the phone, no small text or taps, and the studio's name clear of the buttons.
import { test, expect } from '@playwright/test';
import { layoutIssues } from './layout.js';

const SIZES = [[320, 640], [360, 740], [390, 844], [414, 896], [448, 950], [768, 1024], [1024, 768], [1280, 800], [1366, 768],
  [1440, 900], [1536, 864], [1920, 900], [1920, 1080], [2560, 1440]];

for (const [width, height] of SIZES) {
  test(`home page at ${width} x ${height}`, async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', (e) => errors.push(e.message));
    await page.setViewportSize({ width, height });
    await page.goto('/');
    await page.waitForTimeout(900);
    expect(await layoutIssues(page, height)).toEqual([]);
    expect(errors).toEqual([]);
  });
}
