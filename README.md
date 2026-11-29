# widgicalc.app

The website of WidgiCalc, the calculator widget for Mac. Eleventy site in `src/`, built to `_site/` and
deployed to GitHub Pages by `.github/workflows/pages.yml` on every push to `main`. Built like
`whoships-site` and `mailkin-site`.

```bash
npm ci
npm run build && npm run check   # check: titles, canonicals, JSON-LD, hreflang, links, sitemap, locale files
npm run serve                    # http://localhost:8767
```

- English at the root; the app's 10 other languages under `/de/ /es/ /fr/ /it/ /ja/ /ko/ /pt-br/ /pt-pt/ /zh-hans/ /zh-hant/`.
- Facts (price, trial, macOS, locales, hubs) are in `src/_data/site.js`; the version and date come from `appcast.xml`.
- All page text is in `src/_data/i18n/<locale>.json`; `en.json` is the source. `node scripts/i18n-check.mjs` checks the others against it.
- `appcast.xml` is the Sparkle feed of the version sold on widgicalc.app, served unchanged.
  `~/calculator-widget-app/tools/release-direct.sh publish` commits it here; the changelog and feed are built from it.
- `robots.txt` (from `src/robots.njk`) welcomes search engines and AI crawlers; `llms.txt` and `llms-full.txt` describe the app for AI assistants.
- The old hand-written addresses (`buy.html`, `support.html`, `privacy.html`, `terms.html`, `refunds.html`, `img/icon.png`)
  still work: the app, the App Store listing, the license emails and Paddle link to them.
- Checkout: `assets/buy.js` (Paddle; sandbox on localhost or with `?sandbox`).
