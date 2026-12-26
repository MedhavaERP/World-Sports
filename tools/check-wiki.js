// Checks that every Wikipedia page named in public/data/sportSources.js exists. Slow on purpose: it respects Wikipedia's limits.
import fs from "node:fs";
globalThis.window = {}; (0, eval)(fs.readFileSync(new URL("../public/data/sportSources.js", import.meta.url), "utf8"));
const nap = s => new Promise(r => setTimeout(r, s * 1000));
const titles = [...new Set(window.SPORT_SOURCES.flatMap(s => [s.main, ...s.rank, ...s.best]))];
const missing = [];
for (let i = 0; i < titles.length; i += 50) {
  const url = "https://en.wikipedia.org/w/api.php?action=query&format=json&formatversion=2&redirects=1&prop=pageprops&ppprop=disambiguation&titles=" + encodeURIComponent(titles.slice(i, i + 50).join("|"));
  for (let n = 0; ; n++) {
    const r = await fetch(url, { headers: { "User-Agent": "world-sports-link-check/1.0" } });
    if (r.ok) { (await r.json()).query.pages.forEach(p => (p.missing || p.pageprops) && missing.push(p.title)); break; }
    if (n > 25) throw new Error(`Wikipedia answered ${r.status}`);
    await nap((Number(r.headers.get("retry-after")) || 10) + 1);
  }
  await nap(2);
}
console.log(`${titles.length} pages checked, ${missing.length} missing`); missing.forEach(t => console.log(" -", t));
process.exitCode = missing.length ? 1 : 0;
