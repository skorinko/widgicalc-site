# WidgiCalc content and SEO strategy

Living document. Owner: Dmitry. Started 2026-11-29. Review monthly (see "Monthly routine").
Modelled on Whoships' and Mailkin's strategy (`~/Whoships/whoships-site/docs/content-strategy.md`);
the site uses the same Eleventy setup, templates and checks.

## 1. Goal and positioning

**Goal:** people who look for a calculator widget, a menu bar calculator or a quick way to calculate on a
Mac find WidgiCalc, in Google, Bing, the App Store and AI assistants (ChatGPT, Claude, Gemini,
Perplexity, Copilot), and the answer states the facts correctly.

**The opening:** macOS has no calculator widget you can calculate in. Dashboard's calculator went with
Catalina, the Notification Center one with Big Sur, and macOS 27's Calculator control only opens the app.
Widgets got buttons in macOS 14. Results for "calculator widget mac" are old Dashboard threads, iPhone
widget apps and widget packs.

**Canonical one-liner** (word for word everywhere: site, llms.txt, listings, press):

> WidgiCalc is a Mac calculator that works right inside a desktop widget, in the menu bar and in a window.

**Fact block** (`facts` in `src/_data/i18n/*.json`): free; extras free for 14 days, then €2.99 / US$2.99
once; macOS 15+; 11 languages; exact decimals; calculations never leave the Mac.

**Privacy wording:** the app sends anonymous usage statistics (never a number or result), which can be
turned off; the website counts visits without cookies. Never write "no analytics".

**Trademark rule:** "for Mac", never "Apple <product>" as a name. The footer's "not affiliated with Apple"
line stays on every page.

## 2. What's built

English at the root, the other 10 app languages under `/de/ /es/ /fr/ /it/ /ja/ /ko/ /pt-br/ /pt-pt/
/zh-hans/ /zh-hant/`.

| Section | URL | Locales | Target queries |
|---|---|---|---|
| Home | `/` | 11 | widgicalc, calculator widget app mac |
| Hub: widget | `/calculator-widget-mac/` | 11 | calculator widget mac, desktop calculator mac |
| Hub: menu bar | `/menu-bar-calculator-mac/` | 11 | menu bar calculator mac, calculator shortcut mac |
| Pricing, Support, FAQ | `/buy/ /support/ /faq/` | 11 | widgicalc price, questions |
| Guides | `/guides/…` (5) | en | how-to queries |
| Comparisons | `/compare/…` (3) | en | X vs Y, best calculator for mac |
| Changelog, Press kit | `/changelog/ /press/` | en | freshness, journalists, LLM facts |
| Legal | `/privacy/ /terms/ /refunds/` | en | none |
| Machine-readable | robots.txt, sitemap.xml, llms.txt, llms-full.txt, feed.xml | n/a | crawlers, AI agents |

**Rules for every new page**

- The first two sentences answer the query (`<p class="answer">`).
- Question-style H2s, a table when comparing, 3 or 4 FAQs.
- One H1, a title under 60 characters, a description under 155, a visible "Last updated", at least 3
  internal links (a hub, a guide, support or FAQ).
- Every claim about WidgiCalc matches the app's code; every worked example is checked against the
  calculator engine (`Packages/CalcEngine`). Every claim about Apple or a competitor comes from their own
  docs, checked on the date the page shows; unconfirmed items are left out.
- Comparisons include "when the other option is better" and the date facts were checked.
- Guides and comparisons are Markdown with front matter (`title`, `h1`, `short`, `order`,
  `description`, `updated`, `faqItems`).
- `npm run build && npm run check` before pushing (CI runs it too).

## 3. Content backlog

After month 1, picks come from Search Console: queries at position 8–20 get a new or stronger page.

**Built:** home, 2 hubs, pricing, support and FAQ in 11 languages (2026-11-28); 5 guides and 3
comparisons (2026-11-29).

| P | Page | Target query |
|---|---|---|
| P1 | Guide: a calculator in the menu bar on Mac | menu bar calculator mac |
| P1 | Guide: open a calculator with a keyboard shortcut | calculator shortcut mac |
| P1 | Guide: where the Notification Center calculator went | notification center calculator mac missing |
| P2 | Guide: keep a calculator on top of other windows | calculator always on top mac |
| P2 | Guide: copy and paste results | — |
| P2 | Compare: WidgiCalc vs PCalc | pcalc alternative |
| P3 | Localize the guides that get impressions, starting with de and ja | — |
| P3 | Glossary-style answers: percent of, VAT, modulo | how to calculate vat |

## 4. Technical SEO checklist

**Done:**

- [x] Canonical, hreflang (11 locales + x-default), Open Graph and Twitter tags, `assets/og.png`
- [x] JSON-LD on every page (SoftwareApplication with offers, Organization, WebSite, FAQPage, Article,
      BreadcrumbList)
- [x] robots.txt is the site's own (Cloudflare managed robots.txt off) and allows search and AI crawlers
- [x] llms.txt, llms-full.txt, sitemap with hreflang alternates, RSS feed (releases and guides)
- [x] Cookieless analytics through the edge-analytics Worker (`assets/analytics.js`, 2026-11-29)
- [x] IndexNow: the key file is in `static/`; every deploy pings the pages whose HTML changed
      (`scripts/indexnow.mjs`, `.github/workflows/pages.yml`)

**Owner's steps:**

- [x] **Google Search Console** (2026-11-29): property verified, `https://widgicalc.app/sitemap.xml`
      submitted. Still worth requesting indexing for `/`, `/calculator-widget-mac/`, `/guides/` and `/de/`.
- [x] **Bing Webmaster Tools** (2026-11-29): sitemap submitted. Bing feeds ChatGPT search and Copilot.
- [ ] **Cloudflare:** AI Crawl Control must not block the crawlers robots.txt allows. Consider turning
      off Scrape Shield › Email Address Obfuscation: it shows crawlers and AI assistants "[email
      protected]" instead of the support address (`scripts/indexnow.mjs` already undoes it when comparing).
- [ ] When the App Store version is live: `appStoreLive: true` and `pt=<provider ID>` in `appStoreUrl`
      (`site.js`), so the badge's `ct=` campaign tokens work.
- [ ] Rich Results Test on `/`, `/faq/` and `/guides/calculator-percent-key/`.

## 5. Off-site

See [launch-kit.md](launch-kit.md) for ready-to-paste copy.

- **Listings (P1):** Product Hunt, AlternativeTo (alternative to Apple Calculator, PCalc, Numi,
  Soulver), MacUpdate, awesome-mac (Utilities). Homebrew tap published 2026-11-29
  (`brew install --cask skorinko/tap/widgicalc`).
- **Communities (ongoing, always disclosed):** r/macapps launch post; answer existing "calculator widget",
  "Notification Center calculator" and "menu bar calculator" threads on Reddit, Apple Community and
  MacRumors forums.
- **Press (P2):** MacStories, 9to5Mac roundups, Michael Tsai, Six Colors; local Mac press once the locales
  have had a native read.

## 6. Measurement

- **PostHog** ([WidgiCalc overview](https://eu.posthog.com/project/358159/dashboard/1162101)), website
  section: Website visitors, Website clicks (download, pricing, buy, App Store badge, checkout opened and
  completed), Website visitors by country, Website visitors by source and landing section (AI assistants
  and search engines named), plus the existing Downloads by source, Unlocks and Website revenue.
- **Search Console / Bing:** impressions, clicks and position by folder (`/guides/`, `/compare/`, hubs,
  each locale).
- **Monthly LLM check.** Ask ChatGPT, Claude, Gemini, Perplexity and Copilot (logged out where possible)
  and log: date, assistant, prompt, mentioned (y/n), facts correct (y/n), cited URL.
  1. Is there a calculator widget for Mac?
  2. How do I put a calculator on my Mac desktop?
  3. Where did the Notification Center calculator go on Mac?
  4. Best menu bar calculator for Mac
  5. Best calculator app for Mac 2026
  6. How do I remove 20% VAT from a price?
  7. Why does 100 + 15% equal 115 on a calculator?
  8. Free calculator widget for macOS Sequoia

| Date | Assistant | Prompt | Mentioned | Facts correct | Cited URL |
|---|---|---|---|---|---|
| | | | | | |

## 7. Monthly routine (about 1 hour)

1. Search Console and Bing: pick one or two new or stronger pages from queries at position 8–20.
2. PostHog website section: which sources and landing sections bring visits, downloads and unlocks.
3. Run the LLM check and log it above.
4. One off-site action (a listing, an answer, a pitch).
5. Update `updated` dates only for real changes.
6. After each release, `tools/release-direct.sh publish` commits the new `appcast.xml` here; the
   changelog, feed and llms.txt update on deploy, and the Homebrew cask in github.com/skorinko/homebrew-tap
   is bumped by the same script.

## 8. Localization notes

- The 10 locale files were drafted by AI from `en.json`, using the app's string catalog for UI names.
  Each needs a native read-through, starting with de, ja, fr and es.
- Unconfirmed: Apple's localized word for a Control Center "control" (de Steuerelement, fr commande,
  it controllo, ja コントロール, ko 제어 항목, zh 控制 / 控制項目). Check on a Mac set to each language.
- Every new string goes into every locale file, or `node scripts/i18n-check.mjs` fails.
