// WORLD SPORTS - home page, live scores, news and sport pages. All match data comes from feeds.js.
(function () {
  const F = window.WSFeeds, W = window.Wiki, t = (k, v) => window.I18n.t(k, v);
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

  // Every one of the 100 sports gets a page. Sports with a live feed keep the settings above.
  const SHORT = { "sport-nfl": "nfl", "sport-f1": "f1", "sport-ice-hockey": "icehockey", "sport-table-tennis": "tabletennis" };
  const SRC = Object.fromEntries((window.SPORT_SOURCES || []).map(x => [x.id, x]));
  const RANKED = (window.ALL_SPORTS_DIRECTORY || []).map(d => {
    const id = SHORT[d.id] || d.id.replace("sport-", ""), old = HUBS[id] || {}, wiki = SRC[d.id] || { main: d.name, rank: [], best: [] };
    HUBS[id] = { ...old, name: old.name || d.name.replace(/ \(.*\)$/, ""), rank: d.rank, body: d.body, category: d.category, oly: !!d.oly, wiki, links: old.links || [[d.body.split("(")[0].trim(), d.url]].concat(d.olympicUrl ? [["Olympics", d.olympicUrl]] : []), word: old.name || wiki.main.replace(/\s*\(.*\)/, "") };
    return id;
  });
  let localNames = {};
  const nameOf = h => (HUBS[h].wiki && localNames[HUBS[h].wiki.main]) || HUBS[h].name;
  const hasMatches = h => [...F.SOURCES, ...F.LATER].some(x => x.hub === h) || !!F.HUB_EXTRA[h];
  const S = { scores: null, extra: {}, news: null, error: false, newsError: false, sport: "all", status: "all", liveSport: "all", liveStatus: "live", liveShown: 30, newsSport: "all", hub: "football", hubTab: "matches", slide: 0, loading: false };

  // ---------- helpers ----------
  const when = iso => {
    const d = new Date(iso);
    if (!iso || isNaN(d)) return t("tbc");
    return d.toLocaleString(I18n.locale(), { weekday: "short", day: "numeric", month: "short", hour: "2-digit", minute: "2-digit", timeZoneName: "short" });
  };
  const whenOf = m => m.timeTBD ? new Date(m.start).toLocaleDateString(I18n.locale(), { weekday: "short", day: "numeric", month: "short" }) + " · " + t("tbc") : when(m.start);
  const dayOf = m => m.start ? new Date(m.start).toLocaleDateString(I18n.locale(), { day: "numeric", month: "short", year: "numeric" }) : "";
  const ago = iso => {
    const min = Math.round((Date.parse(iso) - Date.now()) / 6e4); if (isNaN(min)) return "";
    const f = new Intl.RelativeTimeFormat(I18n.locale(), { numeric: "auto", style: "short" }), m = Math.min(0, min);
    return m > -60 ? f.format(m, "minute") : m > -1440 ? f.format(Math.trunc(m / 60), "hour") : f.format(Math.trunc(m / 1440), "day");
  };
  const RECENT = 14 * 864e5;
  const allMatches = () => {
    const seen = new Set();
    return F.sortMatches([...Object.values(S.src || {}).flatMap(x => x.matches), ...Object.values(S.extra).flat(), ...Object.values(S.days || {}).flat().filter(Boolean), ...(S.teamMatches || [])].filter(m => !seen.has(m.id) && seen.add(m.id)));
  };
  const current = () => allMatches().filter(m => m.live || Math.abs(Date.now() - Date.parse(m.start)) < RECENT);
  const filterMatches = (list, sport, status) => list.filter(m => (sport === "all" || m.hub === sport) &&
    (status === "all" || (status === "live" && m.live) || (status === "pre" && m.state === "pre") || (status === "post" && m.state === "post")));
  const tones = { live: "badge badge-live", break: "badge badge-break", pre: "badge badge-pre", post: "badge badge-post", off: "badge badge-post" };
  const initials = t => (t.name || "?").split(/\s+/).filter(w => /^[\p{L}\p{N}]/u.test(w)).map(w => w[0]).join("").slice(0, 2).toUpperCase() || "?";
  const logo = (t, cls = "w-7 h-7") => t.logo
    ? `<img src="${esc(t.logo)}" alt="" loading="lazy" class="${cls} object-contain flex-shrink-0" data-fallback="${esc(initials(t))}">`
    : `<span class="mono-mark ${cls} text-[11px]" aria-hidden="true">${esc(initials(t))}</span>`;
  const MARK = `<svg viewBox="0 0 214 160" aria-hidden="true"><use href="#ws-mark"/></svg>`;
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
  const errorBox = () => empty(t("notAvailable"), `<button data-act="retry" class="text-cyan-400 underline">${t("tryAgain")}</button>`);

  // ---------- match card ----------
  function matchCard(m) {
    const name = m.teams.length === 2 ? `${m.teams[0].name} v ${m.teams[1].name}` : m.name;
    const waiting = m.live && m.teams.length && !m.teams.some(x => x.score);
    const foot = m.state === "pre" ? whenOf(m) : [waiting ? t("scoreSoon") : "", m.teams.length > 2 ? m.name : "", m.state === "post" ? dayOf(m) : "", m.detail].filter(Boolean).join(" · ");
    return `<article class="panel panel-hover match">
      <div class="flex items-center justify-between gap-3"><span class="text-[.8125rem] text-slate-400 truncate">${esc(m.league)}</span><span class="${tones[m.tone]}">${esc(nice(m.badge))}</span></div>
      <div class="space-y-2">${m.teams.length ? m.teams.map(t => `<div class="flex items-center justify-between gap-3"><span class="flex items-center gap-2.5 min-w-0">${logo(t)}<span class="truncate font-semibold ${t.winner || m.state !== "post" ? "text-white" : "text-slate-300"}">${esc(t.name)}</span></span><span class="num font-bold text-right ${t.score.length > 7 ? "text-sm" : "text-lg leading-none"} ${t.winner || m.state !== "post" ? "text-white" : "text-slate-400"}">${esc(t.score)}</span></div>`).join("") : `<p class="font-semibold text-white">${esc(m.name)}</p>`}</div>
      <p class="text-[.8125rem] text-slate-400 line-clamp-2 mt-auto">${esc(foot)}${m.title ? ` · ${esc(m.title)}` : ""}</p>
      <button data-act="match" data-id="${esc(m.id)}" class="hit" aria-label="${esc(name)}: match details"></button>
    </article>`;
  }
  const BADGE = { LIVE: "live", UPCOMING: "upcoming", RESULT: "result", STUMPS: "stumps", HALFTIME: "halftime", POSTPONED: "postponed" };
  const nice = b => BADGE[b] ? t(BADGE[b]) : b.charAt(0) + b.slice(1).toLowerCase();

  // ---------- score rail ----------
  function renderRail() {
    const list = current().filter(m => m.teams.length === 2).slice(0, 30);
    const short = t => t.short && t.short.length <= 4 ? t.short : t.name;
    $("rail").innerHTML = list.length ? list.map(m => `<button data-act="match" data-id="${esc(m.id)}"><span class="s block ${m.tone === "live" ? "on" : ""}">${esc(m.tone === "live" ? (m.hub === "cricket" ? t("live") : m.detail || t("live")) : m.state === "pre" ? (m.timeTBD ? dayOf(m) : new Date(m.start).toLocaleString(I18n.locale(), { weekday: "short", hour: "2-digit", minute: "2-digit" })) : nice(m.badge))}</span>${m.teams.map(t => `<span class="r"><span class="truncate">${esc(short(t))}</span><span>${esc(t.score.split(" ")[0])}</span></span>`).join("")}</button>`).join("")
      : `<p class="px-5 self-center text-sm text-slate-400">${S.scores ? t("noMatches") : S.error ? t("notAvailable") : t("loading")}</p>`;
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
      box.innerHTML = `<div class="in m-auto py-16"><p class="h-section">${S.scores ? t("noMatches") : S.error ? t("notAvailable") : t("loading")}</p></div>`;
      return;
    }
    S.slide = (S.slide + list.length) % list.length;
    const m = list[S.slide], [h, a] = m.teams;
    const ca = shade(h.color, "rgb(10,26,60)"); let cb = shade(a.color, "rgb(30,58,112)"); if (!far(ca, cb)) cb = "rgb(20,28,48)";
    box.style.setProperty("--a", ca); box.style.setProperty("--b", cb);
    const side = (t, r) => { const [, main, rest] = t.score.match(/^(\S+)\s*(.*)$/) || [0, "", ""]; return `<div class="side ${r}">${logo(t, "crest")}<p class="team">${esc(t.name)}</p>${m.state === "pre" ? "" : `<p class="big ${main.length > 3 ? "long" : ""}">${esc(main)}</p>${rest ? `<p class="font-semibold">${esc(rest)}</p>` : ""}`}</div>`; };
    box.innerHTML = `${h.logo ? `<img class="ghost l" src="${esc(h.logo)}" alt="" onerror="this.remove()">` : ""}${a.logo ? `<img class="ghost r" src="${esc(a.logo)}" alt="" onerror="this.remove()">` : ""}
      <div class="in pt-6 flex items-center gap-3 flex-wrap"><span class="${tones[m.tone]} !text-sm">${esc(nice(m.badge))}</span><p class="font-semibold">${esc(m.league)}</p></div>
      <div class="in grid grid-cols-2 gap-6 my-auto py-7">${side(h, "")}${side(a, "r")}</div>
      <div class="in pb-6 flex items-end justify-between gap-5 flex-wrap"><p class="font-medium max-w-xl">${esc(m.state === "pre" ? whenOf(m) : m.detail)}${m.venue ? `<br><span class="opacity-80">${esc(m.venue)}</span>` : ""}</p><button data-act="match" data-id="${esc(m.id)}" class="btn">${t("matchDetails")}</button></div>
      ${list.length > 1 ? `<div class="hero-tabs no-scrollbar">${list.map((x, i) => `<button data-act="slide-to" data-n="${i}" aria-pressed="${i === S.slide}">${esc(nameOf(x.hub))}<br><span class="opacity-80 font-normal">${esc(x.teams.map(t => t.short && t.short.length < 14 ? t.short : t.name).join(" v "))}</span></button>`).join("")}</div>` : ""}`;
    if (!S.heroShown) { S.heroShown = true; setTimeout(() => box.classList.remove("first"), 900); }
  }

  const statusTabs = (key, cur, list, sport) => [["live", t("live")], ["pre", t("upcoming")], ["post", t("results")], ["all", t("all")]]
    .map(([id, l]) => pill(`data-act="${key}" data-v="${id}"`, `${l} <span class="opacity-75">${filterMatches(list, sport, id).length}</span>`, cur === id)).join("");
  const sportTabs = (key, cur, list) => {
    const have = Object.keys(HUBS).filter(h => list.some(m => m.hub === h));
    return pill(`data-act="${key}" data-v="all"`, t("allSports"), cur === "all") + have.map(h => pill(`data-act="${key}" data-v="${h}"`, `${esc(nameOf(h))}`, cur === h)).join("");
  };
  const noneText = (sport, status) => [t("noMatches"), status === "live" ? t("tryUpcoming") : ""];
  const coverage = list => `${new Set(list.map(m => m.hub + m.league)).size} ${t("leagues")} · ${list.length} ${t("matches")} · ${list.filter(m => m.live).length} ${t("live")}`;
  const updated = () => S.scores ? `${t("source")}: ESPN · ${t("updated")} ${new Date(S.scores.updatedAt).toLocaleTimeString(I18n.locale())}${S.stale ? " · " + t("notAvailable") : ""}${S.scores.failed.length ? ` · ${t("notAvailable")}: ${esc([...new Set(S.scores.failed.map(f => nameOf(f.hub)))].join(", "))}` : ""}` : "";

  function renderStrip() {
    const list = current();
    $("home-sports").innerHTML = sportTabs("home-sport", S.sport, list);
    $("home-status").innerHTML = statusTabs("home-status", S.status, list, S.sport);
    $("home-updated").textContent = S.scores ? `${coverage(list)} · ${updated()}` : "";
    const show = filterMatches(list, S.sport, S.status);
    $("home-strip").innerHTML = !S.scores ? (S.error ? errorBox() : skeleton(8)) : show.length ? show.slice(0, 12).map(m => matchCard(m)).join("") : empty(...noneText(S.sport, S.status));
  }

  const newsImg = a => a.image ? `<img src="${esc(a.image)}" alt="" loading="lazy" class="pic" data-fallback="mark">` : `<div class="pic mark">${MARK}</div>`;
  function newsCard(a, o = {}) {
    return `<a href="${esc(a.link)}" target="_blank" rel="noopener noreferrer" class="story block ${o.dark ? "on-dark" : ""} ${o.cls || ""}">${o.text ? "" : newsImg(a)}
      <p class="kick ${o.dark ? "on-dark" : ""} ${o.text ? "" : "mt-3"}">${esc(nameOf(a.hub))}</p><h3 class="mt-1 ${o.size || "text-lg"}">${esc(a.title)}</h3>
      ${o.summary && a.summary ? `<p class="mt-2.5 text-[1.0625rem] leading-relaxed opacity-80">${esc(a.summary)}</p>` : ""}<p class="meta mt-2">${esc(ago(a.date))} · ESPN${!o.text && a.image && a.credit ? ` · Photo: ${esc(a.credit)}` : ""}</p></a>`;
  }
  // Mixes sports so one busy sport does not fill the home page.
  function mixedNews(n) {
    const by = {}; ((S.news && S.news.articles) || []).forEach(a => (by[a.hub] = by[a.hub] || []).push(a));
    const out = []; const order = ["cricket", "football", "f1", "basketball", "tennis", "nfl", "golf", "rugby", "icehockey", "mma", "baseball"];
    for (let i = 0; out.length < n && i < 12; i++) order.forEach(h => by[h] && by[h][i] && out.length < n && out.push(by[h][i]));
    return out;
  }
  const newsMsg = () => S.newsError ? empty(t("notAvailable"), `<button data-act="retry-news" class="text-cyan-400 underline">${t("tryAgain")}</button>`) : S.news ? empty(t("nothingFound")) : `<div class="panel h-44 animate-pulse"></div>`;
  function renderHomeNews() {
    const list = mixedNews(15), box = $("home-news");
    if (!list.length) { const msg = `<p class="text-slate-400">${S.newsError ? t("notAvailable") : t("loading")}</p>`; $("home-top").innerHTML = msg; box.innerHTML = msg; return; }
    // Lead with a story that has a picture.
    const lead = list.splice(Math.max(0, list.findIndex(a => a.image && a.hub !== "cricket")), 1)[0];
    $("home-top").innerHTML = newsCard(lead, { size: "lead text-2xl" }) + `<div class="mt-5 border-t border-slate-700 divide-y divide-slate-700">${list.slice(0, 2).map(a => newsCard(a, { text: true, cls: "py-3" })).join("")}</div>`;
    box.innerHTML = list.slice(2, 10).map(a => newsCard(a, { size: "text-base" })).join("");
  }
  const countOf = (h, list) => { const ms = list.filter(m => m.hub === h), live = ms.filter(m => m.live).length; return live ? `<small class="on">${live} ${t("live")}</small>` : ms.length ? `<small>${ms.length} ${t("matches")}</small>` : ""; };
  const sportRow = (h, list) => `<a href="/sport/${h}"><span class="flex items-center gap-3 min-w-0"><span class="rk">${HUBS[h].rank || ""}</span><span class="truncate">${esc(nameOf(h))}</span></span>${countOf(h, list)}</a>`;
  function renderCategories() {
    const list = current(), key = RANKED.map(h => countOf(h, list)).join() + I18n.lang + Object.keys(localNames).length;
    if (S.catKey === key) return; S.catKey = key;
    $("home-categories").innerHTML = RANKED.map(h => sportRow(h, list)).join("");
    renderSports();
  }
  function renderSports() {
    const cats = [...new Set(RANKED.map(h => HUBS[h].category))], q = ($("sports-q").value || "").toLowerCase().trim();
    $("sports-cats").innerHTML = pill('data-act="cat" data-v=""', t("all"), !S.cat) + cats.map(c => pill(`data-act="cat" data-v="${esc(c)}"`, esc(c), S.cat === c)).join("") + pill('data-act="cat" data-v="olympic"', t("olympics"), S.cat === "olympic");
    const show = RANKED.filter(h => (!S.cat || HUBS[h].category === S.cat || (S.cat === "olympic" && HUBS[h].oly)) && (!q || `${nameOf(h)} ${HUBS[h].name} ${HUBS[h].body}`.toLowerCase().includes(q)));
    $("sports-list").innerHTML = show.length ? show.map(h => sportRow(h, current())).join("") : `<p class="text-slate-400 py-6">${t("nothingFound")}</p>`;
  }

  // ---------- live page ----------
  async function pickDate(day) {
    S.day = day; if (!day) return renderLive();
    if (!(S.days = S.days || {})[day]) { S.days[day] = null; renderLive(); try { const r = await F.loadDate(day); S.days[day] = r.failed.length === r.total ? undefined : r.matches; } catch (e) { delete S.days[day]; } }
    if (S.day === day) renderLive();
  }
  function renderLive() {
    const list = S.day ? (S.days && S.days[S.day]) || [] : current();
    if (S.day) S.liveStatus = "all";
    $("live-clear").classList.toggle("hidden", !S.day);
    if (S.day && S.days[S.day] === null) { $("live-list").innerHTML = skeleton(6); return; }
    $("live-sports").innerHTML = sportTabs("live-sport", S.liveSport, list);
    $("live-status").innerHTML = statusTabs("live-status", S.liveStatus, list, S.liveSport);
    $("live-updated").textContent = `${coverage(filterMatches(list, S.liveSport, "all"))}${S.day ? "" : " · " + updated()}`;
    const show = filterMatches(list, S.liveSport, S.liveStatus);
    const groups = new Map();
    show.slice(0, S.liveShown).forEach(m => { const k = S.liveStatus === "live" ? "" : m.league; groups.set(k, [...(groups.get(k) || []), m]); });
    $("live-list").innerHTML = !S.scores ? (S.error ? errorBox() : skeleton(3)) : !show.length ? empty(...noneText(S.liveSport, S.liveStatus)) :
      [...groups].map(([k, ms]) => `<section>${k ? `<h2 class="text-xl font-bold mb-4">${esc(k)}</h2>` : ""}<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">${ms.map(m => matchCard(m)).join("")}</div></section>`).join("") +
      (show.length > S.liveShown ? `<button data-act="more" class="btn mx-auto block">${t("showMore")} (${show.length - S.liveShown})</button>` : "");
  }

  // ---------- news page ----------
  function renderNews() {
    const arts = (S.news && S.news.articles) || [];
    $("news-sports").innerHTML = pill(`data-act="news-sport" data-v="all"`, t("allSports"), S.newsSport === "all") + Object.keys(F.NEWS).filter(h => arts.some(a => a.hub === h)).map(h => pill(`data-act="news-sport" data-v="${h}"`, `${esc(nameOf(h))}`, S.newsSport === h)).join("");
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
  // mode: true or "num" = figures on the right after the name; "vs" = two teams with the label between them.
  const tableHtml = (head, rows, mode) => {
    const side = i => mode === true ? (i > 1 ? "text-right num" : "") : mode === "num" ? (i > 0 ? "text-right num" : "") : mode === "vs" ? (i === 1 ? "text-center text-slate-400" : i === 2 ? "text-right font-bold num" : "font-bold num") : "";
    return `<div class="overflow-x-auto panel"><table class="w-full text-sm"><thead><tr class="text-left text-slate-400 border-b border-slate-800">${head.map((x, i) => `<th scope="col" class="px-3 py-2.5 font-semibold ${side(i)}">${esc(x)}</th>`).join("")}</tr></thead><tbody>${rows.map(r => `<tr class="border-b border-slate-800 last:border-0">${r.map((c, i) => `<td class="px-3 py-2.5 align-top ${side(i)}">${c && c.html !== undefined ? c.html : esc(c)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
  };
  const hubHistory = h => (window.HISTORIC_MATCHES || []).filter(m => HUBS[h].archive && (m.sport === HUBS[h].archive || (h === "hockey" && m.id === "hist-1928-hockey")));
  const hubLegends = h => (window.PLAYERS_DATABASE || []).filter(p => HUBS[h].legends && p.sport === HUBS[h].legends);
  const wikiCredit = (url, name) => `<p class="text-xs text-slate-400 mt-3">${t("source")}: <a class="text-cyan-400 underline" href="${esc(url)}" target="_blank" rel="noopener noreferrer">Wikipedia – ${esc(name)} ↗</a> · CC BY-SA 4.0</p>`;
  const busy = () => `<div class="panel h-36 animate-pulse" role="status" aria-label="${t("loading")}"></div>`;
  const paras = x => x.split("\n").filter(Boolean).map(y => `<p class="leading-relaxed mt-3">${esc(y)}</p>`).join("");
  const isEnglish = lang => I18n.lang !== "en" && lang === "en" ? `<p class="text-xs text-slate-400 mb-2">${t("englishOnly")}</p>` : "";

  function leagueView(list) {
    const by = new Map(); list.forEach(m => by.set(m.league, (by.get(m.league) || 0) + 1));
    if (S.league && !by.has(S.league)) S.league = "";
    const show = S.league ? list.filter(m => m.league === S.league) : list;
    return `<p class="text-sm text-slate-400 mb-3">${coverage(list)}</p>${by.size > 1 ? `<div class="flex flex-wrap gap-2 mb-5">${pill('data-act="league" data-v=""', t("all"), !S.league)}${[...by].map(([n, c]) => pill(`data-act="league" data-v="${esc(n)}"`, `${esc(n)} <span class="opacity-75">${c}</span>`, S.league === n)).join("")}</div>` : ""}<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">${show.slice(0, S.hubShown || 60).map(m => matchCard(m)).join("")}</div>${show.length > (S.hubShown || 60) ? `<button data-act="hub-more" class="btn mx-auto block mt-6">${t("showMore")} (${show.length - (S.hubShown || 60)})</button>` : ""}`;
  }
  function hubTabs(h) {
    const c = HUBS[h].wiki || { rank: [], best: [] };
    return [HUBS[h].wiki && ["overview", t("overview")], hasMatches(h) && ["matches", t("matches")], ["news", t("news")], (F.TABLES[h] || F.RANKINGS[h] || c.rank.length) && ["rankings", t("rankings")], HUBS[h].wiki && ["history", t("history")], (c.best.length || rolls(h).length) && ["records", t("records")], F.LEADERS[h] && ["leaders", t("topPlayers")], hubLegends(h).length && ["legends", t("legends")], ["links", t("officialLinks")]].filter(Boolean);
  }
  // Fills one part of the page when its source answers. Ignores answers for a page the visitor has left.
  async function fill(id, job) {
    const el = $(id); if (!el) return; const key = `${S.hub}|${S.hubTab}|${I18n.lang}`; let html;
    try { html = await job(); } catch (e) { html = empty(t("notAvailable"), `<button data-act="hub-tab" data-v="${S.hubTab}" class="text-cyan-400 underline">${t("tryAgain")}</button>`); }
    if (key === `${S.hub}|${S.hubTab}|${I18n.lang}` && $(id) === el) el.innerHTML = html;
  }
  const wikiTables = (title, want) => async () => {
    const d = await W.tables(title, want), link = d ? d.url : W.pageUrl(title);
    if (!d || !d.tables.length) return `<p class="text-sm">${t("noTable")}</p>${wikiCredit(link, d ? d.title : title)}`;
    return d.tables.slice(0, want === "rank" ? 5 : 3).map(x => `${x.caption && x.caption !== title && x.caption !== d.title ? `<h3 class="font-bold text-white mt-5 mb-2">${esc(x.caption)}</h3>` : ""}${longTable(x.head, x.rows)}`).join("") + wikiCredit(d.url, d.title);
  };
  const longTable = (head, rows, n = 25) => rows.length <= n + 5 ? tableHtml(head, rows) : `${tableHtml(head, rows.slice(0, n))}<details class="mt-2"><summary class="cursor-pointer text-cyan-400 font-semibold text-sm py-2">${t("showMore")} (${rows.length - n})</summary>${tableHtml(head, rows.slice(n, 400))}</details>`;

  async function wikiInto(id, title, want) {
    const el = $(id); if (!el || el.dataset.done === "1") return; el.innerHTML = busy();
    try { el.innerHTML = await wikiTables(title, want)(); el.dataset.done = "1"; } catch (e) { el.innerHTML = empty(t("notAvailable")); }
  }
  async function articleInto(id, title, must) {
    const el = $(id); if (!el) return; el.innerHTML = busy();
    try { let a = await W.article(title, I18n.lang);
      // For people: only show the article when it is clearly about this sport, so a namesake is never shown.
      if (must && a && a.lang !== "en") a = await W.article(title, "en"); if (must && a && !must.test(a.intro.slice(0, 600))) a = null;
      if ($(id) === el) el.innerHTML = a ? isEnglish(a.lang) + `<div lang="${a.lang}">${paras(a.intro)}</div>` + wikiCredit(a.url, a.title) : `<p>${t("notAvailable")}</p>`; }
    catch (e) { if ($(id) === el) el.innerHTML = `<p class="text-sm">${t("notAvailable")}</p>`; }
  }
  function worldNewsHtml(list) {
    return `<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">${list.map(a => `<a href="${esc(a.link)}" target="_blank" rel="noopener noreferrer" class="story panel panel-hover p-4 block"><h3 class="text-base">${esc(a.title)}</h3><p class="meta mt-2">${esc(a.source)} · ${esc(ago(a.date))} ↗</p></a>`).join("")}</div>`;
  }
  const newsSearch = h => `<a class="btn-soft" target="_blank" rel="noopener noreferrer" href="https://news.google.com/search?q=${encodeURIComponent(nameOf(h) + (nameOf(h) === HUBS[h].name ? " sport" : ""))}&hl=${I18n.lang}">Google News ↗</a> <a class="btn-soft" target="_blank" rel="noopener noreferrer" href="https://www.youtube.com/results?search_query=${encodeURIComponent(HUBS[h].name + " official highlights")}">${t("videos")} – YouTube ↗</a>`;

  function renderHub(force) {
    const h = S.hub, hub = HUBS[h], tabs = hubTabs(h), c = hub.wiki || { main: hub.name, rank: [], best: [] };
    if (!tabs.some(x => x[0] === S.hubTab)) S.hubTab = tabs[0][0];
    $("hub-title").textContent = nameOf(h);
    $("hub-sub").textContent = [hub.rank ? `#${hub.rank} (${t("estimate")})` : "", `${t("governingBody")}: ${hub.body}`].filter(Boolean).join(" · ");
    $("hub-tabs").innerHTML = tabs.map(([id, l]) => pill(`data-act="hub-tab" data-v="${id}"`, l, S.hubTab === id)).join("");
    const box = $("hub-content"), key = `${h}|${S.hubTab}|${I18n.lang}|${S.tablePath || ""}`;
    // Pages that load their own data are drawn once, not on every score refresh.
    if (!force && box.dataset.key === key && !["matches"].includes(S.hubTab) && !(S.hubTab === "news" && F.NEWS[h])) return;
    box.dataset.key = key;
    if (S.hubTab === "overview") {
      box.innerHTML = `<div class="grid grid-cols-1 lg:grid-cols-12 gap-8"><div id="ov" class="lg:col-span-8">${busy()}</div><aside class="lg:col-span-4 space-y-4"><div class="panel p-5"><dl class="text-sm space-y-3"><div><dt class="text-slate-400">${t("governingBody")}</dt><dd class="font-semibold">${esc(hub.body)}</dd></div>${hub.oly ? `<div><dt class="text-slate-400">${t("olympics")}</dt><dd><a class="font-semibold text-cyan-400 underline" href="${esc((hub.links.find(l => /olympics\.com/.test(l[1])) || [0, "https://www.olympics.com/en/sports/"])[1])}" target="_blank" rel="noopener noreferrer">olympics.com ↗</a></dd></div>` : ""}${F.TABLES[h] || F.RANKINGS[h] || hub.wiki.rank.length ? "" : `<div><dt class="text-slate-400">${t("rankings")}</dt><dd>${t("noRanking")}</dd></div>`}</dl></div><div class="flex flex-wrap gap-3">${newsSearch(h)}</div></aside></div>`;
      fill("ov", async () => { const a = await W.article(c.main, I18n.lang); return a ? isEnglish(a.lang) + `<div lang="${a.lang}">${paras(a.intro)}</div>` + wikiCredit(a.url, a.title) : empty(t("notAvailable")); });
    } else if (S.hubTab === "matches") {
      const list = allMatches().filter(m => m.hub === h && (m.live || Date.parse(m.start) > Date.now() - 120 * 864e5)), onlyDb = !!F.HUB_EXTRA[h];
      box.innerHTML = !S.scores ? (S.error ? errorBox() : skeleton(3)) : list.length ? leagueView(list)
        : (onlyDb && S.extraBusy === h) || pending(h) ? skeleton(3) : empty(t("noMatches"), hub.links.map(l => `<a class="text-cyan-400 underline" href="${esc(l[1])}" target="_blank" rel="noopener noreferrer">${esc(l[0])} ↗</a>`).join(" · "));
    } else if (S.hubTab === "news") {
      const list = ((S.news && S.news.articles) || []).filter(a => a.hub === h);
      if (box.querySelector("#wn")) { const e = box.querySelector("#en"); if (e) e.innerHTML = list.map(a => newsCard(a)).join(""); return; }
      box.innerHTML = `<div id="en" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-7 gap-y-10">${list.map(a => newsCard(a)).join("")}</div><h2 class="text-lg font-bold ${F.NEWS[h] ? "mt-12" : ""} mb-4">${t("worldNews")}</h2><div id="wn">${busy()}</div><div class="flex flex-wrap gap-3 mt-6">${newsSearch(h)}</div>`;
      fill("wn", async () => {
        let l = I18n.lang === "en" ? [] : await F.loadWorldNews(nameOf(h), I18n.lang).catch(() => []), en = !l.length;
        if (en) l = await F.loadWorldNews(hub.word, "en");
        return (en ? isEnglish("en") : "") + (l.length ? worldNewsHtml(l) + `<p class="text-xs text-slate-400 mt-3">${t("source")}: <a class="text-cyan-400 underline" href="https://www.gdeltproject.org" target="_blank" rel="noopener noreferrer">The GDELT Project ↗</a></p>` : `<p class="text-sm">${t("nothingFound")}</p>`);
      });
    } else if (S.hubTab === "rankings") {
      const lgs = (F.TABLES[h] || { leagues: [] }).leagues; if (lgs.length && !lgs.some(l => l[0] === S.tablePath)) S.tablePath = lgs[0][0];
      box.innerHTML = (F.RANKINGS[h] ? `<div id="wr">${busy()}</div>` : "") + c.rank.map((x, i) => `<section class="mb-10"><h2 class="text-lg font-bold mb-2">${esc(x)}</h2><div id="rk${i}">${busy()}</div></section>`).join("") +
        (lgs.length ? `<h2 class="text-lg font-bold mb-3">${t("pointsTable")}</h2><div class="flex gap-2 overflow-x-auto no-scrollbar mb-4">${lgs.map(l => pill(`data-act="table" data-v="${l[0]}"`, esc(l[1]), l[0] === S.tablePath)).join("")}</div><div id="hub-table">${busy()}</div>` : "");
      if (F.RANKINGS[h]) fill("wr", async () => (await F.loadRankings(h)).map(r => `<section class="mb-10"><h2 class="text-lg font-bold mb-2">${esc(r.name)}</h2>${longTable(["#", t("player"), "Pts"], r.rows)}</section>`).join("") + `<p class="text-xs text-slate-400 -mt-6 mb-8">${t("source")}: ESPN</p>`);
      c.rank.forEach((x, i) => fill(`rk${i}`, wikiTables(x, "rank")));
      if (lgs.length) loadTable(h, S.tablePath);
    } else if (S.hubTab === "leaders") {
      const L = F.LEADERS[h]; if (!L.some(l => l[0] === S.lead)) S.lead = L[0][0];
      box.innerHTML = `<div class="flex gap-2 overflow-x-auto no-scrollbar mb-5">${L.map(l => pill(`data-act="lead" data-v="${l[0]}"`, esc(l[1]), l[0] === S.lead)).join("")}</div><div id="ld">${busy()}</div>`;
      const lg = S.lead;
      fill("ld", async () => { const c = await F.loadLeaders(h, lg); return c.length ? `<div class="grid grid-cols-1 lg:grid-cols-2 gap-6">${c.map(x => `<section><h2 class="text-lg font-bold mb-2">${esc(x.name)}</h2>${tableHtml(["#", t("player"), t("team"), ""], x.rows.slice(0, 10).map((r, i) => [i + 1, { html: r.id ? `<a class="font-semibold hover:underline" href="/player/${h}/${lg}/${esc(r.id)}">${esc(r.name)}</a>` : esc(r.name) }, r.team, { html: `<b class="num">${esc(r.value)}</b>` }]))}</section>`).join("")}</div><p class="text-xs text-slate-400 mt-4">${t("source")}: ESPN</p>` : empty(t("noTable")); });
    } else if (S.hubTab === "history") {
      const hist = hubHistory(h);
      box.innerHTML = `<div id="hs" class="max-w-3xl">${busy()}</div>` + (hist.length ? `<h2 class="text-lg font-bold mt-10 mb-3">${t("historicMatches")}</h2><div class="grid grid-cols-1 sm:grid-cols-2 gap-4">${hist.map(m => `<button onclick="ArchiveCenter.openMatchModal('${esc(m.id)}')" class="panel panel-hover p-4 text-left"><span class="text-xs font-semibold text-amber-400">${esc(m.year)}</span><span class="block font-bold text-white mt-1">${esc(m.event)}</span></button>`).join("")}</div>` : "");
      fill("hs", async () => {
        const a = await W.article(c.main, I18n.lang), b = a && !a.history && a.lang !== "en" ? await W.article(c.main, "en") : null, x = a && a.history ? a : b && b.history ? b : a;
        return x ? isEnglish(x.lang) + `<div lang="${x.lang}">${paras(x.history || x.intro)}</div>` + wikiCredit(x.url, x.title) : empty(t("notAvailable"));
      });
    } else if (S.hubTab === "records") {
      box.innerHTML = c.best.map((x, i) => `<section class="mb-10"><h2 class="text-lg font-bold mb-2">${esc(x)}</h2><div id="bs${i}">${busy()}</div></section>`).join("") + rolls(h).map(([x, head, rows]) => `<section class="mb-10"><h2 class="text-lg font-bold mb-2">${esc(x)}</h2><p class="text-xs text-slate-400 mb-2">${t("refOnly")}</p>${longTable(head, rows)}</section>`).join("");
      c.best.forEach((x, i) => fill(`bs${i}`, wikiTables(x, "best")));
    } else if (S.hubTab === "legends") {
      box.innerHTML = `<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">${hubLegends(h).map(p => `<button onclick="App.selectSearchResultPlayer('${esc(p.id)}')" class="panel panel-hover p-4 text-left"><span class="font-bold text-white block">${esc(p.name)}</span><span class="text-xs text-slate-400 block mt-1">${esc(p.country)} · ${esc(p.era)}</span></button>`).join("")}</div>`;
    } else {
      box.innerHTML = `<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">${hub.links.map(l => `<a href="${esc(l[1])}" target="_blank" rel="noopener noreferrer" class="panel panel-hover p-5 font-bold text-white">${esc(l[0])} ↗<span class="block text-xs font-normal text-slate-400 mt-1">${esc(l[1].replace("https://", ""))}</span></a>`).join("")}</div>`;
    }
  }
  async function loadTable(h, path) {
    let html;
    try {
      const groups = await F.loadTable(h, path);
      html = groups.map(g => `<h3 class="font-bold text-white mb-2 mt-5 first:mt-0">${esc(g.name)}${g.season && !/\d{4}/.test(g.name) ? ` <span class="text-slate-400 font-normal text-sm">${esc(g.season)}</span>` : ""}</h3>` +
        tableHtml(["#", ["f1", "motorsport"].includes(h) && !/construct/i.test(g.name) ? t("player") : t("team"), ...F.TABLES[h].cols.map(c => c[0])], g.rows.map((r, i) => [i + 1, { html: `<span class="flex items-center gap-2">${r.logo ? `<img src="${esc(r.logo)}" alt="" loading="lazy" class="w-5 h-5 object-contain" data-fallback="${esc(initials(r))}">` : ""}${r.id && F.hasTeams(h) ? `<a class="hover:underline" href="/team/${h}/${path.split("/")[1]}/${esc(r.id)}">${esc(r.name)}</a>` : esc(r.name)}</span>` }, ...r.cells]), true)).join("") + `<p class="text-xs text-slate-400 mt-3">${t("source")}: ESPN</p>`;
      if (!groups.length) html = empty(t("noTable"));
    } catch (e) { html = empty(t("notAvailable")); }
    if (S.hub === h && S.tablePath === path && $("hub-table")) $("hub-table").innerHTML = html;
  }
  async function openHub(h) {
    if (!HUBS[h]) h = "football";
    if (S.hub !== h) { S.hubTab = ""; S.league = ""; S.hubShown = 60; }
    if (!S.hubTab) S.hubTab = hasMatches(h) && (!S.scores || F.HUB_EXTRA[h] || allMatches().some(m => m.hub === h)) && [...F.SOURCES, ...F.LATER].some(x => x.hub === h) && allMatches().some(m => m.hub === h) ? "matches" : "overview";
    S.hub = h; renderHub(true); need(h); if (F.NEWS[h]) refreshNews([h]);
    if (F.HUB_EXTRA[h] && !(S.extraAt && Date.now() - S.extraAt[h] < 300000)) {
      S.extraAt = { ...S.extraAt, [h]: Date.now() }; S.extraBusy = h; renderHub();
      const r = await F.loadScores(F.HUB_EXTRA[h]); if (r.failed.length < r.total) S.extra[h] = r.matches; if (S.extraBusy === h) S.extraBusy = ""; renderAll();
    }
  }

  // ---------- match page ----------
  const openMatch = id => { App.go(`/match/${encodeURIComponent(id)}`); };
  const videoCard = v => `<a class="story" href="${esc(v.link)}" target="_blank" rel="noopener noreferrer">${v.image ? `<img class="pic" src="${esc(v.image)}" alt="" loading="lazy" data-fallback="mark">` : `<div class="pic mark">${MARK}</div>`}<h3 class="text-sm mt-2">${esc(v.title)}</h3><p class="meta mt-1">${esc(v.source)} ↗</p></a>`;
  function matchHead(m) {
    return `<div class="panel p-5 sm:p-7"><div class="flex items-center gap-3 flex-wrap"><span class="${tones[m.tone]}">${esc(nice(m.badge))}</span><a class="font-semibold hover:underline" href="/sport/${m.hub}">${esc(m.league)}</a>${m.title ? `<span class="text-slate-400 text-sm">${esc(m.title)}</span>` : ""}</div>
      <h1 class="sr-only">${esc(m.name)}</h1>
      ${m.teams.length ? `<div class="mt-5 space-y-3">${m.teams.map(x => `<div class="flex items-center justify-between gap-4"><span class="flex items-center gap-3 min-w-0">${logo(x, "w-10 h-10")}${x.id && F.hasTeams(m.hub) && m.source === "ESPN" ? `<a class="font-display text-xl sm:text-3xl leading-tight hover:underline" href="/team/${m.hub}/${esc(m.leagueId)}/${esc(x.id)}">${esc(x.name)}</a>` : `<span class="font-display text-xl sm:text-3xl leading-tight">${esc(x.name)}</span>`}</span><span class="num font-bold text-right ${x.score.length > 7 ? "text-lg sm:text-2xl" : "text-3xl sm:text-5xl"}">${esc(x.score)}</span></div>`).join("")}</div>` : `<p class="font-display text-2xl mt-4">${esc(m.name)}</p>`}
      <p class="mt-5">${esc([m.state === "pre" ? whenOf(m) : m.detail, m.state !== "pre" ? dayOf(m) : "", m.venue].filter(Boolean).join(" · "))}</p></div>`;
  }
  function renderMatch() {
    const box = $("match-content"), m = allMatches().find(x => x.id === S.matchId);
    if (!m) { box.innerHTML = S.scores ? empty(t("notAvailable"), `<a class="text-cyan-400 underline" href="/live">${t("allMatches")}</a>`) : S.error ? errorBox() : busy(); return; }
    document.title = `${m.name} | World Sports`;
    const hub = HUBS[m.hub];
    if (box.dataset.id !== `${m.id}|${I18n.lang}`) {
      box.dataset.id = `${m.id}|${I18n.lang}`;
      box.innerHTML = `<div id="m-head"></div><div id="m-body" class="space-y-10 mt-8">${busy()}</div>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-10"><section class="panel p-5"><h2 class="text-lg font-bold mb-3">${t("whereToWatch")}</h2>${m.channels.length ? `<div class="flex flex-wrap gap-2">${m.channels.map(c => `<span class="px-3 py-1.5 rounded-lg bg-slate-800 text-sm">${esc(c.name)}${c.region ? ` <span class="text-slate-400">${esc(c.region.toUpperCase())}</span>` : ""}</span>`).join("")}</div><p class="text-xs text-slate-400 mt-3">${t("source")}: ${esc(m.source)}</p>` : `<p class="text-sm">${t("notAvailable")}</p>`}</section>
        <section class="panel p-5"><h2 class="text-lg font-bold mb-3">${t("source")}</h2><div class="flex flex-wrap gap-3">${m.link ? `<a class="btn" href="${esc(m.link)}" target="_blank" rel="noopener noreferrer">${esc(m.source)} ↗</a>` : ""}<a class="btn-soft" href="${esc(hub.links[0][1])}" target="_blank" rel="noopener noreferrer">${esc(hub.links[0][0])} ↗</a>${["cricket", "football"].includes(m.hub) && m.state !== "post" ? `<button class="btn-soft" onclick="TeamBuilder.open('${esc(m.id)}')">${t("teamBuilder")}</button>` : ""}</div></section></div>`;
      S.detailAt = 0;
    }
    $("m-head").innerHTML = matchHead(m);
    if (!S.detailAt || (m.live && Date.now() - S.detailAt > 55000)) { S.detailAt = Date.now(); loadMatchBody(m); }
  }
  async function loadMatchBody(m) {
    let html = "";
    try {
      const [d, field] = await Promise.all([F.loadDetail(m), F.loadField(m)]);
      const sec = (title, body) => `<section><h2 class="text-xl font-bold mb-3">${title}</h2>${body}</section>`;
      if (d.report) html += sec(t("report"), `<blockquote class="panel p-5 border-l-4 !border-l-[#e2062c]"><p class="font-bold text-lg">${esc(d.report.title)}</p>${d.report.quote ? `<p class="mt-2 leading-relaxed">“${esc(d.report.quote)}”</p>` : ""}<footer class="mt-3 text-sm"><a class="text-cyan-400 font-semibold underline" href="${esc(d.report.link)}" target="_blank" rel="noopener noreferrer">${t("readFull")} – ${esc(d.report.source)} ↗</a></footer></blockquote>`);
      if (d.notes.length) html += `<p class="text-sm text-slate-400">${esc(d.notes.join(" · "))}</p>`;
      if (d.cards.length) html += sec(t("scorecard"), `<div class="grid grid-cols-1 lg:grid-cols-2 gap-6">${d.cards.map(c => `<div><h3 class="font-bold mb-2">${esc(c.team)} · ${t(c.type)}${c.total ? ` <span class="num">${esc(c.total)}</span>` : ""}</h3>${tableHtml(c.head, c.rows.map((r, i) => [{ html: `<b>${esc(r[0])}</b>${c.sub && c.sub[i] ? `<br><span class="text-xs text-slate-400">${esc(c.sub[i])}</span>` : ""}` }, ...r.slice(1)]), "num")}${c.extras ? `<p class="text-xs text-slate-400 mt-1.5">Extras ${esc(c.extras)}</p>` : ""}</div>`).join("")}</div>`);
      if (field.length) html += sec(t("results"), longTable(field.some(x => x.score) ? ["#", t("player"), ""] : ["#", t("player")], field.map(x => field.some(y => y.score) ? [x.pos, x.name, x.score] : [x.pos, x.name])));
      if (d.moments.length) html += sec(t("keyMoments"), `<ol class="panel divide-y divide-slate-800">${d.moments.map(k => `<li class="flex gap-4 px-4 py-3 ${k.big ? "font-semibold" : ""}"><span class="num w-16 flex-shrink-0 text-cyan-400">${esc(k.time)}</span><span>${esc(k.text)}</span></li>`).join("")}</ol>`);
      if (d.talk.length) html += sec(t("commentary"), `<ol class="panel divide-y divide-slate-800 max-h-[30rem] overflow-y-auto" tabindex="0">${d.talk.map(k => `<li class="flex gap-4 px-4 py-2.5 text-sm ${k.big ? "font-bold" : ""}"><span class="num w-14 flex-shrink-0 text-cyan-400">${esc(k.time)}</span><span>${esc(k.text)}</span></li>`).join("")}</ol>`);
      if (d.stats) html += sec(t("teamStats"), tableHtml([d.stats.teams[0], "", d.stats.teams[1]], d.stats.rows.map(r => [r[1], r[0], r[2]]), "vs"));
      if (d.players.length) html += sec(t("playerStats"), d.players.map(p => `<h3 class="font-bold mt-6 first:mt-0 mb-2">${esc([p.team, p.name].filter(Boolean).join(" · "))}</h3>${tableHtml(p.head, p.rows, "num")}`).join(""));
      const gameList = g => `<ul class="text-sm divide-y divide-slate-800">${g.map(x => `<li class="flex items-center gap-3 py-2"><span class="text-slate-400 w-24 flex-shrink-0">${esc(new Date(x.date).toLocaleDateString(I18n.locale(), { day: "numeric", month: "short", year: "2-digit" }))}</span><span class="flex-1 min-w-0 truncate">${x.me ? `${esc(x.me)} ` : ""}${x.at === "@" ? "@" : "v"} ${esc(x.vs)}</span><b class="num">${esc(x.score)}</b>${x.result ? `<span class="badge ${/^w/i.test(x.result) ? "badge-pre" : "badge-post"}">${esc(x.result)}</span>` : ""}</li>`).join("")}</ul>`;
      if (d.form.length) html += sec(t("recentForm"), `<div class="grid grid-cols-1 sm:grid-cols-2 gap-6">${d.form.map(f => `<div class="panel p-4"><h3 class="font-bold mb-1">${esc(f.team)}</h3>${gameList(f.games)}</div>`).join("")}</div>`);
      if (d.h2h.length) html += sec(t("headToHead"), `<div class="panel p-4 max-w-2xl">${gameList(d.h2h)}</div>`);
      if (d.lineups.length) html += sec(t("lineups"), `<div class="grid grid-cols-1 sm:grid-cols-2 gap-6">${d.lineups.map(l => `<div class="panel p-4"><h3 class="font-bold">${esc(l.team)}${l.formation ? ` <span class="text-slate-400 font-normal">${esc(l.formation)}</span>` : ""}</h3><ul class="mt-2 text-sm">${l.players.map(p => `<li class="py-1 flex gap-2 ${p.starter ? "" : "text-slate-400"}"><span class="num w-7">${esc(p.no)}</span><span>${esc(p.name)}</span><span class="text-slate-400 ml-auto">${esc(p.role)}</span></li>`).join("")}</ul></div>`).join("")}</div>`);
      if (d.videos.length) html += sec(t("videos"), `<div class="grid grid-cols-2 lg:grid-cols-4 gap-4">${d.videos.slice(0, 8).map(videoCard).join("")}</div>`);
      if (html) html += `<p class="text-xs text-slate-400">${t("source")}: ${esc(m.source)}</p>`;
      else html = m.state === "pre" ? `<p class="text-sm text-slate-400">${t("reportLater")}</p>` : `<div class="panel p-5"><p>${t("noReport")}</p><div class="flex flex-wrap gap-3 mt-4">${m.link ? `<a class="btn-soft" href="${esc(m.link)}" target="_blank" rel="noopener noreferrer">${esc(m.source)} ↗</a>` : ""}<a class="btn-soft" href="https://news.google.com/search?q=${encodeURIComponent(m.name)}&hl=${I18n.lang}" target="_blank" rel="noopener noreferrer">Google News ↗</a></div></div>`;
    } catch (e) { html = empty(t("notAvailable"), `<button data-act="retry-match" class="text-cyan-400 underline">${t("tryAgain")}</button>`); S.detailAt = 0; }
    if (S.matchId === m.id && $("m-body")) $("m-body").innerHTML = html;
  }
  function showMatch(id) { S.matchId = id; renderMatch(); const h = id.split("-")[0]; if (F.HUB_EXTRA[h] && !S.extra[h] && !allMatches().some(m => m.id === id)) F.loadScores(F.HUB_EXTRA[h]).then(r => { S.extra[h] = r.matches; if (S.matchId === id) renderMatch(); }); }

  // ---------- team and player pages ----------
  async function showTeam(hub, league, id) {
    const box = $("team-content"), key = `team/${hub}/${league}/${id}/${I18n.lang}`; box.dataset.key = key; box.innerHTML = busy();
    try {
      const x = await F.loadTeam(hub, league, id); if (box.dataset.key !== key) return; if (!x || !x.name) throw new Error("no team");
      if (!x.matches.length) x.matches = allMatches().filter(m => m.hub === hub && m.teams.some(k => k.id === String(id)));
      S.teamMatches = x.matches; document.title = `${x.name} | World Sports`;
      const live = x.matches.filter(m => m.live), next = x.matches.filter(m => m.state === "pre").sort((a, b) => Date.parse(a.start) - Date.parse(b.start)), past = x.matches.filter(m => m.state === "post").sort((a, b) => Date.parse(b.start) - Date.parse(a.start));
      const block = (title, l) => l.length ? `<section class="mt-10"><h2 class="text-xl font-bold mb-3">${title}</h2><div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">${l.slice(0, 9).map(matchCard).join("")}</div></section>` : "";
      box.innerHTML = `<div class="flex items-center gap-5">${logo({ logo: x.logo, name: x.name }, "w-20 h-20")}<div><h1 class="h-section">${esc(x.name)}</h1><p class="text-slate-400 mt-1">${esc([x.standing, x.record].filter(Boolean).join(" · "))}</p><a class="text-cyan-400 font-semibold text-sm" href="/sport/${hub}">${esc(nameOf(hub))}</a></div></div>
        ${block(t("live"), live)}${block(t("upcoming"), next)}${block(t("results"), past)}
        ${x.squad.length ? `<section class="mt-10"><h2 class="text-xl font-bold mb-3">${t("squad")}</h2>${tableHtml(["#", t("player"), "", ""], x.squad.map(p => [p.no, { html: p.id ? `<a class="font-semibold hover:underline" href="/player/${hub}/${esc(league)}/${esc(p.id)}">${esc(p.name)}</a>` : esc(p.name) }, p.role, p.from]))}</section>` : `<p class="text-sm text-slate-400 mt-8">${t("squad")}: ${t("notAvailable")}</p>`}<p class="text-xs text-slate-400 mt-4">${t("source")}: ESPN</p>`;
    } catch (e) { if (box.dataset.key === key) box.innerHTML = empty(t("notAvailable"), `<a class="text-cyan-400 underline" href="/sport/${HUBS[hub] ? hub : "football"}">${t("allSports")}</a>`); }
  }
  async function showPlayer(hub, league, id) {
    const box = $("team-content"), key = `player/${hub}/${league}/${id}/${I18n.lang}`; box.dataset.key = key; box.innerHTML = busy();
    try {
      const p = await F.loadPlayer(hub, league, id); if (box.dataset.key !== key) return; if (!p) throw new Error("no player");
      document.title = `${p.name} | World Sports`;
      box.innerHTML = `<div class="flex items-center gap-5 flex-wrap">${p.photo ? `<img src="${esc(p.photo)}" alt="" class="w-28 h-28 object-cover rounded-full bg-slate-800" data-fallback="${esc(initials(p))}">` : ""}<div><h1 class="h-section">${esc(p.name)}</h1><p class="text-slate-400 mt-1">${esc([p.role, p.nation, p.age, p.height].filter(Boolean).join(" · "))}</p>${p.team ? `<a class="text-cyan-400 font-semibold" href="/team/${hub}/${esc(league)}/${esc(p.teamId)}">${esc(p.team)}</a>` : ""}</div></div>
        ${p.stats.length ? `<section class="mt-8"><h2 class="text-xl font-bold mb-3">${esc(p.season || t("playerStats"))}</h2><div class="grid grid-cols-2 sm:grid-cols-4 gap-3">${p.stats.map(x => `<div class="panel p-4"><div class="num font-bold text-2xl">${esc(x[1])}</div><div class="text-sm text-slate-400 mt-1">${esc(x[0])}</div></div>`).join("")}</div></section>` : ""}
        ${p.videos.length ? `<section class="mt-10"><h2 class="text-xl font-bold mb-3">${t("videos")}</h2><div class="grid grid-cols-2 lg:grid-cols-4 gap-4">${p.videos.map(videoCard).join("")}</div></section>` : ""}
        <section class="mt-10 max-w-3xl"><h2 class="text-xl font-bold mb-3">${t("overview")}</h2><div id="pl-text"></div></section>
        <p class="text-xs text-slate-400 mt-6">${t("source")}: ${p.link ? `<a class="text-cyan-400 underline" href="${esc(p.link)}" target="_blank" rel="noopener noreferrer">ESPN ↗</a>` : "ESPN"}</p>`;
      articleInto("pl-text", p.name, { football: /football|soccer/i, nfl: /american football|quarterback|NFL/i, icehockey: /hockey/i }[hub] || new RegExp(hub, "i"));
    } catch (e) { if (box.dataset.key === key) box.innerHTML = empty(t("notAvailable")); }
  }

  // ---------- loading ----------
  function renderAll() {
    [() => window.TeamBuilder && TeamBuilder.renderMatches(), renderRail, renderCategories, renderHero, renderStrip, renderHomeNews, renderLive, renderNews, () => { if (App.currentView === "sport") renderHub(); }, () => { if (App.currentView === "match") renderMatch(); }].forEach(f => { try { f(); } catch (e) { console.warn("Render problem:", e); } });
  }
  // Every source keeps its own last answer, so one that fails never empties the page.
  const keyOf = x => `${x.sport || x.path}|${x.add || 0}`, SRCS = S.src = {};
  async function load(list) {
    const got = await Promise.all(list.map(async x => { const r = await F.loadScores([x]); if (!r.failed.length) SRCS[keyOf(x)] = { x, matches: r.matches }; return r.failed[0]; }));
    return got.filter(Boolean);
  }
  async function refresh(all) {
    if (S.loading) return; S.loading = true;
    try {
      // After the first load only sports with a match in play, or about to start, are asked again each minute.
      const soon = Date.now() + 3e5, busySrc = Object.values(SRCS).filter(s => s.matches.some(m => m.live || (m.state === "pre" && !m.timeTBD && Date.parse(m.start) < soon))).map(s => s.x);
      const list = all || !S.scores ? F.SOURCES : busySrc; if (!list.length) return;
      let failed = await load(list), whole = failed.length === list.length;
      // If visitors' browsers cannot reach the feed, use our own server when one is running.
      if (whole && !S.scores) try { const x = await fetch("/api/all-live-games"); if (x.ok) { const r = await x.json(); SRCS.api = { x: {}, matches: r.matches }; failed = r.failed; whole = false; } } catch (e) { /* handled below */ }
      S.stale = whole && !!S.scores; S.error = whole && !S.scores;
      if (!whole) S.scores = { updatedAt: new Date().toISOString(), failed };
    } finally { S.loading = false; }
    renderAll();
  }
  // Loads the other leagues when a page needs them, at most once in 10 minutes each.
  const asked = {}, waiting = new Set(), pending = hub => [...waiting].some(x => !hub || x.hub === hub || x.type === "header");
  async function need(hub) {
    const list = F.LATER.filter(x => (!hub || x.hub === hub) && !(Date.now() - asked[keyOf(x)] < 6e5)); if (!list.length) return;
    list.forEach(x => { asked[keyOf(x)] = Date.now(); waiting.add(x); }); renderAll();
    const failed = await load(list).finally(() => list.forEach(x => waiting.delete(x)));
    if (failed.length) list.forEach(x => { if (!SRCS[keyOf(x)]) delete asked[keyOf(x)]; }); renderAll();
  }
  const HOME_NEWS = ["cricket", "football", "f1", "basketball", "tennis", "nfl"], newsAt = {};
  async function refreshNews(hubs = HOME_NEWS, force) {
    const lang = I18n.lang, list = hubs.filter(h => F.NEWS[h] && (force || !(Date.now() - newsAt[h] < 6e5))); if (!list.length) return;
    list.forEach(h => { newsAt[h] = Date.now(); });
    const r = await F.loadNews(list, lang); if (lang !== I18n.lang) return;
    const bad = new Set(r.failed.map(f => f.hub)); bad.forEach(h => { delete newsAt[h]; });
    S.newsError = !r.articles.length && !S.news;
    if (r.articles.length) S.news = { articles: [...((S.news && S.news.articles) || []).filter(a => !list.includes(a.hub) || bad.has(a.hub)), ...r.articles].sort((a, b) => Date.parse(b.date) - Date.parse(a.date)) };
    renderAll();
  }

  const actions = {
    match: d => openMatch(d.id), "retry-match": () => { S.detailAt = 0; renderMatch(); }, league: d => { S.league = d.v; S.hubShown = 60; renderHub(true); }, "hub-more": () => { S.hubShown = (S.hubShown || 60) + 60; renderHub(true); }, lead: d => { S.lead = d.v; renderHub(true); }, "clear-date": () => { S.day = ""; $("live-date").value = ""; renderLive(); }, cat: d => { S.cat = d.v; renderSports(); },
    "slide-to": d => { S.slide = Number(d.n); renderHero(); },
    "home-sport": d => { S.sport = d.v; renderStrip(); }, "home-status": d => { S.status = d.v; renderStrip(); },
    "live-sport": d => { S.liveSport = d.v; S.liveShown = 30; renderLive(); }, "live-status": d => { S.liveStatus = d.v; S.liveShown = 30; renderLive(); },
    more: () => { S.liveShown += 30; renderLive(); }, "news-sport": d => { S.newsSport = d.v; renderNews(); },
    "hub-tab": d => { S.hubTab = d.v; renderHub(true); }, table: d => { S.tablePath = d.v; document.querySelectorAll("[data-act=table]").forEach(b => { const on = b.dataset.v === d.v; b.classList.toggle("pill-on", on); b.setAttribute("aria-pressed", on); }); $("hub-table").innerHTML = busy(); loadTable(S.hub, d.v); },
    retry: () => { S.error = false; renderAll(); refresh(true); }, "retry-news": () => { S.newsError = false; renderAll(); refreshNews(undefined, true); }
  };

  window.Main = {
    HUBS, RANKED, need, allNews: () => refreshNews(Object.keys(F.NEWS)), esc, current, nameOf, openHub, openMatch, showMatch, showTeam, showPlayer, wikiInto, articleInto, matches: allMatches, articles: () => (S.news && S.news.articles) || [],
    async setLanguage() {
      S.catKey = ""; localNames = {}; S.detailAt = 0; ArchiveCenter.render(); renderAll(); const had = [...new Set([...HOME_NEWS, ...Object.keys(newsAt)])]; S.news = null; refreshNews(had, true);
      const lang = I18n.lang; try { const n = await W.names(RANKED.map(h => HUBS[h].wiki.main), lang); if (lang === I18n.lang) { localNames = n; S.catKey = ""; renderAll(); } } catch (e) { /* English names stay */ }
    },
    init() {
      $("sports-q").addEventListener("input", renderSports);
      $("live-date").addEventListener("change", e => pickDate(e.target.value));
      document.addEventListener("click", e => {
        const el = e.target.closest("[data-act]");
        if (el && actions[el.dataset.act]) actions[el.dataset.act](el.dataset);
      });
      // A picture that fails to load is replaced by initials or the sport's icon.
      document.addEventListener("error", e => {
        const img = e.target; if (!img.matches || !img.matches("img[data-fallback]")) return;
        const box = document.createElement("span"); box.setAttribute("aria-hidden", "true");
        if (img.dataset.fallback === "mark") { box.className = "pic mark"; box.innerHTML = MARK; } else { box.className = `mono-mark ${img.className} ${img.classList.contains("crest") ? "text-3xl" : "text-[11px]"}`; box.textContent = img.dataset.fallback; }
        img.replaceWith(box);
      }, true);
      renderAll(); refresh().then(() => setTimeout(() => need("cricket").then(() => need("football")).then(() => need("basketball")), 1500)); refreshNews();
      setInterval(() => { if (!document.hidden) refresh(); }, 60000);
      setInterval(() => { if (!document.hidden) { refresh(true); if (["live", "sports"].includes(App.currentView)) need(); } }, 600000);
      setInterval(() => { if (!document.hidden) refreshNews(); }, 600000);
      document.addEventListener("visibilitychange", () => { if (!document.hidden && S.scores && Date.now() - Date.parse(S.scores.updatedAt) > 60000) refresh(); });
    }
  };
})();
