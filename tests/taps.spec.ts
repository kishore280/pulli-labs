// Every stage of the story answers a tap, as the real app does.
import { test, expect } from '@playwright/test';
import { settled } from './layout.js';

test('each drawn screen answers a tap', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(e.message));
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/');
  await settled(page);
  // The story is pinned for four window heights from its top; step n is at (n + .5) / 5 of that.
  const [start, length] = await page.evaluate(() => [(document.querySelector('.story')?.getBoundingClientRect().top ?? 0) + scrollY, innerHeight * 4]);
  const step = async (n: number) => { await page.evaluate((y) => scrollTo(0, y), start + ((n + 0.5) / 5) * length); await settled(page); };
  const screen = (k: string) => page.locator(`#demo .view[data-k="${k}"]`);

  await step(0);
  await page.click('#demo [data-act=mic]');
  await expect(screen('cart')).toContainText('Sugar (Kg)', { timeout: 5000 });
  await page.click('#demo [data-act=add][data-n="Tata Salt 1kg"]');
  await expect(screen('cart')).toContainText('Tata Salt 1kg');
  await step(2);
  await page.click('#demo [data-act=tab][data-t=purchase]');
  await expect(screen('stats')).toContainText('Purchase');
  await step(3);
  await page.click('#demo [data-act=days][data-v="90"]');
  await expect(screen('expiry')).toContainText('4 lots');
  await step(4);
  await page.click('#demo [data-act=accept][data-k="0"]');
  await expect(screen('online')).toContainText('Accepted');
  expect(errors).toEqual([]);
});
