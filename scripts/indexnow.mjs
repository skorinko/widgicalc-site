// IndexNow: tells Bing, Yandex, Seznam, Naver and others (and through Bing, ChatGPT search and Copilot)
// which pages changed, so they recrawl them within hours instead of weeks. Google doesn't use IndexNow;
// it reads the sitemap.
//
//   node scripts/indexnow.mjs changed   prints, as one JSON line, the sitemap URLs whose built page in _site/
//                                       differs from the live page (new pages included). Run after the build,
//                                       before the deploy (.github/workflows/pages.yml).
//   node scripts/indexnow.mjs ping '<json list>'   submits those URLs. Run after the deploy.
//   node scripts/indexnow.mjs ping all             submits every sitemap URL (once, e.g. after a big change).
//
// The key is the one file static/<32 hex characters>.txt, published at the site root.
import { readFileSync, readdirSync, existsSync } from "node:fs";

const SITE = "https://widgicalc.app";
const HOST = new URL(SITE).host;
const keyFile = readdirSync("static").find((f) => /^[0-9a-f]{32}\.txt$/.test(f));
if (!keyFile) throw new Error("No IndexNow key file in static/");
const KEY = keyFile.slice(0, -4);

function sitemapUrls() {
  const xml = readFileSync("_site/sitemap.xml", "utf8");
  return [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
}

function localFile(url) {
  const path = new URL(url).pathname;
  const file = `_site${path}${path.endsWith("/") ? "index.html" : ""}`;
  return existsSync(file) ? file : null;
}

// Cloudflare's Email Obfuscation rewrites every mailto: link differently on each request, and adds a script.
// Undo it so a page counts as changed only when its own content changed.
function decodeCfEmail(hex) {
  const key = parseInt(hex.slice(0, 2), 16);
  let out = "";
  for (let i = 2; i < hex.length; i += 2) out += String.fromCharCode(parseInt(hex.slice(i, i + 2), 16) ^ key);
  return out;
}
function normalize(html) {
  return html
    .replace(/<script data-cfasync="false" src="\/cdn-cgi\/scripts\/[^"]+\/cloudflare-static\/email-decode\.min\.js"><\/script>/g, "")
    .replace(/href="\/cdn-cgi\/l\/email-protection#([0-9a-f]+)"/g, (_, hex) => `href="mailto:${decodeCfEmail(hex)}"`)
    .replace(/<span class="__cf_email__" data-cfemail="([0-9a-f]+)">\[email&#160;protected\]<\/span>/g, (_, hex) => decodeCfEmail(hex));
}

async function changed() {
  const out = [];
  for (const url of sitemapUrls()) {
    const file = localFile(url);
    if (!file) continue;
    const built = readFileSync(file, "utf8");
    let live = null;
    try {
      const res = await fetch(url, { redirect: "manual", headers: { "user-agent": "widgicalc-site-deploy" } });
      if (res.ok) live = await res.text();
    } catch (err) {
      console.error(`indexnow: ${url}: ${err}`);
    }
    if (live === null || normalize(live) !== built) out.push(url);
  }
  return out;
}

async function ping(urls) {
  if (!urls.length) return console.log("indexnow: nothing changed");
  for (let i = 0; i < urls.length; i += 10000) {
    const urlList = urls.slice(i, i + 10000);
    const res = await fetch("https://api.indexnow.org/indexnow", {
      method: "POST",
      headers: { "content-type": "application/json; charset=utf-8" },
      body: JSON.stringify({ host: HOST, key: KEY, keyLocation: `${SITE}/${KEY}.txt`, urlList }),
    });
    // 200 or 202 = accepted. 403/422 = the key file isn't live yet or a URL isn't on this host.
    console.log(`indexnow: ${urlList.length} URL(s) -> ${res.status} ${res.statusText}`);
    if (![200, 202].includes(res.status)) process.exitCode = 1;
  }
}

const [mode, arg] = process.argv.slice(2);
if (mode === "changed") console.log(JSON.stringify(await changed()));
else if (mode === "ping") await ping(arg === "all" ? sitemapUrls() : JSON.parse(arg || "[]"));
else {
  console.error("usage: node scripts/indexnow.mjs changed | ping '<json list>' | ping all");
  process.exit(2);
}
