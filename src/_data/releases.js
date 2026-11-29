// Release history for /changelog/ and feed.xml, read from the Sparkle feed (appcast.xml).
// The feed lists every build; a version can have several (1.1.0 builds 20, 22, 23), newest first.
// Each version is shown once, with its newest build's date and notes.
import { readFileSync } from "node:fs";

const xml = readFileSync(new URL("../../appcast.xml", import.meta.url), "utf8");

const seen = new Set();
export default [...xml.matchAll(/<item>([\s\S]*?)<\/item>/g)]
  .map(([, item]) => {
    const get = (re) => (item.match(re) || [])[1];
    return {
      version: get(/<sparkle:shortVersionString>([^<]+)</),
      date: new Date(get(/<pubDate>([^<]+)</)).toISOString(),
      notes: (get(/<description><!\[CDATA\[([\s\S]*?)\]\]><\/description>/) || "").trim(),
    };
  })
  .filter((r) => (seen.has(r.version) ? false : seen.add(r.version)));
