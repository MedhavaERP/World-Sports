// WORLD SPORTS - local server. Needs Node 20+ and no packages: `node server.js`, then open http://localhost:3000
import http from "node:http";
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import "./public/js/feeds.js";

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "public");
const TYPES = { ".html": "text/html; charset=utf-8", ".css": "text/css", ".js": "text/javascript", ".json": "application/json", ".webmanifest": "application/manifest+json", ".png": "image/png", ".svg": "image/svg+xml", ".woff2": "font/woff2", ".txt": "text/plain", ".json": "application/json; charset=utf-8" };

const PAGES = /^\/(live|news|sports?|match|team|player|olympics|archive|legends|fantasy|trends|about)(\/|$)/;

let cache = null, pending = null;
// Many visitors share one upstream request every 30 seconds.
async function scores() {
  if (cache && Date.now() - cache.at < 30000) return cache.data;
  pending = pending || globalThis.WSFeeds.loadScores([...globalThis.WSFeeds.SOURCES, ...globalThis.WSFeeds.LATER]).then(data => { cache = { at: Date.now(), data }; return data; }).finally(() => { pending = null; });
  return pending;
}

export const server = http.createServer(async (req, res) => {
  const send = (code, type, body) => { res.writeHead(code, { "Content-Type": type, "X-Content-Type-Options": "nosniff", "Cache-Control": "no-cache" }); res.end(req.method === "HEAD" ? undefined : body); };
  if (!["GET", "HEAD"].includes(req.method)) return send(405, "text/plain", "Method not allowed");
  let pathname;
  try { pathname = decodeURIComponent(req.url.split("?")[0]); } catch { return send(400, "text/plain", "Bad request"); }
  if (pathname === "/api/all-live-games" || pathname === "/api/live-scores") {
    try {
      const d = await scores();
      return send(d.failed.length === d.total ? 502 : 200, "application/json", JSON.stringify(d));
    } catch { return send(502, "application/json", JSON.stringify({ error: "The score feeds did not answer" })); }
  }
  // Only files inside public/ are ever served.
  const file = path.resolve(ROOT, "." + path.posix.normalize("/" + pathname.replace(/\\/g, "/")), pathname.endsWith("/") ? "index.html" : "");
  if (pathname.includes("\0") || !file.startsWith(ROOT + path.sep)) return send(404, "text/plain", "Not found");
  try { send(200, TYPES[path.extname(file).toLowerCase()] || "application/octet-stream", await fs.readFile(file)); }
  catch {
    // Page addresses such as /sport/cricket are all served by the same page.
    if (!path.extname(pathname) && PAGES.test(pathname)) return send(200, TYPES[".html"], await fs.readFile(path.join(ROOT, "index.html")));
    send(404, TYPES[".html"], await fs.readFile(path.join(ROOT, "404.html"))); }
});

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const port = Number(process.env.PORT) || 3000;
  server.listen(port, () => console.log(`World Sports is running: http://localhost:${port}`));
}
