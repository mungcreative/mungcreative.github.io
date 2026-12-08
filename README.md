# mungcreative.github.io

The showcase site for **Creative MUNG** — Korean seasonal fantasy wallpapers.

Live: https://mungcreative.github.io

## What is here

| Path | Contents |
| --- | --- |
| `index.html` | The one-page showcase: hero, collection grid, bundle, discover-the-collection links, about |
| `404.html` | Not-found page |
| `assets/covers/` | Product cover images, resized for the web (`-sm` = 700 px, full = 1200 px wide) |
| `assets/img/` | Hero image, emblem used as the favicon and logo |

Everything is static HTML and CSS with a small vanilla script for the header and scroll reveal.
No build step and no dependencies — edit the file, push to `main`, and GitHub Pages publishes it.

## Languages

Translations live in the page itself — no Google Translate widget and no extra request. Every
visible string is in the `CM_I18N` object in the script near the end of `index.html`
(`en`, `ko`, `ja`, `zh`, `es`, `fr`). The markup keeps English as the no-JS default and points
at a key with `data-i18n` (text), `data-i18n-html` (markup, such as the hero headline),
`data-i18n-alt` (image `alt`) or `data-i18n-aria` (`aria-label`).

The switcher in the header resolves the language as `localStorage('cm-lang')` → the browser
language → `en`. A key missing from a language falls back to English, so keep all six blocks
in step. Brand names (`Creative MUNG`, `Payhip`, `Pinterest`), prices (`US$3.00`) and pixel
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

When the bundle changes (for example a second bundle is created), update the numbers in the
`#bundle` section: pack count, image count, price and the saving shown beside it.
