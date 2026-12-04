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
