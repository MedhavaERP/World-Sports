// WORLD SPORTS - live reference text and tables from Wikipedia (CC BY-SA). Always shown with a link to the source.
(function (root) {
  const DAY = 864e5, mem = new Map();
  const text = el => (el ? el.textContent : "").replace(/\[[^\]]{1,12}\]/g, "").replace(/\s+/g, " ").trim();
  const pageUrl = (title, lang = "en") => `https://${lang}.wikipedia.org/wiki/${encodeURIComponent(title.replace(/ /g, "_"))}`;
  const api = (lang, q) => `https://${lang}.wikipedia.org/w/api.php?format=json&formatversion=2&origin=*&redirects=1&${new URLSearchParams(q)}`;

  // One request at a time, waiting when Wikipedia asks us to.
  let chain = Promise.resolve();
  function getJson(url) {
    if (mem.has(url)) return mem.get(url);
    const run = async () => {
      for (let n = 0; n < 3; n++) {
        const ctl = new AbortController(), t = setTimeout(() => ctl.abort(), 15000);
        try {
          const r = await fetch(url, { signal: ctl.signal });
          if (r.ok) return await r.json();
          if (r.status !== 429 || n === 2) throw new Error(`HTTP ${r.status}`);
          await new Promise(k => setTimeout(k, Math.min(20, Number(r.headers.get("retry-after")) || 5) * 1000));
        } finally { clearTimeout(t); }
      }
    };
    const p = (chain = chain.then(run, run)); mem.set(url, p); p.catch(() => mem.delete(url));
    return p;
  }

  // The article's opening and its history section, in the visitor's language when that article exists.
  async function article(title, lang = "en") {
    let use = "en", name = title;
    if (lang !== "en") {
      const d = await getJson(api("en", { action: "query", prop: "langlinks", lllang: lang, titles: title }));
      const l = d.query.pages[0].langlinks; if (l && l[0]) { use = lang; name = l[0].title; }
    }
    const d = await getJson(api(use, { action: "query", prop: "extracts|revisions", explaintext: 1, exsectionformat: "wiki", rvprop: "timestamp", titles: name }));
    const p = d.query.pages[0]; if (!p || p.missing || !p.extract) return null;
    return { title: p.title, lang: use, url: pageUrl(p.title, use), edited: p.revisions && p.revisions[0].timestamp, ...split(p.extract) };
  }
  const HISTORY = /^(history|origins?|early history|इतिहास|ইতিহাস|इतिहास|చరిత్ర|வரலாறு|ઇતિહાસ|تاریخ|ಇತಿಹಾಸ|ചരിത്രം|ਇਤਿਹਾਸ|ଇତିହାସ|ইতিহাস|historia|história|histoire|geschichte|storia|تاريخ|التاريخ|история|tarihçe|tarihi|歴史|역사|sejarah)/i;
  function split(t) {
    const parts = t.split(/\n(?===)/), intro = parts[0].trim(); let history = "";
    const i = parts.findIndex(s => HISTORY.test(((s.match(/^==\s*([^=]+?)\s*==\n/) || [])[1] || "")));
    if (i > 0) { history = parts[i].replace(/^==.*==\n?/, ""); for (let k = i + 1; k < parts.length && /^===/.test(parts[k]) && history.length < 2600; k++) history += "\n" + parts[k].replace(/^=+.*=+\n?/, ""); }
    return { intro: cut(intro, 1500), history: cut(history, 2600) };
  }
  function cut(s, n) {
    s = s.replace(/\n{2,}/g, "\n").trim(); if (s.length <= n) return s;
    const c = s.slice(0, n), e = Math.max(c.lastIndexOf(". "), c.lastIndexOf("।"), c.lastIndexOf("。"), c.lastIndexOf("\n")); return c.slice(0, e > n / 2 ? e + 1 : n) + " …";
  }

  // Reads plain text out of an article's data tables. No outside HTML ever reaches our page.
  function readTables(html, want, max = 4) {
    const doc = new DOMParser().parseFromString(html, "text/html"), out = [];
    doc.querySelectorAll("style,script,sup.reference,.mw-editsection,.noprint,.sortkey,[style*='display:none']").forEach(e => e.remove());
    for (const t of doc.querySelectorAll("table")) {
      if (t.closest(".navbox,.sidebar,.metadata,.ambox") || t.parentElement.closest("table") && !t.classList.contains("wikitable")) continue;
      if (!t.classList.contains("wikitable") && !t.classList.contains("sortable")) continue;
      const grid = [], head = [];
      [...t.rows].forEach((tr, y) => { grid[y] = grid[y] || []; let x = 0;
        [...tr.cells].forEach(c => { while (grid[y][x] !== undefined) x++; const w = Math.min(c.colSpan || 1, 12), h = Math.min(c.rowSpan || 1, t.rows.length - y), v = text(c).slice(0, 90); for (let j = 0; j < h; j++) { grid[y + j] = grid[y + j] || []; for (let i = 0; i < w; i++) grid[y + j][x + i] = i && w > 1 && !tr.querySelector("td") ? v : i ? "" : v; } x += w; });
        if (!tr.querySelector("td")) head.push(y); });
      const hy = head.filter(y => y < 4).pop(); if (hy === undefined) continue;
      const cols = grid[hy].map((h, i) => ({ h: h || (grid[0][i] || ""), i })).filter(c => c.h && !/^(ref|refs|notes?|references?|change|trend|map|logo|image|photo)\.?$/i.test(c.h)).slice(0, 6);
      const rows = grid.filter((r, y) => y > hy && !head.includes(y)).map(r => cols.map(c => r[c.i] || "")).filter(r => r.filter(Boolean).length >= 2 && new Set(r).size > 1);
      if (cols.length < 2 || rows.length < 3) continue;
      let el = t, cap = text(t.caption) || (hy > 0 && new Set(grid[0]).size === 1 ? grid[0][0] : ""); while (!cap && el) { el = el.previousElementSibling || el.parentElement; if (!el || el === doc.body) break; if (/^H[2-5]$/.test(el.tagName)) cap = text(el); else if (el.querySelector) { const hs = el.classList.contains("mw-heading") && el.querySelector("h2,h3,h4"); if (hs) cap = text(hs); } }
      out.push({ caption: cap.slice(0, 110), head: cols.map(c => c.h.slice(0, 40)), rows });
    }
    const ranked = want === "rank" ? out.filter(t => t.head.some(h => /^(rank|pos\.?|position|no\.?|#|current rank)/i.test(h))) : out;
    return (ranked.length ? ranked : out).sort((a, b) => score(b, want) - score(a, want)).slice(0, max);
  }
  function score(t, want) {
    const c = `${t.caption} ${t.head.join(" ")}`.toLowerCase(); let s = Math.min(t.rows.length, 30) / 10;
    if (want === "rank" ? /rank|top 20|top 10|points|current/.test(c) : /champion|winner|final|medal|record|titles|results|gold/.test(c)) s += 6;
    if (/criteria|method|formula|multiplier|format|broadcast|qualification|sponsor|weight/.test(c)) s -= 8;
    return s;
  }
  async function tables(title, want) {
    const d = await getJson(api("en", { action: "parse", prop: "text|revid", page: title }));
    if (!d.parse) return null;
    return { title: d.parse.title, url: pageUrl(d.parse.title), tables: readTables(d.parse.text, want) };
  }

  // Names of the sports in another language, taken from the article titles in that language. Kept for a week.
  async function names(titles, lang) {
    if (lang === "en") return {};
    const key = `ws-names-${lang}`; try { const c = JSON.parse(localStorage.getItem(key)); if (c && Date.now() - c.at < 7 * DAY) return c.map; } catch (e) { /* no saved copy */ }
    const map = {};
    for (let i = 0; i < titles.length; i += 50) {
      const d = await getJson(api("en", { action: "query", prop: "langlinks", lllang: lang, lllimit: 500, titles: titles.slice(i, i + 50).join("|") }));
      const back = {}; [...(d.query.normalized || []), ...(d.query.redirects || [])].forEach(r => { back[r.to] = [...(back[r.to] || []), r.from]; });
      d.query.pages.forEach(p => { if (p.langlinks && p.langlinks[0]) [p.title, ...(back[p.title] || [])].forEach(t => { map[t] = p.langlinks[0].title.replace(/\s*\(.*\)$/, ""); }); });
    }
    try { localStorage.setItem(key, JSON.stringify({ at: Date.now(), map })); } catch (e) { /* storage is full or off */ }
    return map;
  }
  root.Wiki = { article, tables, names, readTables, split, pageUrl };
})(globalThis);
