// WORLD SPORTS - router, search and start-up.
window.App = {
  VIEWS: { home: "Live scores and sports news", live: "Live scores", news: "Sports news", sport: "", match: "Match", team: "Team", player: "Player", sports: "Top 100 sports", olympics: "Olympics", archive: "Historic matches", legends: "Legends", fantasy: "Team builder", trends: "Records and venues", about: "About and data sources" },

  route() {
    // Old addresses (#/sport/cricket) keep working.
    if (location.hash.startsWith("#/")) history.replaceState(null, "", location.hash.slice(1) === "/home" ? "/" : location.hash.slice(1));
    const [view, arg, league, id] = location.pathname.replace(/^\//, "").split("/").map(x => { try { return decodeURIComponent(x); } catch (e) { return ""; } });
    const v = view in this.VIEWS ? view : "home";
    this.currentView = v;
    document.querySelectorAll("[data-page]").forEach(el => el.classList.toggle("hidden", el.dataset.page !== (v === "player" ? "team" : v)));
    let title = this.VIEWS[v];
    if (v === "sport") { const id = arg in Main.HUBS ? arg : "football"; title = Main.nameOf(id); Main.openHub(id); }
    if (v === "match") Main.showMatch(arg || "");
    if (v === "team") Main.showTeam(arg, league, id);
    if (v === "player") Main.showPlayer(arg, league, id);
    if (v === "olympics") OlympicsHubEngine.loadMedals();
    document.title = `${title} | World Sports`;
    const here = v === "sport" ? `/sport/${arg}` : v === "home" ? "/" : `/${v}`;
    document.querySelectorAll("[data-nav]").forEach(a => { if (a.getAttribute("href") === here) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current"); });
    this.menu(false);
    if (v === "trends") AnalyticsEngine.initTrendsChart();
    if (this.last !== undefined && this.last !== location.pathname) window.scrollTo(0, 0);
    this.last = location.pathname;
    if (v === "live" || v === "sports") Main.need();
    if (v === "news") Main.allNews();
    const d = document.querySelector('meta[name="description"]'); if (d) d.content = v === "sport" ? `${title}: live scores, fixtures, results, rankings, history, champions and news.` : this.about;
    document.querySelectorAll("[data-sport]").forEach(a => { a.textContent = Main.nameOf(a.dataset.sport); });
    this.icons();
  },
  about: (document.querySelector('meta[name="description"]') || {}).content || "",
  go(path) { if (location.pathname !== path) history.pushState(null, "", path); this.route(); },
  switchView(v) { this.go(v === "home" ? "/" : `/${v}`); },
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
    Object.entries(Main.HUBS).forEach(([id, h]) => add(h.rank ? `#${h.rank}` : I18n.t("allSports"), Main.nameOf(id), h.name === Main.nameOf(id) ? h.body : h.name, `${h.name} ${h.body} ${id} ${h.category || ""}`, () => this.switchView(`sport/${id}`), 3));
    Main.matches().forEach(m => add(m.live ? I18n.t("live") : m.badge === "UPCOMING" ? I18n.t("upcoming") : I18n.t("result"), m.teams.length === 2 ? `${m.teams[0].name} vs ${m.teams[1].name}` : m.name, m.league, `${m.league} ${m.venue}`, () => Main.openMatch(m.id), m.live ? 1.5 : 0));
    (window.PLAYERS_DATABASE || []).forEach(p => add(I18n.t("legends"), p.name, `${p.role} · ${p.country}`, `${p.sport} ${p.role} ${p.bio}`, () => this.selectSearchResultPlayer(p.id), 2));
    (window.HISTORIC_MATCHES || []).forEach(m => add(I18n.t("history"), m.event, String(m.year), `${m.playerOfTheMatch} ${m.teams.team1.name} ${m.teams.team2.name} ${m.venue}`, () => ArchiveCenter.openMatchModal(m.id)));
    const b = window.WORLD_SPORTS_BACKUP || {};
    (b.olympicEditions || []).forEach(o => add(I18n.t("olympics"), `${o.city} ${o.year}`, o.highlights, `olympics ${o.champions || ""}`, () => this.switchView("olympics")));
    Main.articles().forEach(a => add(I18n.t("news"), a.title, "ESPN ↗", a.summary, () => window.open(a.link, "_blank", "noopener")));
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
        : `<p class="p-4 text-sm text-slate-300">${I18n.t("nothingFound")}: “${Main.esc(q)}”</p>`;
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
  closeAll() { ArchiveCenter.closeMatchModal(); this.closeSearch(); this.menu(false); },

  async init() {
    try { await I18n.init(); } catch (err) { console.warn("Language files could not load:", err); }
    ["Main", "OlympicsHubEngine", "ArchiveCenter", "PlayerStats", "TeamBuilder", "AnalyticsEngine"].forEach(n => {
      try { window[n].init(); } catch (err) { console.warn(`${n} could not start:`, err); }
    });
    this.setupSearch();
    if (I18n.lang !== "en") Main.setLanguage();
    document.getElementById("menu-btn").addEventListener("click", () => this.menu(document.getElementById("mobile-menu").classList.contains("hidden")));
    ["archive-match-modal"].forEach(id => document.getElementById(id).addEventListener("click", e => { if (e.target.id === id) this.closeAll(); }));
    window.addEventListener("popstate", () => this.route());
    window.addEventListener("hashchange", () => { if (location.hash.startsWith("#/")) this.route(); });
    document.addEventListener("click", e => {
      const a = e.target.closest('a[href^="/"]'); if (!a || a.target || e.ctrlKey || e.metaKey || e.shiftKey || e.button) return;
      e.preventDefault(); this.go(a.getAttribute("href"));
    });
    window.addEventListener("keydown", e => {
      if (e.key === "Escape") this.closeAll();
      else if (e.key === "/" && !/INPUT|SELECT|TEXTAREA/.test(e.target.tagName)) { e.preventDefault(); document.getElementById("global-search-input").focus(); }
    });
    this.route();
    if ("serviceWorker" in navigator && location.protocol === "https:") navigator.serviceWorker.register("/sw.js").catch(() => {});
  }
};
document.addEventListener("DOMContentLoaded", () => window.App.init());
