import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import net from "node:net";
import { execFileSync } from "node:child_process";
import { server } from "../server.js";
const read = f => fs.readFileSync(new URL(`../public/${f}`, import.meta.url), "utf8");
const list = d => fs.readdirSync(new URL(`../public/${d}`, import.meta.url)).map(f => `${d}/${f}`);

test("no stored matches, sample data or placeholder video in the site", () => {
  const all = ["index.html", ...list("js"), ...list("data")].map(read).join("\n");
  for (const bad of ["LIVE_MATCHES_DATABASE", "FANTASY_DATA", "SPORTS_NEWS_DATA", "LIVE_BROADCASTS_DATA", "50q1fPtNK_Q", "statusBadge", "selPct", "radar", "images.unsplash.com", "SPORTSDUNIA", "OmniSport", "vintageReport", "searchKnowledgeGraph"]) assert.ok(!all.includes(bad), bad);
});
test("every script and style named in index.html exists", () => {
  const found = [...read("index.html").matchAll(/(?:src|href)="\/((?:js|data|vendor|icons|fonts)\/[^"]+|[\w.]+\.(?:css|webmanifest))"/g)];
  assert.ok(found.length > 10, "files are named from the site root, so pages like /sport/cricket can load them");
  for (const [, f] of found) assert.ok(fs.existsSync(new URL(`../public/${f}`, import.meta.url)), f);
});
test("every element the code asks for exists in the page", () => {
  const html = ["index.html", ...list("js")].map(read).join("\n");
  for (const [, id] of list("js").map(read).join("\n").matchAll(/(?:getElementById\(|\$\()"([\w-]+)"\)/g)) assert.ok(html.includes(`id="${id}"`), id);
});
test("server: pages work and files outside public/ are not served", async () => {
  await new Promise(r => server.listen(0, r)); const { port } = server.address();
  const raw = p => new Promise((ok, no) => { let d = ""; const s = net.connect(port, "127.0.0.1", () => s.write(`GET ${p} HTTP/1.1\r\nHost: x\r\nConnection: close\r\n\r\n`)); s.on("data", c => d += c).on("end", () => ok(d)).on("error", no); });
  try {
    assert.match(await raw("/"), /^HTTP\/1.1 200/); assert.match(await raw("/js/app.js"), /text\/javascript/);
    for (const p of ["/live", "/sport/cricket", "/match/abc", "/team/football/eng.1/359"]) assert.match(await raw(p), /^HTTP\/1.1 200/, p);
    for (const p of ["/../package.json", "/..%2fpackage.json", "/..%5cpackage.json", "/js/../../server.js", "/%00", "/%zz", "/nope"]) assert.match(await raw(p), /^HTTP\/1.1 40[04]/, p);
  } finally { server.close(); }
});

test("100 sports, ranked 1 to 100, each with a page source and a unique id", () => {
  const w = {}; new Function("window", read("data/allSportsDirectory.js") + read("data/sportSources.js"))(w);
  const L = w.ALL_SPORTS_DIRECTORY; assert.equal(L.length, 100); assert.deepEqual(L.map(s => s.rank), L.map((_, i) => i + 1));
  assert.equal(new Set(L.map(s => s.id)).size, 100);
  const src = new Set(w.SPORT_SOURCES.map(s => s.id)); assert.deepEqual(L.filter(s => !src.has(s.id)).map(s => s.id), []);
});
test("every language has every text, and every text used exists", () => {
  const en = JSON.parse(read("lang/en.json")), keys = Object.keys(en).sort(), files = list("lang"); assert.equal(files.length, 24);
  for (const f of files) { const d = JSON.parse(read(f)); assert.deepEqual(Object.keys(d).sort(), keys, f); assert.ok(Object.values(d).every(v => v.trim()), f); }
  const code = ["index.html", ...list("js")].map(read).join("\n");
  for (const [, k] of code.matchAll(/(?:\bt|I18n\.t)\("(\w+)"\)|data-(?:t|ph)="(\w+)"/g).map(m => [0, m[1] || m[2]])) assert.ok(en[k], k);
});

test("no unsourced Olympic claims in the sport list", () => {
  assert.doesNotMatch(read("data/allSportsDirectory.js"), /"olympic":|Esports Games|Flagship|Foundational/);
});
test("the deploy build has a page for each of the 100 sports, a sitemap and a share image", () => {
  const root = new URL("../", import.meta.url);
  execFileSync(process.execPath, ["tools/build-pages.js"], { cwd: root, env: { ...process.env, SITE_URL: "https://example.org" } });
  const dist = f => fs.readFileSync(new URL(`dist/${f}`, root), "utf8");
  assert.equal(fs.readdirSync(new URL("dist/sport", root)).length, 100);
  assert.match(dist("sport/cricket.html"), /<title>Cricket: .*canonical" href="https:\/\/example.org\/sport\/cricket"/s);
  assert.match(dist("sitemap.xml"), /https:\/\/example.org\/sport\/kabaddi</); assert.ok(fs.existsSync(new URL("dist/icons/share.png", root)));
  assert.equal(JSON.parse(fs.readFileSync(new URL("firebase.json", root))).hosting.public, "dist");
});
test("opening the site asks for only a few feeds; the rest wait until a page needs them", () => {
  assert.ok(globalThis.WSFeeds.SOURCES.length <= 12, String(globalThis.WSFeeds.SOURCES.length));
});
