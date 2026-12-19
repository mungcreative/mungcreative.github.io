# mungcreative.github.io

The showcase site for **Creative MUNG** — Korean seasonal fantasy wallpapers.

Live: https://mungcreative.github.io

## What is here

| Path | Contents |
| --- | --- |
| `index.html` | The one-page showcase: hero, desktop collection grid, phone 9:16 section, bundle, discover-the-collection links, about, FAQ and lightbox |
| `404.html` | Not-found page |
| `assets/covers/` | Product cover images, resized for the web (`-sm` = 700 px, full = 1200 px wide) |
| `assets/seasons/` | Lightbox previews: four seasonal WebP images per desktop set (1300 px wide) and per phone pack (732 px or 1080 px wide) |
| `assets/img/` | Hero image, emblem used as the favicon and logo |

Everything is static HTML and CSS with a few small vanilla scripts: the language switcher, the header and scroll reveal, the phone 9:16 pack renderer (`PACKS`), the lightbox and the GA4 `buy_click` event.
No build step and no dependencies — edit the file, push to `main`, and GitHub Pages publishes it.

## Languages

Translations live in the page itself — no Google Translate widget and no extra request. Every
visible string is in the `CM_I18N` object in the script near the end of `index.html`
(`en`, `ko`, `ja`, `zh`, `es`, `fr`). The markup keeps English as the no-JS default and points
at a key with `data-i18n` (text), `data-i18n-html` (markup, such as the hero headline),
`data-i18n-alt` (image `alt`) or `data-i18n-aria` (`aria-label`).

The switcher in the header resolves the language as `localStorage('cm-lang')` → the browser
language → `en`. A key missing from a language falls back to English, so keep all six blocks
in step. Brand names (`Creative MUNG`, `Payhip`, `Pinterest`), prices (`US$2.99`) and pixel
sizes stay the same in every language.

To add a language, copy one block in `CM_I18N`, translate the values, add the code to the
language checks in the two inline scripts (the early one in `<head>` and `detect()`), and add
a button to `#langMenu`.

## Keeping it current

Products link out to Payhip (`https://payhip.com/b/XXXXX`). When a new pack is listed in the store:

1. Add its cover to `assets/covers/` (1200 px and 700 px wide JPEGs, quality around 80).
2. Copy one `.card` block in the collection grid and update the title, the Payhip link, the price
   and the resolution line.
3. Keep the stated resolution equal to the real file dimensions — the store follows the same rule.
4. Rebuild the lightbox previews in `assets/seasons/` from the same files as the product, at the
   same aspect ratio, so the preview matches the resolution on the card.
5. For a phone 9:16 pack, append an object to `PACKS` in the phone script and add the
   `place.<pack>` and `phone.desc.<pack>` strings to all six languages in `CM_I18N`.
6. Add the new Payhip product ID to the `PRODUCTS` map in the GA4 script.

When the bundle changes (for example a second bundle is created), update the numbers in the
`#bundle` section: pack count, image count, price and the saving shown beside it.
