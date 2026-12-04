// Makes the icons and the share card from the site itself: npm run images (it builds the site first).
import { chromium } from 'playwright';
import { preview } from 'astro';
import { readFileSync } from 'node:fs';

const pub = new URL('../public/', import.meta.url).pathname;
const browser = await chromium.launch();
const mark = (corner: number) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="${corner}" fill="#141412"/><circle cx="32" cy="32" r="13" fill="#e09b00"/></svg>`;
// The touch icon has no rounded corners of its own: the phone rounds it.
const icons: [name: string, size: number, svg: string][] = [['favicon-32.png', 32, readFileSync(pub + 'favicon.svg', 'utf8')], ['apple-touch-icon.png', 180, mark(0)]];
for (const [name, size, svg] of icons) {
  const page = await browser.newPage({ viewport: { width: size, height: size } });
  await page.setContent(`<style>html,body{margin:0;background:transparent}svg{display:block;width:${size}px;height:${size}px}</style>${svg}`);
  await page.screenshot({ path: pub + name, omitBackground: true });
  await page.close();
}
// The share card: the first screen at 1200 x 630, without the buttons (a picture cannot be tapped).
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
const server = await preview({ root: new URL('..', import.meta.url).pathname, server: { port: 4322 }, logLevel: 'error' });
await page.goto('http://localhost:4322/');
await page.waitForTimeout(1500);
await page.addStyleTag({ content: 'nav .l,nav .btn,.ticker,.skip,.acts{display:none!important}' });
await page.waitForTimeout(300);
await page.screenshot({ path: pub + 'og.png' });
await browser.close();
await server.stop();
