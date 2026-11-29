# WidgiCalc launch kit

Ready-to-paste copy for listings, launch posts and pitches. Part of the off-site work in
[content-strategy.md](content-strategy.md). Keep the facts identical everywhere; when one changes
(price, trial, App Store availability), update `src/_data/site.js`, `src/_data/i18n/en.json` and this
file together.

## Before you launch anything

- [x] **People can pay.** `assets/buy.js` has the live Paddle token and price, Paddle approved
      widgicalc.app, and a live checkout opens at https://widgicalc.app/buy/ (checked 2026-11-29).
- [ ] **The site is measured.** `assets/analytics.js` is live, and the website section of the PostHog
      dashboard shows visits (see content-strategy.md, Measurement).
- [x] **Search Console and Bing** are set up and the sitemap is submitted (2026-11-29).
- [ ] **The App Store version** (1.1) is approved, so posts can link both. Until then, link the website only.
- [ ] **Images:** `assets/img/hero.png` (widget on the desktop) and `assets/img/styles.png` (five styles),
      the App Store screenshots in `~/calculator-widget-app/app-store/screenshots/`, and a 20-second screen
      recording of clicking a sum in the widget (script below).
- [ ] Spread the posts over a week (Product Hunt one day, Reddit another), so you can answer every comment.

**Always:** say you're the developer, answer quickly and plainly, never ask friends to upvote, and link
with a `utm_source` so PostHog shows where people came from, e.g.
`https://widgicalc.app/?utm_source=producthunt`.

## Core facts (copy from here)

- **One-liner:** WidgiCalc is a Mac calculator that works right inside a desktop widget, in the menu bar
  and in a window.
- **Tagline (≤60 chars):** A calculator you click right in a Mac widget
- **The hook:** macOS has no calculator widget you can calculate in. Apple removed the Notification Center
  calculator in Big Sur, and macOS 27's Calculator control only opens the app. Widgets got buttons in
  macOS 14; WidgiCalc uses them for a full keypad.
- **Price:** free download; the calculator, the widget and the menu bar calculator stay free. Four more
  styles, memory, tax, 00 and paste keys, history, a keyboard shortcut and Keep on Top are included for
  14 days, then a one-time €2.99 / US$2.99 unlock. No subscription.
- **Requirements:** macOS 15 or later.
- **Privacy:** calculations never leave the Mac; anonymous usage statistics (never a number or result)
  can be turned off.
- **Languages:** English, German, Spanish, French, Italian, Japanese, Korean, Portuguese (Brazil and
  Portugal), Simplified and Traditional Chinese.
- **Links:** https://widgicalc.app/ · https://widgicalc.app/press/ (fact sheet, images) ·
  `brew install --cask skorinko/tap/widgicalc` (see Homebrew below)

## Short and medium descriptions

**Short (≤160 chars):**
> WidgiCalc puts a real calculator in a macOS widget: click its keys right on your desktop or in
> Notification Center. Also in the menu bar. Free.

**Medium (directories, ~80 words):**
> WidgiCalc is a calculator that lives in a macOS widget. Put it on your desktop or in Notification Center
> and click its keys right there, with no window to open. The same calculator sits in the menu bar and a
> window, with keyboard input and a shortcut from any app. Exact decimals (0.1 + 0.2 = 0.3), percent the
> way you say it (100 + 15% = 115), tax keys and five styles. Free; the extras are a one-time €2.99
> unlock after 14 days.

**Tags / categories:** calculator, widget, desktop widget, menu bar, utilities, productivity, macOS,
WidgetKit, percent, VAT.

## Product Hunt

- **Name:** WidgiCalc
- **Tagline:** A calculator you click right in a Mac widget
- **Topics:** Mac, Productivity, Utilities, Design Tools
- **Description (≤260 chars):**
  > macOS has no calculator widget you can calculate in, so I made one. Click the keys right on your
  > desktop or in Notification Center. Also in the menu bar and a window, with a keyboard shortcut. Exact
  > decimals, tax keys, five styles. Free; extras $2.99 once.
- **Gallery:** the 20-second recording first, then `hero.png`, `styles.png`, the menu bar calculator,
  Settings › Keys with the tax rate.
- **Maker's first comment:**
  > Hi Product Hunt! I'm Dmitry, the developer of WidgiCalc.
  >
  > [Your real reason, in 1–2 sentences: when you wanted a quick sum and the calculator was three
  > clicks away.] Macs used to have a calculator widget: in Dashboard, then in Notification Center until
  > Big Sur. macOS 27 adds a Calculator control, but it only opens the app.
  >
  > Since macOS 14, widgets can have buttons, so WidgiCalc's widget is a full keypad: every key is a real
  > button, and the result appears in place. The same calculator is in the menu bar and a window, where
  > you can type.
  >
  > The calculator, the widget and the menu bar calculator are free. Styles, extra keys (memory, tax, 00,
  > paste), history and a keyboard shortcut are free for 14 days, then $2.99 once.
  >
  > What it doesn't do: scientific or programmer modes (Apple's Calculator and PCalc are great there).
  > Typing into the widget itself isn't possible on macOS, so the window takes keyboard input. I'd love
  > to hear what you'd want next.

## Reddit

**r/macapps (launch post, follow the sub's self-promotion rules):**

- **Title:** I made WidgiCalc: a calculator you click right in a desktop widget (free)
- **Body:**
  > Hi r/macapps, I'm the developer. macOS has had no calculator widget you can actually use since
  > Big Sur, so I made one: a large widget with a full keypad that works right on the desktop or in
  > Notification Center. The same calculator is in the menu bar and a window, with a keyboard shortcut.
  >
  > Exact decimals (0.1 + 0.2 = 0.3), percent the way you say it, +Tax/−Tax keys, five styles.
  > The calculator, widget and menu bar are free; the extras are free for 14 days, then $2.99 once.
  > macOS 15+. https://widgicalc.app/?utm_source=reddit — feedback very welcome.

**Answering existing threads** ("calculator widget Mac", "Notification Center calculator gone", "menu bar
calculator"), only when it answers the question, always disclosed:

> Disclosure: I make a Mac app for this, WidgiCalc. It's a calculator widget whose keys you click on the
> desktop or in Notification Center, free. Without an app: Spotlight (⌘Space) does one-line sums, and
> Apple's Calculator app does the rest.

Good subreddits: r/macapps, r/MacOS, r/mac, r/apple (Sunday self-promo threads only).

## AlternativeTo

- **Alternative to:** Calculator (Apple), PCalc, Numi, Soulver
- **License:** Freemium (free; one-time purchase for extras)
- **Platforms:** Mac
- **Tags:** calculator, widget, menu-bar, desktop-widget, macos

## Mac directories and lists

- **MacUpdate, Softpedia, Macupdate's "new apps":** the medium description and press-kit images.
- **awesome-mac** (`jaywcjlove/awesome-mac`, Utilities), one line in the list's style; check its legend
  for the freemium marker first:
  `[WidgiCalc](https://widgicalc.app/) - A calculator you click right in a desktop widget, the menu bar or a window.`
- **Homebrew:** see below.
- **Setapp:** later, if the unlock model fits their subscription build.

## Homebrew

Published 2026-11-29 in the public tap https://github.com/skorinko/homebrew-tap (`Casks/widgicalc.rb`).
It passes `brew style` and `brew audit --online`,
and livecheck reads the version from the appcast.

1. **Own tap (now):** people install with `brew install --cask skorinko/tap/widgicalc`. Homebrew 7 only
   loads casks from trusted taps; naming the cask in full like this trusts it on install. Each
   `tools/release-direct.sh publish` (app repo) updates `version` and `sha256` in the tap and pushes, via
   `tools/bump-homebrew-cask.sh`. `auto_updates true` means Sparkle updates installed copies anyway.
2. **homebrew/cask (later):** Homebrew turns down self-submitted apps that aren't yet notable. Submit once
   WidgiCalc has users and mentions elsewhere; then `brew bump-cask-pr` keeps it current.

## Newsletter and press pitch

**Subject:** The Mac lost its calculator widget in Big Sur. This one brings it back

> Hi [name],
>
> I'm Dmitry, an independent Mac developer. WidgiCalc is a new calculator that lives in a macOS widget:
> since macOS 14 widgets can have buttons, so it's a full keypad you click right on the desktop or in
> Notification Center, with nothing to open. macOS 27's own Calculator control only launches the app.
>
> It also sits in the menu bar, has tax keys and five styles, and does exact decimal math. Free, with a
> one-time $2.99 unlock for extras. Press kit: https://widgicalc.app/press/
> Happy to send a license or answer anything.
>
> Dmitry

Targets: MacStories, 9to5Mac (app roundups), Michael Tsai's blog, Six Colors, MacRumors forums (Mac Apps),
The Sweet Setup; later Macwelt, iFun, MacGeneration, Applesfera, ITmedia once a native speaker has read
the locales.

## Demo recording (20 seconds)

| Time | Picture | Caption |
|---|---|---|
| 0–4 s | A tidy desktop, the WidgiCalc widget on it | "A calculator, right in a Mac widget." |
| 4–12 s | Click 1,250 × 12 = in the widget, then click the display to copy 15,000 | "Click the keys. No app to open." |
| 12–16 s | Settings › Style cycles Graphite, Paper, Midnight, Retro, Forest | "Five styles." |
| 16–20 s | Menu bar icon opens the same calculator; logo and widgicalc.app | "Also in the menu bar. Free." |

Use it on Product Hunt, Reddit and later on `/calculator-widget-mac/` with `VideoObject` JSON-LD.

## Social posts

**Mastodon / Bluesky / X:**
> I made WidgiCalc: a calculator you click right in a macOS widget, on the desktop or in Notification
> Center. Also in the menu bar. Exact decimals, tax keys, five styles. Free.
> https://widgicalc.app/?utm_source=social
