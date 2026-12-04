# Pulli Labs

The website of Pulli Labs, the studio that makes Kadai (the billing app for shops).

Plain files, no build step:

- `index.html`: the page.
- `styles.css`: the styles (light mode only). The phone frame is the Google Pixel 6 Pro rules of devices.css 0.2.0 (MIT), inlined.
- `app.js`: the app screens drawn in code, the scroll story and every tap on the phone.

Libraries come from public CDNs with pinned versions: GSAP 3.12.5 and ScrollTrigger (cdnjs), Lenis 1.1.13 (unpkg). Fonts: Google Fonts (Anek Tamil, Fraunces, Manrope). Icons: Feather (MIT).

## See it on your computer

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Deploy

Cloudflare Pages: connect this repository, framework preset "None", build command empty, output directory `/`. Each push to `main` deploys the site.

## Check every screen size

```bash
node tools/responsive-check.cjs "$PWD/index.html" /tmp/shots
```

It opens the page in Chromium (Playwright) at 10 widths from 320 to 2560 px, scrolls through every step, and lists: a page wider than the screen, text off the screen, text under 12 px, text that overlaps, text over the phone, and taps smaller than 24 px (WCAG 2.2, 2.5.8). It saves a screenshot at each stop: look at them too, a check cannot see everything. The fixed top bar over the page shows as "overlap": that is expected.

## Company and policy pages

`about.html`, `contact.html`, `terms.html`, `privacy.html` and `refunds.html`, and the footer of every page, are written by one script. Change the facts or the words in `tools/pages.py`, then run:

```bash
python3 tools/pages.py
```

## Search engines, share cards and AI agents

`tools/pages.py` also writes the shared `<head>` of every page (title, description, canonical address, share card, icons; on the home page the schema.org data with the address and the area served), `robots.txt`, `sitemap.xml` and `llms.txt`. `node tools/images.cjs` makes `favicon-32.png`, `apple-touch-icon.png` and the share card `og.png` (the first screen at 1200 × 630) from the site itself. When the site moves to its own domain, change `site` in `tools/pages.py` and run both.
