// WORLD SPORTS - home page, live scores, news and sport pages. All match data comes from feeds.js.
(function () {
  const F = window.WSFeeds;
  const $ = id => document.getElementById(id);
  const esc = v => String(v === undefined || v === null ? "" : v).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  const HUBS = {
    football: { name: "Football", body: "FIFA", links: [["FIFA", "https://www.fifa.com"], ["UEFA", "https://www.uefa.com"], ["Premier League", "https://www.premierleague.com"], ["AIFF (India)", "https://www.the-aiff.com"]], archive: "football", legends: "football" },
    cricket: { name: "Cricket", body: "ICC", links: [["ICC", "https://www.icc-cricket.com"], ["BCCI", "https://www.bcci.tv"], ["IPL", "https://www.iplt20.com"]], archive: "cricket", legends: "cricket" },
    basketball: { name: "Basketball", body: "FIBA / NBA", links: [["NBA", "https://www.nba.com"], ["WNBA", "https://www.wnba.com"], ["FIBA", "https://www.fiba.basketball"]], archive: "basketball", legends: "basketball" },
    tennis: { name: "Tennis", body: "ITF / ATP / WTA", links: [["ATP Tour", "https://www.atptour.com"], ["WTA", "https://www.wtatennis.com"], ["ITF", "https://www.itftennis.com"]], archive: "tennis", legends: "tennis" },
    f1: { name: "Formula 1", body: "FIA", links: [["Formula 1", "https://www.formula1.com"], ["FIA", "https://www.fia.com"]], archive: "f1", legends: "f1" },
    nfl: { name: "American Football", body: "NFL", links: [["NFL", "https://www.nfl.com"]] },
    icehockey: { name: "Ice Hockey", body: "IIHF / NHL", links: [["NHL", "https://www.nhl.com"], ["IIHF", "https://www.iihf.com"]] },
    baseball: { name: "Baseball", body: "WBSC / MLB", links: [["MLB", "https://www.mlb.com"], ["WBSC", "https://www.wbsc.org"]] },
    rugby: { name: "Rugby", body: "World Rugby", links: [["World Rugby", "https://www.world.rugby"]] },
    mma: { name: "MMA", body: "UFC / PFL", links: [["UFC", "https://www.ufc.com"]] },
    golf: { name: "Golf", body: "PGA Tour / IGF", links: [["PGA Tour", "https://www.pgatour.com"], ["IGF", "https://www.igfgolf.org"]] },
    afl: { name: "Australian Football", body: "AFL", links: [["AFL", "https://www.afl.com.au"]] },
    motorsport: { name: "NASCAR & IndyCar", body: "NASCAR / IndyCar", links: [["NASCAR", "https://www.nascar.com"], ["IndyCar", "https://www.indycar.com"]] },
    volleyball: { name: "Volleyball", body: "FIVB", links: [["Volleyball World", "https://en.volleyballworld.com"], ["FIVB", "https://www.fivb.com"]] },
    lacrosse: { name: "Lacrosse", body: "World Lacrosse", links: [["World Lacrosse", "https://worldlacrosse.sport"]] },
    kabaddi: { name: "Kabaddi", body: "IKF / Pro Kabaddi", links: [["Pro Kabaddi League", "https://www.prokabaddi.com"]] },
    handball: { name: "Handball", body: "IHF", links: [["IHF", "https://www.ihf.info"]] },
    tabletennis: { name: "Table Tennis", body: "ITTF", links: [["ITTF", "https://www.ittf.com"], ["World Table Tennis", "https://www.worldtabletennis.com"]] },
    snooker: { name: "Snooker", body: "WPBSA", links: [["World Snooker Tour", "https://www.wst.tv"]] },
    darts: { name: "Darts", body: "PDC / WDF", links: [["PDC", "https://www.pdc.tv"]] },
    hockey: { name: "Field Hockey", body: "FIH", links: [["FIH", "https://www.fih.hockey"], ["Hockey India", "https://www.hockeyindia.org"]], archive: "hockey", legends: "hockey" },
    badminton: { name: "Badminton", body: "BWF", links: [["BWF", "https://www.bwfbadminton.com"]] }
  };

  const S = { scores: null, extra: {}, news: null, error: false, newsError: false, sport: "all", status: "all", liveSport: "all", liveStatus: "live", liveShown: 30, newsSport: "all", hub: "football", hubTab: "matches", slide: 0, loading: false };

  // ---------- helpers ----------
  const when = iso => {
    const d = new Date(iso);
    if (!iso || isNaN(d)) return "Date to be confirmed";
    return d.toLocaleString(undefined, { weekday: "short", day: "numeric", month: "short", hour: "2-digit", minute: "2-digit", timeZoneName: "short" });
  };
  const whenOf = m => m.timeTBD ? new Date(m.start).toLocaleDateString(undefined, { weekday: "short", day: "numeric", month: "short" }) + " · time to be confirmed" : when(m.start);
  const dayOf = m => m.start ? new Date(m.start).toLocaleDateString(undefined, { day: "numeric", month: "short", year: "numeric" }) : "";
  const ago = iso => {
    const min = Math.max(0, Math.round((Date.now() - Date.parse(iso)) / 6e4));
    if (isNaN(min)) return "";
    return min < 1 ? "just now" : min < 60 ? `${min} min ago` : min < 1440 ? `${Math.floor(min / 60)} h ago` : `${Math.floor(min / 1440)} d ago`;
  };
  const RECENT = 14 * 864e5;
  const allMatches = () => {
    const seen = new Set();
    return F.sortMatches([...((S.scores && S.scores.matches) || []), ...Object.values(S.extra).flat()].filter(m => !seen.has(m.id) && seen.add(m.id)));
  };
  const current = () => allMatches().filter(m => m.live || Math.abs(Date.now() - Date.parse(m.start)) < RECENT);
  const filterMatches = (list, sport, status) => list.filter(m => (sport === "all" || m.hub === sport) &&
    (status === "all" || (status === "live" && m.live) || (status === "pre" && m.state === "pre") || (status === "post" && m.state === "post")));
  const tones = { live: "badge badge-live", break: "badge badge-break", pre: "badge badge-pre", post: "badge badge-post", off: "badge badge-post" };
  const initials = t => (t.name || "?").split(/\s+/).filter(w => /^[\p{L}\p{N}]/u.test(w)).map(w => w[0]).join("").slice(0, 2).toUpperCase() || "?";
  const logo = (t, cls = "w-7 h-7") => t.logo
    ? `<img src="${esc(t.logo)}" alt="" loading="lazy" class="${cls} object-contain flex-shrink-0" data-fallback="${esc(initials(t))}">`
    : `<span class="mono-mark ${cls} text-[11px]" aria-hidden="true">${esc(initials(t))}</span>`;
  const MARK = `<svg viewBox="0 0 512 512" aria-hidden="true"><use href="#ws-mark"/></svg>`;
  // Team colours come from the feed. They are darkened until white text is readable on them (contrast 5:1).
  function shade(c, base) {
    if (!c) return base;
    let v = [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16));
    const lum = a => { const [r, g, b] = a.map(x => { x /= 255; return x <= .03928 ? x / 12.92 : ((x + .055) / 1.055) ** 2.4; }); return .2126 * r + .7152 * g + .0722 * b; };
    while (1.05 / (lum(v) + .05) < 5) v = v.map(x => Math.floor(x * .92));
    return `rgb(${v.join()})`;
  }
  const far = (a, b) => { const n = c => (c.match(/\d+/g) || []).map(Number), [x, y] = [n(a), n(b)]; return x.length < 3 || y.length < 3 || Math.hypot(...x.map((v, i) => v - y[i])) > 70; };
  const empty = (title, sub = "") => `<div class="panel p-8 text-center w-full col-span-full"><p class="text-base font-semibold text-white">${esc(title)}</p>${sub ? `<p class="text-sm text-slate-400 mt-1.5">${sub}</p>` : ""}</div>`;
  const skeleton = n => Array.from({ length: n }, () => `<div class="panel h-36 animate-pulse"></div>`).join("");
  const pill = (attrs, label, on) => `<button ${attrs} aria-pressed="${on}" class="pill ${on ? "pill-on" : ""}">${label}</button>`;
  const errorBox = () => empty("Scores could not be loaded right now", `The score feed did not answer. No old or sample scores are shown in its place. <button data-act="retry" class="text-cyan-400 underline">Try again</button>`);

  // ---------- match card ----------
  function matchCard(m) {
    const name = m.teams.length === 2 ? `${m.teams[0].name} v ${m.teams[1].name}` : m.name;
    const foot = m.state === "pre" ? whenOf(m) : [m.teams.length > 2 ? m.name : "", m.state === "post" ? dayOf(m) : "", m.detail].filter(Boolean).join(" · ");
    return `<article class="panel panel-hover match">
      <div class="flex items-center justify-between gap-3"><span class="text-[.8125rem] text-slate-400 truncate">${esc(m.league)}</span><span class="${tones[m.tone]}">${esc(nice(m.badge))}</span></div>
      <div class="space-y-2">${m.teams.length ? m.teams.map(t => `<div class="flex items-center justify-between gap-3"><span class="flex items-center gap-2.5 min-w-0">${logo(t)}<span class="truncate font-semibold ${t.winner || m.state !== "post" ? "text-white" : "text-slate-300"}">${esc(t.name)}</span></span><span class="num font-bold text-right ${t.score.length > 7 ? "text-sm" : "text-lg leading-none"} ${t.winner || m.state !== "post" ? "text-white" : "text-slate-400"}">${esc(t.score)}</span></div>`).join("") : `<p class="font-semibold text-white">${esc(m.name)}</p>`}</div>
      <p class="text-[.8125rem] text-slate-400 line-clamp-2 mt-auto">${esc(foot)}${m.title ? ` · ${esc(m.title)}` : ""}</p>
      <button data-act="match" data-id="${esc(m.id)}" class="hit" aria-label="${esc(name)}: match details"></button>
    </article>`;
  }
  const nice = b => b === "LIVE" ? "Live" : b.charAt(0) + b.slice(1).toLowerCase();

  // ---------- score rail ----------
  function renderRail() {
    const list = current().filter(m => m.teams.length === 2).slice(0, 30);
    const short = t => t.short && t.short.length <= 4 ? t.short : t.name;
    $("rail").innerHTML = list.length ? list.map(m => `<button data-act="match" data-id="${esc(m.id)}"><span class="s block ${m.tone === "live" ? "on" : ""}">${esc(m.tone === "live" ? m.detail || "Live" : m.state === "pre" ? (m.timeTBD ? dayOf(m) : new Date(m.start).toLocaleString(undefined, { weekday: "short", hour: "2-digit", minute: "2-digit" })) : nice(m.badge))}</span>${m.teams.map(t => `<span class="r"><span class="truncate">${esc(short(t))}</span><span>${esc(t.score.split(" ")[0])}</span></span>`).join("")}</button>`).join("")
      : `<p class="px-5 self-center text-sm text-slate-400">${S.scores ? "No matches in the feed right now" : S.error ? "Scores are not available right now" : "Loading scores…"}</p>`;
  }

  // ---------- home ----------
  function heroMatches() {
    const picked = [], hubs = new Set();
    for (const m of current().filter(m => m.teams.length === 2 && (m.live || m.state === "pre"))) if (picked.length < 5 && !hubs.has(m.hub)) { picked.push(m); hubs.add(m.hub); }
    return picked;
  }
  function renderHero() {
    const box = $("hero"); if (!box) return;
    const list = heroMatches();
    if (!list.length) {
      box.innerHTML = `<div class="wrap m-auto py-16"><p class="h-section">${S.scores ? "No live or upcoming matches in the feed" : S.error ? "Scores are not available right now" : "Loading today’s matches…"}</p><p class="text-slate-300 mt-4">Only matches confirmed by the score feed appear here.</p></div>`;
      return;
    }
    S.slide = (S.slide + list.length) % list.length;
    const m = list[S.slide], [h, a] = m.teams;
    const ca = shade(h.color, "rgb(6,64,47)"); let cb = shade(a.color, "rgb(12,42,32)"); if (!far(ca, cb)) cb = "rgb(16,24,21)";
    box.style.setProperty("--a", ca); box.style.setProperty("--b", cb);
    const side = (t, r) => { const [, main, rest] = t.score.match(/^(\S+)\s*(.*)$/) || [0, "", ""]; return `<div class="side ${r}">${logo(t, "crest")}<p class="team">${esc(t.name)}</p>${m.state === "pre" ? "" : `<p class="big ${main.length > 3 ? "long" : ""}">${esc(main || "–")}</p>${rest ? `<p class="font-semibold">${esc(rest)}</p>` : ""}`}</div>`; };
    box.innerHTML = `${h.logo ? `<img class="ghost l" src="${esc(h.logo)}" alt="" onerror="this.remove()">` : ""}${a.logo ? `<img class="ghost r" src="${esc(a.logo)}" alt="" onerror="this.remove()">` : ""}
      <div class="wrap pt-7 flex items-center gap-3 flex-wrap"><span class="${tones[m.tone]} !text-sm">${esc(nice(m.badge))}</span><p class="font-semibold">${esc(m.league)}</p></div>
      <div class="wrap grid grid-cols-2 gap-6 my-auto py-8">${side(h, "")}${side(a, "r")}</div>
      <div class="wrap pb-6 flex items-end justify-between gap-5 flex-wrap"><p class="font-medium max-w-xl">${esc(m.state === "pre" ? whenOf(m) : m.detail)}${m.venue ? `<br><span class="opacity-80">${esc(m.venue)}</span>` : ""}</p><button data-act="match" data-id="${esc(m.id)}" class="btn">Match details</button></div>
      ${list.length > 1 ? `<div class="wrap"><div class="hero-tabs no-scrollbar">${list.map((x, i) => `<button data-act="slide-to" data-n="${i}" aria-pressed="${i === S.slide}">${esc(HUBS[x.hub].name)}<br><span class="opacity-80 font-normal">${esc(x.teams.map(t => t.short && t.short.length < 14 ? t.short : t.name).join(" v "))}</span></button>`).join("")}</div></div>` : ""}`;
    if (!S.heroShown) { S.heroShown = true; setTimeout(() => box.classList.remove("first"), 900); }
  }

  const statusTabs = (key, cur, list, sport) => [["live", "Live"], ["pre", "Upcoming"], ["post", "Results"], ["all", "All"]]
    .map(([id, l]) => pill(`data-act="${key}" data-v="${id}"`, `${l} <span class="opacity-75">${filterMatches(list, sport, id).length}</span>`, cur === id)).join("");
  const sportTabs = (key, cur, list) => {
    const have = Object.keys(HUBS).filter(h => list.some(m => m.hub === h));
    return pill(`data-act="${key}" data-v="all"`, "All sports", cur === "all") + have.map(h => pill(`data-act="${key}" data-v="${h}"`, `${HUBS[h].name}`, cur === h)).join("");
  };
  const noneText = (sport, status) => [
    `No ${status === "live" ? "live" : status === "pre" ? "upcoming" : status === "post" ? "finished" : ""} matches right now`.replace("  ", " "),
    `${sport === "all" ? "The feed" : esc(HUBS[sport].name) + " feed"} has nothing in this list at the moment.`];
  const updated = () => S.scores ? `Scores from ESPN, updated ${new Date(S.scores.updatedAt).toLocaleTimeString()}${S.stale ? " · last refresh failed, showing the earlier update" : ""}${S.scores.failed.length ? ` · not answering: ${esc([...new Set(S.scores.failed.map(f => HUBS[f.hub].name))].join(", "))}` : ""}` : "";

  function renderStrip() {
    const list = current();
    $("home-sports").innerHTML = sportTabs("home-sport", S.sport, list);
    $("home-status").innerHTML = statusTabs("home-status", S.status, list, S.sport);
    $("home-updated").textContent = updated();
    const show = filterMatches(list, S.sport, S.status);
    $("home-strip").innerHTML = !S.scores ? (S.error ? errorBox() : skeleton(8)) : show.length ? show.slice(0, 12).map(m => matchCard(m)).join("") : empty(...noneText(S.sport, S.status));
  }

  const newsImg = a => a.image ? `<img src="${esc(a.image)}" alt="" loading="lazy" class="pic" data-fallback="mark">` : `<div class="pic mark">${MARK}</div>`;
  function newsCard(a, o = {}) {
    return `<a href="${esc(a.link)}" target="_blank" rel="noopener noreferrer" class="story block ${o.dark ? "on-dark" : ""} ${o.cls || ""}">${o.text ? "" : newsImg(a)}
      <p class="kick ${o.dark ? "on-dark" : ""} ${o.text ? "" : "mt-3"}">${esc(HUBS[a.hub].name)}</p><h3 class="mt-1 ${o.size || "text-lg"}">${esc(a.title)}</h3>
      ${o.summary && a.summary ? `<p class="mt-2.5 text-[1.0625rem] leading-relaxed opacity-80">${esc(a.summary)}</p>` : ""}<p class="meta mt-2">${esc(ago(a.date))} · ESPN${!o.text && a.image && a.credit ? ` · Photo: ${esc(a.credit)}` : ""}</p></a>`;
  }
  // Mixes sports so one busy sport does not fill the home page.
  function mixedNews(n) {
    const by = {}; ((S.news && S.news.articles) || []).forEach(a => (by[a.hub] = by[a.hub] || []).push(a));
    const out = []; const order = ["cricket", "football", "f1", "basketball", "tennis", "nfl", "golf", "rugby", "icehockey", "mma", "baseball"];
    for (let i = 0; out.length < n && i < 12; i++) order.forEach(h => by[h] && by[h][i] && out.length < n && out.push(by[h][i]));
    return out;
  }
  const newsMsg = () => S.newsError ? empty("News could not be loaded right now", `<button data-act="retry-news" class="text-cyan-400 underline">Try again</button>`) : S.news ? empty("No news in this list right now") : `<div class="panel h-44 animate-pulse"></div>`;
  function renderHomeNews() {
    const list = mixedNews(11), box = $("home-news");
    if (!list.length) { box.innerHTML = `<p class="lg:col-span-12">${S.newsError ? "News could not be loaded right now." : "Loading news…"}</p>`; return; }
    // Lead with a story that has a picture.
    const i = Math.max(0, list.findIndex(a => a.image && a.hub !== "cricket")); const lead = list.splice(i, 1)[0];
    box.innerHTML = newsCard(lead, { cls: "lg:col-span-7", size: "text-3xl sm:text-5xl font-display !leading-[1.02]", summary: true }) +
      `<div class="lg:col-span-5 divide-y divide-[#0b1f18]/15 border-y border-[#0b1f18]/15 self-start">${list.slice(3, 9).map(a => newsCard(a, { text: true, cls: "py-3.5" })).join("")}</div>` +
      `<div class="lg:col-span-12 grid sm:grid-cols-3 gap-8">${list.slice(0, 3).map(a => newsCard(a, { size: "text-xl" })).join("")}</div>`;
  }
  function renderCategories() {
    const list = current();
    $("home-categories").innerHTML = Object.entries(HUBS).map(([id, h]) => { const ms = list.filter(m => m.hub === id), live = ms.filter(m => m.live).length; return `<a href="#/sport/${id}">${esc(h.name)}<small class="${live ? "on" : ""}">${live ? `${live} live` : ms.length ? `${ms.length} ${ms.length === 1 ? "match" : "matches"}` : ""}</small></a>`; }).join("") + `<a href="#/olympics">Olympics<small></small></a><a href="#/sports">100 sports guide<small></small></a>`;
  }

  // ---------- live page ----------
  function renderLive() {
    const list = current();
    $("live-sports").innerHTML = sportTabs("live-sport", S.liveSport, list);
    $("live-status").innerHTML = statusTabs("live-status", S.liveStatus, list, S.liveSport);
    $("live-updated").textContent = updated();
    const show = filterMatches(list, S.liveSport, S.liveStatus);
    const groups = new Map();
    show.slice(0, S.liveShown).forEach(m => { const k = S.liveStatus === "live" ? "" : m.league; groups.set(k, [...(groups.get(k) || []), m]); });
    $("live-list").innerHTML = !S.scores ? (S.error ? errorBox() : skeleton(3)) : !show.length ? empty(...noneText(S.liveSport, S.liveStatus)) :
      [...groups].map(([k, ms]) => `<section>${k ? `<h2 class="text-xl font-bold mb-4">${esc(k)}</h2>` : ""}<div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">${ms.map(m => matchCard(m)).join("")}</div></section>`).join("") +
      (show.length > S.liveShown ? `<button data-act="more" class="btn mx-auto block">Show more (${show.length - S.liveShown} left)</button>` : "");
  }

  // ---------- news page ----------
  function renderNews() {
    const arts = (S.news && S.news.articles) || [];
    $("news-sports").innerHTML = pill(`data-act="news-sport" data-v="all"`, "All sports", S.newsSport === "all") + Object.keys(F.NEWS).filter(h => arts.some(a => a.hub === h)).map(h => pill(`data-act="news-sport" data-v="${h}"`, `${HUBS[h].name}`, S.newsSport === h)).join("");
    const show = arts.filter(a => S.newsSport === "all" || a.hub === S.newsSport);
    $("news-list").innerHTML = show.length ? show.map(a => newsCard(a, { dark: true })).join("") : newsMsg();
  }

  // ---------- sport page ----------
  const B = () => window.WORLD_SPORTS_BACKUP || {};
  function rolls(hub) {
    if (hub === "football") return [["FIFA World Cup finals", ["Year", "Winner", "Runner-up", "Score"], (B().worldCupFootball || []).map(r => [r.year, r.winner, r.runnerUp, r.score])]];
    if (hub === "cricket") return [["ICC men's World Cup finals", ["Year", "Event", "Winner", "Runner-up", "Result"], (B().cricketWorldCups || []).map(r => [r.year, r.format, r.winner, r.runnerUp, r.score])]];
    if (hub === "kabaddi") return [["Pro Kabaddi League finals", ["Season", "Champion", "Runner-up", "Score"], (B().proKabaddiChampions || []).map(r => [r.season, r.champion, r.runnerUp, r.score])]];
    return [];
  }
  const tableHtml = (head, rows, firstLogo) => `<div class="overflow-x-auto panel"><table class="w-full text-sm"><thead><tr class="text-left text-slate-400 border-b border-slate-800">${head.map((h, i) => `<th class="px-3 py-2.5 font-semibold ${firstLogo && i > 1 ? "text-right" : ""}">${esc(h)}</th>`).join("")}</tr></thead><tbody>${rows.map(r => `<tr class="border-b border-slate-800/60 last:border-0">${r.map((c, i) => `<td class="px-3 py-2.5 ${firstLogo && i > 1 ? "text-right font-mono" : i === 1 ? "font-semibold text-white" : "text-slate-300"}">${c && c.html !== undefined ? c.html : esc(c)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
  const hubHistory = h => (window.HISTORIC_MATCHES || []).filter(m => HUBS[h].archive && (m.sport === HUBS[h].archive || (h === "hockey" && m.id === "hist-1928-hockey")));
  const hubLegends = h => (window.PLAYERS_DATABASE || []).filter(p => HUBS[h].legends && p.sport === HUBS[h].legends);
  function hubTabs(h) {
    return [["matches", "Matches"], F.NEWS[h] && ["news", "News"], F.TABLES[h] && ["table", "Points table"], (rolls(h).length || hubHistory(h).length) && ["history", "History"], hubLegends(h).length && ["legends", "Legends"], ["links", "Official links"]].filter(Boolean);
  }
  function renderHub() {
    const h = S.hub, hub = HUBS[h], tabs = hubTabs(h);
    if (!tabs.some(t => t[0] === S.hubTab)) S.hubTab = "matches";
    $("hub-title").textContent = `${hub.name}`;
    $("hub-sub").textContent = `Governing body: ${hub.body}`;
    $("hub-tabs").innerHTML = tabs.map(([id, l]) => pill(`data-act="hub-tab" data-v="${id}"`, l, S.hubTab === id)).join("");
    const box = $("hub-content");
    if (S.hubTab === "matches") {
      const list = allMatches().filter(m => m.hub === h);
      const onlyDb = !F.SOURCES.some(x => x.hub === h);
      box.innerHTML = onlyDb && !list.length ? (S.extraBusy === h ? skeleton(3) : empty(`No ${hub.name.toLowerCase()} match is listed for today or tomorrow`, `We do not show made-up matches. For official fixtures and scores see ${hub.links.map(l => `<a class="text-cyan-400 underline" href="${esc(l[1])}" target="_blank" rel="noopener noreferrer">${esc(l[0])}</a>`).join(" or ")}.`))
        : !S.scores ? (S.error ? errorBox() : skeleton(3)) : list.length ? `<div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">${list.slice(0, 60).map(m => matchCard(m)).join("")}</div>` : empty(...noneText(h, "all"));
    } else if (S.hubTab === "news") {
      const list = ((S.news && S.news.articles) || []).filter(a => a.hub === h);
      box.innerHTML = list.length ? `<div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-7 gap-y-10">${list.map(a => newsCard(a, { dark: true })).join("")}</div>` : newsMsg();
    } else if (S.hubTab === "table") {
      const lgs = F.TABLES[h].leagues; if (!lgs.some(l => l[0] === S.tablePath)) S.tablePath = lgs[0][0];
      box.innerHTML = `<div class="flex gap-2 overflow-x-auto no-scrollbar mb-4">${lgs.map(l => pill(`data-act="table" data-v="${l[0]}"`, esc(l[1]), l[0] === S.tablePath)).join("")}</div><div id="hub-table"><div class="panel h-44 animate-pulse"></div></div>`;
      loadTable(h, S.tablePath);
    } else if (S.hubTab === "history") {
      box.innerHTML = rolls(h).map(([t, head, rows]) => `<h2 class="text-lg font-bold text-white mb-3">${esc(t)}</h2>${tableHtml(head, rows)}`).join("") +
        (hubHistory(h).length ? `<h2 class="text-lg font-bold text-white mt-8 mb-3">Famous matches</h2><div class="grid sm:grid-cols-2 gap-4">${hubHistory(h).map(m => `<button onclick="ArchiveCenter.openMatchModal('${esc(m.id)}')" class="panel panel-hover p-4 text-left"><span class="text-xs font-semibold text-amber-400">${esc(m.year)} · ${esc(m.event)}</span><span class="block font-bold text-white mt-1">${esc(m.headline)}</span></button>`).join("")}</div>` : "");
    } else if (S.hubTab === "legends") {
      box.innerHTML = `<div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">${hubLegends(h).map(p => `<button onclick="App.selectSearchResultPlayer('${esc(p.id)}')" class="panel panel-hover p-4 text-left"><span class="font-bold text-white block">${esc(p.name)}</span><span class="text-sm text-amber-400">${esc(p.badge)}</span><span class="text-xs text-slate-400 block mt-1">${esc(p.country)} · ${esc(p.era)}</span></button>`).join("")}</div>`;
    } else {
      box.innerHTML = `<div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">${hub.links.map(l => `<a href="${esc(l[1])}" target="_blank" rel="noopener noreferrer" class="panel panel-hover p-5 font-bold text-white">${esc(l[0])} ↗<span class="block text-xs font-normal text-slate-400 mt-1">${esc(l[1].replace("https://", ""))}</span></a>`).join("")}</div>`;
    }
  }
  async function loadTable(h, path) {
    let html;
    try {
      const groups = await F.loadTable(h, path);
      html = groups.map(g => `<h3 class="font-bold text-white mb-2 mt-5 first:mt-0">${esc(g.name)}${g.season && !/\d{4}/.test(g.name) ? ` <span class="text-slate-400 font-normal text-sm">${esc(g.season)}</span>` : ""}</h3>` +
        tableHtml(["#", h === "f1" && !/construct/i.test(g.name) ? "Driver" : "Team", ...F.TABLES[h].cols.map(c => c[0])], g.rows.map((r, i) => [i + 1, { html: `<span class="flex items-center gap-2">${r.logo ? `<img src="${esc(r.logo)}" alt="" loading="lazy" class="w-5 h-5 object-contain" data-fallback="${esc(initials(r))}">` : ""}${esc(r.name)}</span>` }, ...r.cells]), true)).join("") + `<p class="text-xs text-slate-500 mt-3">Source: ESPN</p>`;
      if (!groups.length) html = empty("No table is available for this league right now", "It will appear when the feed publishes it.");
    } catch (e) { html = empty("The table could not be loaded right now", "Please try again in a few minutes."); }
    if (S.hub === h && S.tablePath === path && $("hub-table")) $("hub-table").innerHTML = html;
  }
  async function openHub(h) {
    if (!HUBS[h]) h = "football";
    if (S.hub !== h) S.hubTab = "matches";
    S.hub = h; renderHub();
    if (F.HUB_EXTRA[h] && !(S.extraAt && Date.now() - S.extraAt[h] < 300000)) {
      S.extraAt = { ...S.extraAt, [h]: Date.now() }; S.extraBusy = h; renderHub();
      const r = await F.loadScores(F.HUB_EXTRA[h]); if (r.failed.length < r.total) S.extra[h] = r.matches; if (S.extraBusy === h) S.extraBusy = ""; renderAll();
    }
  }

  // ---------- match window ----------
  function openMatch(id) {
    const m = allMatches().find(x => x.id === id); if (!m) return;
    const hub = HUBS[m.hub], box = $("match-modal-content");
    box.innerHTML = `<button data-act="close-match" aria-label="Close" class="arrow absolute top-4 right-4">✕</button>
      <p class="text-sm text-slate-400 pr-10">${esc(m.league)}${m.title ? ` · ${esc(m.title)}` : ""}</p>
      <h2 class="font-display text-2xl sm:text-3xl mt-2 pr-10 leading-tight">${esc(m.name)}</h2>
      <div class="mt-3 flex items-center gap-3 flex-wrap"><span class="${tones[m.tone]}">${esc(nice(m.badge))}</span><span class="text-sm text-slate-300">${esc(m.state === "pre" ? "" : m.detail)}</span></div>
      ${m.teams.length ? `<div class="mt-4 rounded-lg bg-slate-950 p-4">${m.teams.map(t => `<div class="flex justify-between items-center gap-3 py-1.5"><span class="flex items-center gap-2.5 font-semibold text-white">${logo(t)}${esc(t.name)}</span><span class="font-mono font-bold text-cyan-300 text-right">${esc(t.score || "–")}</span></div>`).join("")}</div>` : ""}
      <dl class="mt-4 text-sm grid grid-cols-[auto_1fr] gap-x-4 gap-y-1.5"><dt class="text-slate-400">Start</dt><dd class="text-slate-200">${esc(whenOf(m))}</dd>${m.venue ? `<dt class="text-slate-400">Venue</dt><dd class="text-slate-200">${esc(m.venue)}</dd>` : ""}</dl>
      <h3 class="font-bold text-white mt-6 mb-2">Where to watch</h3>
      ${m.channels.length ? `<div class="flex flex-wrap gap-2">${m.channels.map(c => `<span class="px-3 py-1.5 rounded-lg bg-slate-800 text-sm text-white">${esc(c.name)}${c.region ? ` <span class="text-slate-400">${esc(c.region.toUpperCase())}</span>` : ""}</span>`).join("")}</div><p class="text-xs text-slate-400 mt-2">Channels listed by the ESPN feed for the region shown. Other countries have different broadcasters.</p>`
        : `<p class="text-sm text-slate-300">The feed does not list a broadcaster for this match. Please check the organiser's official site for your country.</p>`}
      <div class="mt-6 flex flex-wrap gap-3">${m.link ? `<a class="btn" href="${esc(m.link)}" target="_blank" rel="noopener noreferrer">Match page on ${esc(m.source)} ↗</a>` : ""}<a class="btn-soft" href="${esc(hub.links[0][1])}" target="_blank" rel="noopener noreferrer">${esc(hub.links[0][0])} official site ↗</a>${["cricket", "football"].includes(m.hub) && m.state !== "post" ? `<button class="btn-soft" onclick="Main.closeMatch();TeamBuilder.open('${esc(m.id)}')">Build a team from these squads</button>` : ""}</div>`;
    S.lastFocus = document.activeElement;
    $("match-modal").classList.replace("hidden", "flex");
    box.querySelector("button").focus();
  }
  function closeMatch() {
    if ($("match-modal").classList.contains("hidden")) return;
    $("match-modal").classList.replace("flex", "hidden");
    if (S.lastFocus && document.contains(S.lastFocus)) S.lastFocus.focus();
  }

  // ---------- loading ----------
  function renderAll() {
    [() => window.TeamBuilder && TeamBuilder.renderMatches(), renderRail, renderCategories, renderHero, renderStrip, renderHomeNews, renderLive, renderNews, () => { if (S.hubTab !== "table") renderHub(); }].forEach(f => { try { f(); } catch (e) { console.warn("Render problem:", e); } });
  }
  async function refresh() {
    if (S.loading) return; S.loading = true;
    try {
      let r = await F.loadScores();
      // If visitors' browsers cannot reach the feed, use our own server when one is running.
      if (r.failed.length === r.total) try { const x = await fetch("/api/all-live-games"); if (x.ok) r = await x.json(); } catch (e) { /* handled below */ }
      const allFailed = r.failed.length === r.total;
      S.stale = allFailed && !!S.scores; S.error = allFailed && !S.scores;
      if (!allFailed) S.scores = r;
    } finally { S.loading = false; }
    renderAll();
  }
  async function refreshNews() {
    const r = await F.loadNews(); S.newsError = !r.articles.length && !S.news;
    if (r.articles.length) S.news = r;
    renderAll();
  }

  const actions = {
    match: d => openMatch(d.id), "close-match": closeMatch,
    "slide-to": d => { S.slide = Number(d.n); renderHero(); },
    "home-sport": d => { S.sport = d.v; renderStrip(); }, "home-status": d => { S.status = d.v; renderStrip(); },
    "live-sport": d => { S.liveSport = d.v; S.liveShown = 30; renderLive(); }, "live-status": d => { S.liveStatus = d.v; S.liveShown = 30; renderLive(); },
    more: () => { S.liveShown += 30; renderLive(); }, "news-sport": d => { S.newsSport = d.v; renderNews(); },
    "hub-tab": d => { S.hubTab = d.v; renderHub(); }, table: d => { S.tablePath = d.v; renderHub(); },
    retry: () => { S.error = false; renderAll(); refresh(); }, "retry-news": () => { S.newsError = false; renderAll(); refreshNews(); }
  };

  window.Main = {
    HUBS, esc, current, openHub, openMatch, closeMatch, matches: allMatches, articles: () => (S.news && S.news.articles) || [],
    init() {
      document.addEventListener("click", e => {
        const el = e.target.closest("[data-act]");
        if (el && actions[el.dataset.act]) actions[el.dataset.act](el.dataset);
        else if (e.target.id === "match-modal") closeMatch();
      });
      // A picture that fails to load is replaced by initials or the sport's icon.
      document.addEventListener("error", e => {
        const img = e.target; if (!img.matches || !img.matches("img[data-fallback]")) return;
        const box = document.createElement("span"); box.setAttribute("aria-hidden", "true");
        if (img.dataset.fallback === "mark") { box.className = "pic mark"; box.innerHTML = MARK; } else { box.className = `mono-mark ${img.className} ${img.classList.contains("crest") ? "text-3xl" : "text-[11px]"}`; box.textContent = img.dataset.fallback; }
        img.replaceWith(box);
      }, true);
      renderAll(); refresh(); refreshNews();
      setInterval(() => { if (!document.hidden) refresh(); }, 60000);
      setInterval(() => { if (!document.hidden) refreshNews(); }, 600000);
      document.addEventListener("visibilitychange", () => { if (!document.hidden && S.scores && Date.now() - Date.parse(S.scores.updatedAt) > 60000) refresh(); });
    }
  };
})();
