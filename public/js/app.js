// WORLD SPORTS - router, search and start-up.
window.App = {
  VIEWS: { home: "Live scores and sports news", live: "Live scores", news: "Sports news", sport: "", sports: "100 sports directory", olympics: "Olympics", archive: "Historic matches", legends: "Legends", fantasy: "Team builder", trends: "Records and venues", about: "About and data sources" },

  route() {
    const [view, arg] = location.hash.replace(/^#\/?/, "").split("/");
    const v = view in this.VIEWS ? view : "home";
    this.currentView = v;
    document.querySelectorAll("[data-page]").forEach(el => el.classList.toggle("hidden", el.dataset.page !== v));
    let title = this.VIEWS[v];
    if (v === "sport") { const id = arg in Main.HUBS ? arg : "football"; title = Main.HUBS[id].name; Main.openHub(id); }
    document.title = `${title} | World Sports`;
    const here = v === "sport" ? `#/sport/${arg}` : `#/${v}`;
    document.querySelectorAll("[data-nav]").forEach(a => { if (a.getAttribute("href") === here) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current"); });
    this.menu(false);
    if (v === "trends") AnalyticsEngine.initTrendsChart();
    if (this.lastHash !== undefined && this.lastHash !== location.hash) window.scrollTo(0, 0);
    this.lastHash = location.hash;
    this.icons();
  },
  switchView(v) { const h = `#/${v}`; if (location.hash === h) this.route(); else { location.hash = h; this.route(); } },
  menu(open) { const m = document.getElementById("mobile-menu"), b = document.getElementById("menu-btn"); m.classList.toggle("hidden", !open); b.setAttribute("aria-expanded", String(open)); },
  icons() { if (window.lucide) window.lucide.createIcons(); },
  toast(msg) {
    const t = document.getElementById("toast"); t.textContent = msg; t.classList.remove("hidden");
    clearTimeout(this.toastTimer); this.toastTimer = setTimeout(() => t.classList.add("hidden"), 3000);
  },

  // ---------- search ----------
  search(q) {
    const words = q.toLowerCase().split(/\s+/).filter(w => w && !["of", "in", "the", "a", "an", "and", "or", "vs", "v"].includes(w));
    if (!words.length) return [];
    // Score: every word must appear; a hit in the name counts far more than one in the description.
    const score = (name, body) => {
      const n = name.toLowerCase(), all = `${n} ${body}`.toLowerCase();
      if (!words.every(w => all.includes(w))) return 0;
      return words.reduce((s, w) => s + (n.split(/[^\p{L}\p{N}]+/u).includes(w) ? 6 : n.includes(w) ? 3 : 1), 0) / words.length;
    };
    const out = [], add = (kind, name, sub, body, go, bonus = 0) => { const s = score(name, body); if (s) out.push({ kind, name, sub, go, s: s + bonus }); };
    Object.entries(Main.HUBS).forEach(([id, h]) => add("Sport", h.name, "Matches, news and history", `${h.body} ${id}`, () => this.switchView(`sport/${id}`), 3));
    Main.matches().forEach(m => add(m.live ? m.badge : m.badge === "UPCOMING" ? "Upcoming" : "Result", m.teams.length === 2 ? `${m.teams[0].name} vs ${m.teams[1].name}` : m.name, m.league, `${m.league} ${m.venue}`, () => Main.openMatch(m.id), m.live ? 1.5 : 0));
    (window.PLAYERS_DATABASE || []).forEach(p => add("Legend", p.name, `${p.badge} · ${p.country}`, `${p.sport} ${p.role} ${p.bio}`, () => this.selectSearchResultPlayer(p.id), 2));
    (window.ALL_SPORTS_DIRECTORY || []).forEach(s => add("Sport guide", s.name, s.governingBody, `${s.category} ${(s.greatestAthletes || []).join(" ")} ${s.description}`, () => { this.switchView("sports"); SportsDirectoryEngine.openSportModal(s.id); }, 1));
    (window.HISTORIC_MATCHES || []).forEach(m => add("History", m.headline, `${m.year} · ${m.event}`, `${m.playerOfTheMatch} ${m.teams.team1.name} ${m.teams.team2.name} ${m.venue}`, () => ArchiveCenter.openMatchModal(m.id)));
    const b = window.WORLD_SPORTS_BACKUP || {};
    (b.searchKnowledgeGraph || []).forEach(k => add("Profile", k.title, k.type, `${k.description} ${(k.keywords || []).join(" ")}`, () => this.openKnowledgeModal(k)));
    (b.olympicEditions || []).forEach(o => add("Olympics", `${o.city} ${o.year}`, o.highlights, `olympics ${o.champions || ""}`, () => this.switchView("olympics")));
    Main.articles().forEach(a => add("News", a.title, "ESPN ↗", a.summary, () => window.open(a.link, "_blank", "noopener")));
    return out.sort((x, y) => y.s - x.s).slice(0, 12);
  },
  setupSearch() {
    const input = document.getElementById("global-search-input"), box = document.getElementById("live-search-dropdown"), clear = document.getElementById("search-clear-btn");
    let found = [];
    const close = () => { box.classList.add("hidden"); input.setAttribute("aria-expanded", "false"); };
    const pick = i => { const r = found[i]; if (!r) return; close(); input.blur(); r.go(); };
    const show = () => {
      const q = input.value.trim(); clear.classList.toggle("hidden", !q);
      if (!q) return close();
      found = this.search(q);
      box.innerHTML = found.length ? found.map((r, i) => `<button data-i="${i}" class="w-full text-left px-4 py-2.5 hover:bg-slate-800 focus:bg-slate-800 flex items-center justify-between gap-3 border-b border-slate-800 last:border-0"><span class="min-w-0"><span class="block font-semibold text-white text-sm truncate">${Main.esc(r.name)}</span><span class="block text-xs text-slate-400 truncate">${Main.esc(r.sub)}</span></span><span class="text-xs text-cyan-400 flex-shrink-0">${Main.esc(r.kind)}</span></button>`).join("")
        : `<p class="p-4 text-sm text-slate-300">Nothing found for “${Main.esc(q)}”. Try a sport, team or player name.</p>`;
      box.classList.remove("hidden"); input.setAttribute("aria-expanded", "true");
    };
    input.addEventListener("input", show); input.addEventListener("focus", show);
    input.addEventListener("keydown", e => { if (e.key === "Enter") pick(0); else if (e.key === "ArrowDown") { e.preventDefault(); const b = box.querySelector("button"); if (b) b.focus(); } });
    box.addEventListener("keydown", e => { const n = e.key === "ArrowDown" ? "nextElementSibling" : e.key === "ArrowUp" ? "previousElementSibling" : ""; if (n && document.activeElement[n]) { e.preventDefault(); document.activeElement[n].focus(); } });
    box.addEventListener("click", e => { const b = e.target.closest("[data-i]"); if (b) pick(Number(b.dataset.i)); });
    clear.addEventListener("click", () => { input.value = ""; show(); input.focus(); });
    document.addEventListener("click", e => { if (!input.contains(e.target) && !box.contains(e.target)) close(); });
    this.closeSearch = close;
  },
  selectSearchResultPlayer(id) { this.switchView("legends"); PlayerStats.setComparisonLeft(id); },
  openKnowledgeModal(k) {
    const e = Main.esc;
    document.getElementById("sport-detail-modal-container").innerHTML = `<div class="panel relative max-w-3xl w-full p-6 sm:p-8 text-white">
      <button onclick="SportsDirectoryEngine.closeSportModal()" aria-label="Close" class="arrow absolute top-4 right-4">✕</button>
      <p class="text-sm text-cyan-400">${e(k.badge)}</p><h2 class="text-2xl font-bold font-display mt-1 pr-10">${e(k.title)}</h2><p class="text-sm text-amber-400 mt-2">${e(k.stats)}</p>
      <p class="text-slate-300 leading-relaxed mt-4">${e(k.description)}</p><a href="${e(k.linkUrl)}" target="_blank" rel="noopener noreferrer" class="btn mt-6 inline-block">Official page ↗</a></div>`;
    document.getElementById("sport-detail-modal").classList.replace("hidden", "flex");
  },
  closeAll() { Main.closeMatch(); SportsDirectoryEngine.closeSportModal(); ArchiveCenter.closeMatchModal(); this.closeSearch(); this.menu(false); },

  init() {
    ["Main", "SportsDirectoryEngine", "OlympicsHubEngine", "ArchiveCenter", "PlayerStats", "TeamBuilder", "AnalyticsEngine"].forEach(n => {
      try { window[n].init(); } catch (err) { console.warn(`${n} could not start:`, err); }
    });
    this.setupSearch();
    document.getElementById("menu-btn").addEventListener("click", () => this.menu(document.getElementById("mobile-menu").classList.contains("hidden")));
    ["sport-detail-modal", "archive-match-modal"].forEach(id => document.getElementById(id).addEventListener("click", e => { if (e.target.id === id) this.closeAll(); }));
    window.addEventListener("hashchange", () => this.route());
    window.addEventListener("keydown", e => {
      if (e.key === "Escape") this.closeAll();
      else if (e.key === "/" && !/INPUT|SELECT|TEXTAREA/.test(e.target.tagName)) { e.preventDefault(); document.getElementById("global-search-input").focus(); }
    });
    this.route();
    if ("serviceWorker" in navigator && location.protocol === "https:") navigator.serviceWorker.register("/sw.js").catch(() => {});
  }
};
document.addEventListener("DOMContentLoaded", () => window.App.init());
