// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { SITE } from './src/site.ts';

export default defineConfig({
  site: SITE.url,
  // about.html, terms.html …: Cloudflare serves them at /about, /terms.
  build: { format: 'file' },
  integrations: [mdx(), sitemap()],
});
