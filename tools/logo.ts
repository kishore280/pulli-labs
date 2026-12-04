// The logo's PNG files, drawn by the browser from the SVG files of brand/ (made by tools/logo.py): npm run logo.
// Transparent background; the sizes cover a profile picture, a document, print and a billboard.
import { chromium } from 'playwright';
import { readFileSync } from 'node:fs';

const brand = new URL('../brand/', import.meta.url).pathname;
// [svg file, png file, width in px]: a square file gets the same height.
const files: [string, string, number][] = [
  ['pulli-labs-mark.svg', 'pulli-labs-mark-512.png', 512],
  ['pulli-labs-mark.svg', 'pulli-labs-mark-1024.png', 1024],
  ['pulli-labs-mark.svg', 'pulli-labs-mark-2048.png', 2048],
  ['pulli-labs-mark-on-dark.svg', 'pulli-labs-mark-on-dark-1024.png', 1024],
  ['pulli-labs-avatar.svg', 'pulli-labs-avatar-1024.png', 1024],
  ['pulli-labs-logo.svg', 'pulli-labs-logo-1200.png', 1200],
  ['pulli-labs-logo.svg', 'pulli-labs-logo-4096.png', 4096],
  ['pulli-labs-logo-on-dark.svg', 'pulli-labs-logo-on-dark-1200.png', 1200],
  ['pulli-labs-logo-on-dark.svg', 'pulli-labs-logo-on-dark-4096.png', 4096],
];
const browser = await chromium.launch();
for (const [svg, png, width] of files) {
  const text = readFileSync(brand + svg, 'utf8');
  const box = /viewBox="0 0 ([\d.]+) ([\d.]+)"/.exec(text);
  if (!box?.[1] || !box[2]) throw new Error(`${svg} has no viewBox`);
  const height = Math.round((width * Number(box[2])) / Number(box[1]));
  const page = await browser.newPage({ viewport: { width, height } });
  await page.setContent(`<style>html,body{margin:0;background:transparent}svg{display:block;width:${width}px;height:${height}px}</style>${text}`);
  await page.screenshot({ path: brand + png, omitBackground: true });
  await page.close();
  console.log(`brand/${png} ${width} x ${height}`);
}
await browser.close();
