import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import net from "node:net";
import { server } from "../server.js";
const read = f => fs.readFileSync(new URL(`../public/${f}`, import.meta.url), "utf8");
const list = d => fs.readdirSync(new URL(`../public/${d}`, import.meta.url)).map(f => `${d}/${f}`);

test("no stored matches, sample data or placeholder video in the site", () => {
  const all = ["index.html", ...list("js"), ...list("data")].map(read).join("\n");
  for (const bad of ["LIVE_MATCHES_DATABASE", "FANTASY_DATA", "SPORTS_NEWS_DATA", "LIVE_BROADCASTS_DATA", "50q1fPtNK_Q", "statusBadge", "selPct", "radar", "images.unsplash.com", "SPORTSDUNIA", "OmniSport"]) assert.ok(!all.includes(bad), bad);
});
test("every script and style named in index.html exists", () => {
  for (const [, f] of read("index.html").matchAll(/(?:src|href)="((?:js|data|vendor|icons|fonts)\/[^"]+|[\w.]+\.(?:css|webmanifest))"/g)) assert.ok(fs.existsSync(new URL(`../public/${f}`, import.meta.url)), f);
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
    for (const p of ["/../package.json", "/..%2fpackage.json", "/..%5cpackage.json", "/js/../../server.js", "/%00", "/%zz", "/nope"]) assert.match(await raw(p), /^HTTP\/1.1 40[04]/, p);
  } finally { server.close(); }
});
