---
name: astro
description: Rules for changing this Astro site (pages, layouts, styles, scripts, tests). Use before any change in src/, astro.config.mjs or tests/.
---

# Astro site

1. **Read the official docs first.** Ask the Astro Docs MCP server (`astro-docs` in `.mcp.json`, https://mcp.docs.astro.build/mcp, from the guide https://docs.astro.build/en/guides/build-with-ai/). Do not answer from memory: Astro changes fast.
2. **Where things go.**
   - Facts (name, phone, address, URL): `src/site.ts` only. Never type the phone in a page.
   - Page frame (head, nav, footer, JSON-LD): `src/layouts/Base.astro`. Text pages: MDX in `src/pages/` with `layout: ../layouts/Doc.astro`.
   - Drawn phone screens: `src/scripts/screens.js`; scroll story: `src/scripts/story.js` (GSAP and Lenis from npm, never a CDN).
   - Files served as they are: `public/`. Icons and share card: `npm run images`.
3. **CSS minifier trap.** Astro's minifier drops the separate `translate:` property when the same rule has `transform:`. Put a translate inside `transform:` (`transform:translate(-50%,-50%) rotateY(...)`).
4. **Check.** `npm run check` (types) and `npm test` (build, then Playwright at 13 sizes from 320 to 2560 wide, every page, taps). All must pass before a commit.
5. **Links.** Internal links stay in the same tab; external links (WhatsApp) open a new tab with `rel="noopener"`.
