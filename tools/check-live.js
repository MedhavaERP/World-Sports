// Prints what every live source returns right now. Run before publishing: npm run check:live
import "../public/js/feeds.js";
const F = globalThis.WSFeeds;
const r = await F.loadScores([...F.SOURCES, ...F.LATER, ...Object.values(F.HUB_EXTRA).flat()]);
const by = {};
r.matches.forEach(m => { const k = by[m.hub] = by[m.hub] || { live: 0, upcoming: 0, results: 0 }; if (m.live) k.live++; else if (m.state === "pre") k.upcoming++; else k.results++; });
console.table(by);
console.log(`${new Set(r.matches.map(m => m.hub + m.league)).size} leagues, ${r.matches.length} matches`);
const n = await F.loadNews();
console.log(`News: ${n.articles.length} stories`);
const failed = [...r.failed, ...n.failed];
console.log(failed.length ? `NOT ANSWERING: ${JSON.stringify(failed)}` : "Every source answered.");
process.exitCode = failed.length ? 1 : 0;
