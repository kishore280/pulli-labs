# Pulli Labs logo

The mark is a dark square with a turmeric dot. The logo is the mark with the name "Pulli Labs" beside it, as in the website's top bar.
The SVG files are vectors (the letters are outlines), so they stay sharp at any size and need no font.

| File | Use it for |
|---|---|
| `pulli-labs-logo.svg`, `-1200.png`, `-4096.png` | Documents, invoices, slides, print, on a light background |
| `pulli-labs-logo-on-dark.svg`, `-1200.png`, `-4096.png` | The same, on a dark background |
| `pulli-labs-mark.svg`, `-512.png`, `-1024.png`, `-2048.png` | Where the name is already written, or there is little room (app icon, stamp) |
| `pulli-labs-mark-on-dark.svg`, `-1024.png` | The mark on a dark background |
| `pulli-labs-avatar.svg`, `-1024.png` | Profile pictures: WhatsApp Business, Google Business Profile, social media (the app crops it to a circle) |

Give a printer or a sign maker the SVG file. The PNG files have a transparent background.

## Colours

| Name | Hex | Where |
|---|---|---|
| Ink | `#141412` | The square, the name |
| Turmeric | `#e09b00` | The dot |
| Paper | `#f6f3ec` | The background of the site; the square and the name on dark |

## Rules

- Keep the mark's shape: a square with corners of 14/64 of its side and a dot of 13/64 in its centre. Do not stretch, turn or add effects.
- Keep space around the logo of at least the dot's size.
- The name is Anek Tamil (SIL Open Font License), width 75 (condensed), weight 800.

## Make the files again

The website's favicon (`public/favicon.svg`) is the same drawing as `pulli-labs-mark.svg`.

```bash
pip install fonttools uharfbuzz
```

```bash
python3 tools/logo.py
```

```bash
npm run logo
```
