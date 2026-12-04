// llms.txt (llmstxt.org): the studio's facts and pages, in Markdown, for AI agents.
import type { APIRoute } from 'astro';
import { SITE, PAGES } from '../site';

export const GET: APIRoute = () =>
  new Response(
    `# ${SITE.name}

> ${SITE.description}

${SITE.name} is a small software studio at ${SITE.place}.
Phone and WhatsApp: ${SITE.phone}. Hours: ${SITE.hours}. Languages: Tamil and English.

## Kadai, billing software for shops

- Counter billing by scan, tap or Tamil voice ("rendu kilo sakkarai" adds 2 kg of sugar), printed or sent on WhatsApp.
- GST bills, stock, batches and expiry dates, customer dues, purchases, expenses and profit.
- Online orders: customers order from home; the shop packs, bills and delivers from the same app.
- Android, iPhone and web. Paid each month or each year. Cancel at any time; no refunds.

## Apps for other businesses

Web apps, mobile apps for Android and iPhone, AI on a business's own data, and hosting and care. The first call is free.

## Pages

- [Home](${SITE.url}/): what we make, Kadai at work
${PAGES.map((p) => `- [${p.title}](${SITE.url}${p.path})`).join('\n')}
`,
    { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } },
  );
