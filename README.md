# mungcreative.github.io

The showcase site for **Creative MUNG** — Korean seasonal fantasy wallpapers.

Live: https://mungcreative.github.io

## What is here

| Path | Contents |
| --- | --- |
| `index.html` | The one-page showcase: hero, collection grid, bundle, free sample, about |
| `404.html` | Not-found page |
| `assets/covers/` | Product cover images, resized for the web (`-sm` = 700 px, full = 1200 px wide) |
| `assets/img/` | Hero image, emblem used as the favicon and logo |

Everything is static HTML and CSS with a small vanilla script for the header and scroll reveal.
No build step and no dependencies — edit the file, push to `main`, and GitHub Pages publishes it.

## Keeping it current

Products link out to Payhip (`https://payhip.com/b/XXXXX`). When a new pack is listed in the store:

1. Add its cover to `assets/covers/` (1200 px and 700 px wide JPEGs, quality around 80).
2. Copy one `.card` block in the collection grid and update the title, the Payhip link, the price
   and the resolution line.
3. Keep the stated resolution equal to the real file dimensions — the store follows the same rule.

When the bundle changes (for example a second bundle is created), update the numbers in the
`#bundle` section: pack count, image count, price and the saving shown beside it.
