// Copies public/ to dist/ and adds one page per sport, a sitemap and share previews, so search engines
// and chat apps see each sport. Firebase runs this by itself before every deploy.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), ".."), out = path.join(root, "dist");
const project = process.env.SITE_URL ? "" : process.env.GCLOUD_PROJECT || "";
// The public address. Set SITE_URL when the site gets its own domain.
const site = (process.env.SITE_URL || (project ? `https://${project}.web.app` : "")).replace(/\/$/, "");
if (!site) console.warn("No project or SITE_URL given: building without sitemap and full addresses.");

for (const f of fs.existsSync(out) ? fs.readdirSync(out) : []) if (f !== ".gitkeep") fs.rmSync(path.join(out, f), { recursive: true });
fs.cpSync(path.join(root, "public"), out, { recursive: true });

globalThis.window = {};
await import("../public/data/allSportsDirectory.js");
const SHORT = { "sport-nfl": "nfl", "sport-f1": "f1", "sport-ice-hockey": "icehockey", "sport-table-tennis": "tabletennis" };
const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
const html = fs.readFileSync(path.join(root, "public/index.html"), "utf8");

function page(url, title, about) {
  const extra = site ? `<link rel="canonical" href="${site}${url}"><meta property="og:url" content="${site}${url}"><meta property="og:image" content="${site}/icons/share.png">` : "";
  return html
    .replace(/<title>[^<]*<\/title>/, () => `<title>${esc(title)}</title>`)
    .replace(/(<meta name="description" content=")[^"]*/, (_, a) => a + esc(about))
    .replace(/(<meta property="og:title" content=")[^"]*/, (_, a) => a + esc(title))
    .replace(/(<meta property="og:description" content=")[^"]*/, (_, a) => a + esc(about))
    .replace("</head>", () => `${extra}</head>`);
}

const urls = ["/"];
fs.mkdirSync(path.join(out, "sport"));
for (const d of window.ALL_SPORTS_DIRECTORY) {
  const id = SHORT[d.id] || d.id.replace("sport-", ""), name = d.name.replace(/ \(.*\)$/, "");
  fs.writeFileSync(path.join(out, "sport", `${id}.html`), page(`/sport/${id}`, `${name}: scores, rankings, history and news | World Sports`, `${name}: fixtures and results where a source has them, rankings, history, champions and news. Every item names its source.`));
  urls.push(`/sport/${id}`);
}
for (const [v, title] of Object.entries({ live: "Live scores", news: "Sports news", sports: "Top 100 sports", olympics: "Olympics", archive: "Historic matches", legends: "Legends", about: "About and data sources" })) {
  fs.writeFileSync(path.join(out, `${v}.html`), page(`/${v}`, `${title} | World Sports`, `${title} on World Sports, a non-profit site that names the source of everything it shows.`));
  urls.push(`/${v}`);
}
fs.writeFileSync(path.join(out, "index.html"), page("/", "Live scores and sports news | World Sports", html.match(/name="description" content="([^"]*)"/)[1]));
if (site) {
  fs.writeFileSync(path.join(out, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map(u => `<url><loc>${site}${u}</loc></url>`).join("\n")}\n</urlset>\n`);
  fs.writeFileSync(path.join(out, "robots.txt"), `User-agent: *\nAllow: /\nSitemap: ${site}/sitemap.xml\n`);
}
console.log(`Built ${urls.length} pages${site ? ` for ${site}` : ""}`);
