// Facts about WidgiCalc used on every page, in llms.txt and in structured data.
// Keep these in step with the app (~/calculator-widget-app: App/Purchases.swift, app-store/metadata.md).
import { readFileSync } from "node:fs";

// Latest version and its date come from the Sparkle feed, so they never go stale.
const appcast = readFileSync(new URL("../../appcast.xml", import.meta.url), "utf8");
const latest = appcast.match(/<item>[\s\S]*?<sparkle:shortVersionString>([^<]+)<[\s\S]*?<\/item>/);
const latestDate = appcast.match(/<item>[\s\S]*?<pubDate>([^<]+)</);

// Site locales: the app's 11 interface languages. `paddle` is Paddle checkout's locale code (its own list: zh-TW, not zh-Hant; pt-BR apart from pt).
const locales = [
  { code: "en", prefix: "", hreflang: "en", intl: "en", og: "en_US", name: "English", paddle: "en" },
  { code: "de", prefix: "/de", hreflang: "de", intl: "de", og: "de_DE", name: "Deutsch", paddle: "de" },
  { code: "es", prefix: "/es", hreflang: "es", intl: "es", og: "es_ES", name: "Español", paddle: "es" },
  { code: "fr", prefix: "/fr", hreflang: "fr", intl: "fr", og: "fr_FR", name: "Français", paddle: "fr" },
  { code: "it", prefix: "/it", hreflang: "it", intl: "it", og: "it_IT", name: "Italiano", paddle: "it" },
  { code: "ja", prefix: "/ja", hreflang: "ja", intl: "ja", og: "ja_JP", name: "日本語", paddle: "ja" },
  { code: "ko", prefix: "/ko", hreflang: "ko", intl: "ko", og: "ko_KR", name: "한국어", paddle: "ko" },
  { code: "pt-br", prefix: "/pt-br", hreflang: "pt-BR", intl: "pt-BR", og: "pt_BR", name: "Português (Brasil)", paddle: "pt-BR" },
  { code: "pt-pt", prefix: "/pt-pt", hreflang: "pt-PT", intl: "pt-PT", og: "pt_PT", name: "Português (Portugal)", paddle: "pt" },
  { code: "zh-hans", prefix: "/zh-hans", hreflang: "zh-Hans", intl: "zh-Hans", og: "zh_CN", name: "简体中文", paddle: "zh-Hans" },
  { code: "zh-hant", prefix: "/zh-hant", hreflang: "zh-Hant", intl: "zh-Hant", og: "zh_TW", name: "繁體中文", paddle: "zh-TW" },
];

function intlLocale(code) {
  return (locales.find((l) => l.code === code) || locales[0]).intl;
}

// Feature hubs, localized in every locale (/<slug>/ and /<locale>/<slug>/). Keys match i18n `hubs`.
const hubs = [
  { key: "widget", slug: "calculator-widget-mac", image: "hero" },
  { key: "menubar", slug: "menu-bar-calculator-mac", image: "styles" },
];

const site = {
  url: "https://widgicalc.app",
  name: "WidgiCalc",
  appStoreName: "WidgiCalc: Calculator Widget",
  version: latest ? latest[1] : "1.1.0",
  versionDate: latestDate ? new Date(latestDate[1]).toISOString() : new Date().toISOString(),
  minMacOS: "15",
  price: { eur: "2.99", usd: "2.99" },
  trialDays: 14,
  styleCount: 5,
  appStoreId: "6831896147",
  appStoreUrl: "https://apps.apple.com/app/id6831896147?mt=12",
  appStoreLive: false, // flip when the App Store version is live: shows badges and adds the listing to structured data
  supportEmail: "macapps.support@icloud.com",
  author: "Dmitry Skorinko",
  locales,
  hubs,
  hubSlug: Object.fromEntries(hubs.map((h) => [h.key, h.slug])),
  intlLocale,
  build: new Date().toISOString(),
};

export default site;
