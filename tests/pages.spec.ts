// The company and policy pages, and the files for search engines and agents: each loads, fits a phone and a desktop,
// and every link inside the site leads to a page that exists.
import { test, expect } from '@playwright/test';

const PAGES = ['/', '/about', '/contact', '/terms', '/privacy', '/refunds'];

for (const path of PAGES) {
  for (const width of [360, 1440]) {
    test(`${path} at ${width} px`, async ({ page, request }) => {
      const errors: string[] = [];
      page.on('pageerror', (e) => errors.push(e.message));
      await page.setViewportSize({ width, height: 900 });
      const answer = await page.goto(path);
      expect(answer?.status()).toBe(200);
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
      await expect(page.locator('link[rel=canonical]')).toHaveCount(1);
      const links = await page.evaluate(() => [...new Set([...document.querySelectorAll('a[href^="/"]')].map((a) => (a.getAttribute('href') ?? '').split('#')[0] || '/'))]);
      for (const link of links) expect((await request.get(link)).status(), link).toBe(200);
      expect(errors).toEqual([]);
    });
  }
}

test('files for search engines and agents', async ({ request }) => {
  for (const file of ['/robots.txt', '/llms.txt', '/sitemap-index.xml', '/og.png', '/favicon.svg', '/apple-touch-icon.png']) {
    expect((await request.get(file)).status(), file).toBe(200);
  }
  expect(await (await request.get('/llms.txt')).text()).toContain('+91 98945 00195');
});
