// Every crawler, search engines and AI agents alike, may read the whole site.
import type { APIRoute } from 'astro';
import { SITE } from '../site';

export const GET: APIRoute = () =>
  new Response(`User-agent: *\nAllow: /\n\nSitemap: ${SITE.url}/sitemap-index.xml\n`, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
