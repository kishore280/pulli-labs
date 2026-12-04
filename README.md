# Pulli Labs

The website of Pulli Labs, the studio that makes Kadai (the billing app for shops). Built with [Astro](https://astro.build) (static output).

## Structure

```
src/site.ts            the facts: name, address, phone, URL, page list, JSON-LD
src/layouts/Base.astro head, nav, footer of every page
src/layouts/Doc.astro  frame of the text pages
src/pages/             index.astro, about/contact/terms/privacy/refunds (.mdx), 404, robots.txt, llms.txt
src/scripts/           ui.js (drawn parts), screens.js (the app screens), story.js (scroll story: GSAP, Lenis)
src/styles/site.css    the styles (light mode only; phone frame from devices.css 0.2.0, MIT)
public/                icons and the share card (made by `npm run images`)
tests/                 Playwright: layout at 13 sizes, every page, taps
```

## Commands

```bash
npm ci
```

```bash
npm run dev       # http://localhost:4321
```

```bash
npm run check     # types
```

```bash
npm test          # build, then every test
```

## Deploy

Cloudflare Workers with static assets. Each push to `main` runs the deploy command `npx wrangler deploy`; Wrangler runs `npm run build` first (`build.command` in `wrangler.jsonc`) and uploads `dist`. The dashboard's build command stays empty. By hand: `npx wrangler deploy`.

## For coding agents

The official Astro Docs MCP server is in `.mcp.json`. Read `.claude/skills/astro/SKILL.md` before a change.
