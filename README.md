# Gentle Gallbladder · 胆囊温和指南

A static, bilingual (English / 中文), illustrated guide to gallbladder comfort. No build step: open `index.html` in a browser, or upload the folder to any static host (GitHub Pages, Netlify, Cloudflare Pages, Vercel).

## Before publishing: edit `js/config.js`

| Setting | What to put |
|---|---|
| `amazonTag` | Your Amazon Associates ID, e.g. `yourname-20` |
| `coffeeUrl` | Your Buy Me a Coffee or Ko-fi link |
| `feedbackUrl` | A Google Form / Tally link (recommended) |
| `feedbackEmail` | Used only if `feedbackUrl` is empty |
| `consentDays` | Days before the disclaimer is shown again |

## Files

- `index.html`: all page content and the inline SVG illustrations
- `css/style.css`: theme (colors at the top in `:root`)
- `js/data.js`: meal plan, grocery list and books (edit here to change them)
- `js/app.js`: tabs, language switch, consent gate, shopping-card PNG export

## Notes

- Language choice, the consent agreement and grocery ticks are saved in the visitor's browser (localStorage).
- Book covers live in `images/covers/<id>.jpg`, named by Open Library cover ID. To add a book: find it on openlibrary.org, download `https://covers.openlibrary.org/b/id/<id>-L.jpg` into that folder, and set `cover: "<id>"` in `data.js`. Books marked `personal: true` appear first under "Books from my own journey".
- Book links point to an Amazon search with your tag. For exact product links, add a `url` field to a book in `data.js`.
- Health content is general education. Have a clinician review it if you can before promoting the site.
