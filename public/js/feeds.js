// WORLD SPORTS - live data layer. Runs in the browser and in Node (server.js, tests).
// Rule 1: nothing in this file invents a match. Every record comes from a feed response.
(function (root) {
  const API = "https://site.api.espn.com/apis";
  const HOUR = 36e5;

  // type "header": every current league of the sport in one call. type "scoreboard": one league per call.
  // The header feed already contains EVERY league ESPN has for that sport on that day (football alone has 220).
  const HEADER = { cricket: "cricket", football: "soccer", tennis: "tennis", icehockey: "hockey", baseball: "baseball", rugby: "rugby", mma: "mma" };
  // ESPN's day is a New York day, so tomorrow is asked for too. That way matches in Asia are not missed.
  const usDay = add => new Date(Date.now() + add * 24 * HOUR).toLocaleDateString("en-CA", { timeZone: "America/New_York" }).replace(/-/g, "");
  const head = add => Object.entries(HEADER).map(([hub, sport]) => ({ hub, type: "header", sport, add }));
  const board = (hub, path, query) => ({ hub, type: "scoreboard", path, query });
  // Asked for when the site opens.
  const SOURCES = [...head(0), board("basketball", "basketball/nba"), board("nfl", "football/nfl")];
  // Asked for when a page needs them: tomorrow's matches and every other current ESPN league.
  const LATER = [
    ...head(1),
    { ...board("basketball", "basketball/nba"), add: 1 }, board("basketball", "basketball/nba-development"), board("basketball", "basketball/mens-college-basketball", "groups=50&limit=400"), board("basketball", "basketball/womens-college-basketball", "groups=50&limit=400"), board("basketball", "basketball/nbl"), board("basketball", "basketball/wnba"), board("basketball", "basketball/fiba"),
    board("nfl", "football/college-football", "groups=80&limit=300"), board("nfl", "football/ufl"), board("nfl", "football/cfl"),
    ...["pga", "eur", "lpga", "liv", "champions-tour", "ntw", "tgl", "wtgl"].map(x => board("golf", `golf/${x}`)),
    board("f1", "racing/f1"), ...["nascar-premier", "nascar-secondary", "nascar-truck", "irl"].map(x => board("motorsport", `racing/${x}`)),
    ...["mens-college-volleyball", "womens-college-volleyball"].map(x => board("volleyball", `volleyball/${x}`)),
    ...["nll", "pll", "mens-college-lacrosse", "womens-college-lacrosse"].map(x => board("lacrosse", `lacrosse/${x}`)),
    ...["mens-college-water-polo", "womens-college-water-polo"].map(x => board("water-polo", `water-polo/${x}`)),
    board("afl", "australian-football/afl"), board("rugby", "rugby-league/3"), board("hockey", "field-hockey/womens-college-field-hockey"), board("baseball", "baseball/college-softball")
  ];

  // Loaded only when a visitor opens that sport's page.
  const HUB_EXTRA = {
    football: ["soccer/uefa.champions", "soccer/esp.1", "soccer/ita.1", "soccer/ger.1", "soccer/fra.1", "soccer/ind.1", "soccer/usa.1"]
      .map(path => ({ hub: "football", type: "scoreboard", path })),
    rugby: ["rugby/242041", "rugby/180659", "rugby/271937"].map(path => ({ hub: "rugby", type: "scoreboard", path })),
    mma: [{ hub: "mma", type: "scoreboard", path: "mma/ufc" }]
  };

  // TheSportsDB (community database): sports ESPN does not cover. One request per sport and day, only on that sport's page.
  const DB = { volleyball: "Volleyball", handball: "Handball", hockey: "Field_Hockey", badminton: "Badminton", kabaddi: "Kabaddi", tabletennis: "Table_Tennis", snooker: "Snooker", darts: "Darts" };
  Object.entries(DB).forEach(([hub, sport]) => { HUB_EXTRA[hub] = [0, 1].map(day => ({ hub, type: "sportsdb", sport, day })); });

  const NEWS = {
    cricket: "cricket/8048", football: "soccer/all", basketball: "basketball/nba", nfl: "football/nfl", tennis: "tennis/atp",
    f1: "racing/f1", icehockey: "hockey/nhl", baseball: "baseball/mlb", mma: "mma/ufc", golf: "golf/pga", rugby: "rugby/267979"
  };

  const sourceUrl = s => s.type === "sportsdb"
    ? `https://www.thesportsdb.com/api/v1/json/123/eventsday.php?d=${new Date(Date.now() + s.day * 24 * HOUR).toISOString().slice(0, 10)}&s=${s.sport}`
    : s.type === "header"
      ? `${API}/v2/scoreboard/header?sport=${s.sport}${s.date || s.add ? `&dates=${s.date || usDay(s.add)}` : ""}`
      : `${API}/site/v2/sports/${s.path}/scoreboard?${[s.query, s.date || s.add ? `dates=${s.date || usDay(s.add)}` : ""].filter(Boolean).join("&")}`;

  const safeUrl = u => {
    if (typeof u !== "string") return "";
    const v = u.replace(/^http:\/\//i, "https://");
    return /^https:\/\/[^\s"'<>]+$/i.test(v) ? v : "";
  };
  const hex = c => (/^[0-9a-f]{6}$/i.test(c || "") ? `#${c}` : "");
  const text = v => (v === undefined || v === null ? "" : String(v)).trim();

  // Decides the badge. "LIVE" is only possible when the feed itself says the match is in progress.
  function badgeFor(state, words, start, end, hub, now) {
    const w = words.toLowerCase();
    if (/postpon/.test(w)) return { state: "post", live: false, tone: "off", badge: "POSTPONED" };
    if (/cancel|abandon|forfeit/.test(w)) return { state: "post", live: false, tone: "off", badge: /cancel/.test(w) ? "CANCELLED" : /abandon/.test(w) ? "ABANDONED" : "FORFEIT" };
    // Some feeds open a match early. It is not live until it has really started.
    if (state === "in" && (start > now || /(scheduled|yet|due) to (begin|start)|start delayed|not started/.test(w))) state = "pre";
    if (state === "pre") {
      return now - start > 6 * HOUR
        ? { state: "unknown", live: false, tone: "off", badge: "AWAITING UPDATE" }
        : { state, live: false, tone: "pre", badge: "UPCOMING" };
    }
    if (state === "post") return { state, live: false, tone: "post", badge: "RESULT" };
    if (state !== "in") return { state: "unknown", live: false, tone: "off", badge: "AWAITING UPDATE" };

    const multiDay = ["cricket", "golf", "tennis"].includes(hub);
    const limit = multiDay ? (end || start + 6 * 24 * HOUR) + 24 * HOUR : start + 12 * HOUR;
    if (start && now > limit) return { state: "unknown", live: false, tone: "off", badge: "AWAITING UPDATE" };

    const pause = w.match(/stumps|lunch|\btea\b|drinks|innings break|half[ -]?time|end of (the )?\w+|rain|bad light|delay\w*|suspend\w*|interrupt\w*/);
    if (pause) return { state, live: true, tone: "break", badge: pause[0].toUpperCase().slice(0, 18) };
    return { state, live: true, tone: "live", badge: "LIVE" };
  }

  function channelsOf(ev, comp) {
    const out = [];
    (ev.broadcasts || []).forEach(b => b && b.name && out.push({ name: text(b.name), type: text(b.type), region: text(b.region) }));
    ((comp && comp.geoBroadcasts) || []).forEach(b => b && b.media && out.push({
      name: text(b.media.shortName), type: text(b.type && b.type.shortName), region: text(b.region)
    }));
    const seen = new Set();
    return out.filter(c => c.name && !seen.has(c.name) && seen.add(c.name));
  }

  function makeMatch(m, now) {
    const start = Date.parse(m.start) || 0;
    const b = badgeFor(m.state, `${m.typeName} ${m.summary} ${/(scheduled|yet|due) to (begin|start)|not started/i.test(m.detail) ? m.detail : ""}`, start, Date.parse(m.end) || 0, m.hub, now);
    if (b.state === "pre") m.teams.forEach(x => { x.score = ""; });
    return {
      id: `${m.hub}-${m.id}`, hub: m.hub, league: text(m.league), leagueId: text(m.leagueId), title: text(m.title), name: m.teams.length === 2 && m.teams[0].name && m.teams[1].name ? `${m.teams[0].name} vs ${m.teams[1].name}` : text(m.name), eventId: text(m.eventId),
      state: b.state, live: b.live, tone: b.tone, badge: b.badge, detail: text(m.detail), start: start ? new Date(start).toISOString() : "",
      timeTBD: m.timeTBD === true, venue: text(m.venue), teams: m.teams, channels: m.channels, link: safeUrl(m.link),
      international: !!m.international, source: m.source || "ESPN"
    };
  }

  function parseHeader(json, src, now) {
    const out = [];
    ((json && json.sports) || []).forEach(sp => (sp.leagues || []).forEach(lg => (lg.events || []).forEach(ev => {
      const st = ev.fullStatus || {}, type = st.type || {};
      const comps = ev.competitors || [];
      if (comps.length < 2) return;
      out.push(makeMatch({
        id: ev.competitionId || ev.id, hub: src.hub, eventId: ev.id, league: lg.name, leagueId: lg.slug || lg.id, name: ev.name,
        title: ev.title || ev.note || (ev.competitionType && ev.competitionType.text) || "",
        state: ev.status || type.state, typeName: `${type.name || ""} ${type.description || ""}`, summary: `${ev.summary || ""} ${st.summary || ""}`,
        detail: st.longSummary || st.summary || type.detail || ev.summary, start: ev.date, end: ev.endDate, timeTBD: type.detail === "TBD",
        venue: ev.location, link: ev.link, international: comps.every(c => c.isNational === true), channels: channelsOf(ev),
        teams: comps.map(c => ({ id: text(c.id), name: text(c.displayName), short: text(c.abbreviation || c.name), logo: safeUrl(c.logo), color: hex(c.color), score: ev.status === "pre" ? "" : text(c.score), winner: c.winner === true }))
      }, now));
    })));
    return out;
  }

  function parseScoreboard(json, src, now) {
    const league = ((json && json.leagues) || [])[0] || {};
    const field = ["f1", "golf", "motorsport"].includes(src.hub);
    return ((json && json.events) || []).map(ev => {
      const all = ev.competitions || [];
      const stateOf = c => (((c.status || ev.status || {}).type) || {}).state;
      const comp = field
        ? all.find(c => stateOf(c) === "in") || all.find(c => stateOf(c) === "pre") || all[all.length - 1]
        : all[0];
      if (!comp) return null;
      const st = comp.status || ev.status || {}, type = st.type || {};
      let comps = [...(comp.competitors || [])];
      if (field) comps = comps.sort((a, b) => (a.order || 99) - (b.order || 99)).slice(0, type.state === "pre" ? 0 : 3);
      else comps.sort((a, b) => (a.homeAway === "home" ? 0 : 1) - (b.homeAway === "home" ? 0 : 1));
      const session = src.hub === "f1" && comp.type ? { FP1: "Practice 1", FP2: "Practice 2", FP3: "Practice 3", Qual: "Qualifying", SS: "Sprint Qualifying", SR: "Sprint" }[comp.type.abbreviation] || text(comp.type.abbreviation) : "";
      const links = ev.links || [];
      const stage = comp.notes && comp.notes[0] && comp.notes[0].headline;
      return makeMatch({
        id: comp.id || ev.id, hub: src.hub, eventId: ev.id, league: league.name || src.path, leagueId: src.path.split("/")[1], name: ev.name, title: session || stage || "", state: type.state,
        typeName: `${type.name || ""} ${type.description || ""}`, summary: "", detail: type.state === "pre" ? "" : type.detail || type.description, start: comp.date || ev.date, end: ev.endDate,
        timeTBD: comp.timeValid === false, venue: (comp.venue && comp.venue.fullName) || (ev.circuit && ev.circuit.fullName) || "",
        link: links[0] && links[0].href, channels: channelsOf({}, comp),
        teams: comps.map(c => {
          const who = c.team || c.athlete || {};
          return {
            id: text(who.id || c.id), name: text(who.displayName), short: text(who.abbreviation || who.shortName), logo: safeUrl(who.logo || (who.flag && who.flag.href)), color: hex(who.color),
            score: type.state === "pre" ? "" : src.hub === "f1" || src.hub === "motorsport" ? `P${c.order}` : text(c.score) + (c.shootoutScore !== undefined ? ` (${c.shootoutScore})` : ""),
            winner: c.winner === true
          };
        })
      }, now);
    }).filter(Boolean);
  }

  function parseSportsDb(json, src, now) {
    return ((json && json.events) || []).filter(e => e && e.idEvent).map(e => {
      const st = text(e.strStatus), start = e.strTimestamp ? `${e.strTimestamp.replace(/Z$/, "")}Z` : e.dateEvent;
      const pre = !st || /^(NS|not started|scheduled)$/i.test(st), post = /^(FT|AET|AOT|AP|finished|match finished|final)$/i.test(st);
      const m = makeMatch({
        id: `db${e.idEvent}`, eventId: e.idEvent, hub: src.hub, league: e.strLeague, leagueId: e.idLeague, name: e.strEvent, title: e.intRound > 0 && e.intRound < 100 ? `Round ${e.intRound}` : "",
        state: /postp|canc|aband/i.test(st) ? "post" : pre ? "pre" : post ? "post" : "in", typeName: st, summary: "", detail: post ? "Final" : st, start, timeTBD: !e.strTime || /^00:00/.test(e.strTime),
        venue: e.strVenue, link: `https://www.thesportsdb.com/event/${encodeURIComponent(e.idEvent)}`, channels: [], source: "TheSportsDB",
        teams: e.strHomeTeam && e.strAwayTeam ? [["Home", e.strHomeTeam], ["Away", e.strAwayTeam]].map(([k, name]) => ({ id: "", name: text(name), short: "", logo: safeUrl(e[`str${k}TeamBadge`]), color: "", score: pre ? "" : text(e[`int${k}Score`]), winner: false })) : []
      }, now);
      // This database updates with a delay, so a match in play is never called LIVE here.
      if (m.state === "in") Object.assign(m, now - Date.parse(m.start) > 4 * HOUR
        ? { state: "unknown", live: false, tone: "off", badge: "AWAITING UPDATE" } : { tone: "break", badge: "IN PLAY", detail: `${st} · score may be delayed` });
      return m;
    });
  }

  const PARSERS = { header: parseHeader, scoreboard: parseScoreboard, sportsdb: parseSportsDb };
  const parse = (json, src, now = Date.now()) => PARSERS[src.type](json, src, now);

  async function getJson(url, ms = 12000) {
    const ctl = new AbortController();
    const t = setTimeout(() => ctl.abort(), ms);
    try {
      const res = await fetch(url, { signal: ctl.signal });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return await res.json();
    } finally { clearTimeout(t); }
  }

  const rank = m => (m.tone === "live" ? 0 : m.live ? 1 : m.state === "pre" ? 2 : m.state === "post" ? 3 : 4);
  const weight = m => (m.international ? 4 : 0) + (/\bIndia\b/.test(m.name) && m.international ? 3 : 0) +
    (/world cup|champions league|olympic/i.test(m.league) ? 4 : 0) +
    (/^(english premier league|spanish laliga|indian premier league|national (basketball|football) (association|league)|big bash|indian super|formula 1|atp|wta|ultimate)/i.test(m.league) ? 3 : 0);
  function sortMatches(list) {
    return [...list].sort((a, b) => rank(a) - rank(b) || weight(b) - weight(a) ||
      (a.state === "post" ? Date.parse(b.start) - Date.parse(a.start) : Date.parse(a.start) - Date.parse(b.start)) || 0);
  }

  // One failing source never breaks the rest (Rule 8). Failures are reported, not hidden.
  async function loadScores(sources = SOURCES) {
    const failed = [];
    const parts = await Promise.all(sources.map(async s => {
      try { return parse(await getJson(sourceUrl(s)), s); }
      catch (e) { failed.push({ hub: s.hub, source: s.sport || s.path, error: e.message }); return []; }
    }));
    const byId = new Map();
    parts.flat().forEach(m => byId.has(m.id) || byId.set(m.id, m));
    return { updatedAt: new Date().toISOString(), total: sources.length, failed, matches: sortMatches([...byId.values()]) };
  }

  function parseNews(json, hub) {
    return ((json && json.articles) || []).map(a => {
      const img = (a.images || []).find(i => safeUrl(i.url)) || {};
      return {
        id: `${hub}-${a.id}`, hub, title: text(a.headline), summary: text(a.description), date: a.published || "",
        image: safeUrl(img.url), credit: text(img.credit).replace(/^\(?\s*(photo(graph)?\s*(by|:)\s*)?|\)$/gi, ""), link: safeUrl(a.links && a.links.web && a.links.web.href), source: "ESPN"
      };
    }).filter(a => a.title && a.link);
  }

  // ESPN publishes these feeds in English, Spanish and Portuguese only.
  async function loadNews(hubs = Object.keys(NEWS), lang = "en") {
    const l = ["es", "pt"].includes(lang) ? `&lang=${lang}` : "";
    const failed = [];
    const parts = await Promise.all(hubs.filter(h => NEWS[h]).map(async h => {
      try { return parseNews(await getJson(`${API}/site/v2/sports/${NEWS[h]}/news?limit=12${l}`), h).slice(0, 12); }
      catch (e) { failed.push({ hub: h, error: e.message }); return []; }
    }));
    const seen = new Set();
    const articles = parts.flat().sort((a, b) => Date.parse(b.date) - Date.parse(a.date)).filter(a => !seen.has(a.link) && seen.add(a.link));
    return { failed, articles };
  }

  const WDL = [["P", "gamesPlayed"], ["W", "wins"], ["D", "ties"], ["L", "losses"], ["GD", "pointDifferential"], ["Pts", "points"]];
  const PCT = [["W", "wins"], ["L", "losses"], ["Pct", "winPercent"], ["Diff", "pointDifferential"]];
  const RACE = [["Pts", "championshipPts"], ["Wins", "wins"], ["Top 5", "top5"]];
  const TABLES = {
    football: { cols: WDL, order: ["rank", 1], leagues: [["soccer/eng.1", "Premier League"], ["soccer/esp.1", "LaLiga"], ["soccer/ita.1", "Serie A"], ["soccer/ger.1", "Bundesliga"], ["soccer/fra.1", "Ligue 1"], ["soccer/uefa.champions", "Champions League"], ["soccer/uefa.europa", "Europa League"], ["soccer/ind.1", "Indian Super League"], ["soccer/ind.2", "Indian second division"], ["soccer/eng.2", "English Championship"], ["soccer/por.1", "Portugal"], ["soccer/ned.1", "Netherlands"], ["soccer/ksa.1", "Saudi Pro League"], ["soccer/bra.1", "Brazil"], ["soccer/arg.1", "Argentina"], ["soccer/mex.1", "Mexico"], ["soccer/usa.1", "MLS"], ["soccer/jpn.1", "J.League"]] },
    cricket: { cols: [["P", "matchesPlayed"], ["W", "matchesWon"], ["L", "matchesLost"], ["NR", "noresult"], ["NRR", "netrr"], ["Pts", "matchPoints"]], order: ["rank", 1], leagues: [["cricket/8044", "Big Bash League"], ["cricket/8048", "IPL"]] },
    basketball: { cols: PCT, order: ["winPercent", -1], leagues: [["basketball/nba", "NBA"], ["basketball/wnba", "WNBA"], ["basketball/nba-development", "NBA G League"], ["basketball/nbl", "NBL Australia"]] },
    nfl: { cols: PCT, order: ["winPercent", -1], leagues: [["football/nfl", "NFL"], ["football/college-football", "College football"], ["football/ufl", "UFL"]] },
    icehockey: { cols: [["P", "gamesPlayed"], ["W", "wins"], ["L", "losses"], ["OTL", "otLosses"], ["Pts", "points"]], order: ["points", -1], leagues: [["hockey/nhl", "NHL"], ["hockey/pwhl", "PWHL"]] },
    baseball: { cols: PCT, order: ["winPercent", -1], leagues: [["baseball/mlb", "MLB"]] },
    f1: { cols: [["Pts", "championshipPts"]], order: ["rank", 1], leagues: [["racing/f1", "Formula 1"]] },
    motorsport: { cols: RACE, order: ["rank", 1], leagues: [["racing/nascar-premier", "NASCAR Cup"], ["racing/irl", "IndyCar"], ["racing/nascar-secondary", "NASCAR O'Reilly"], ["racing/nascar-truck", "NASCAR Trucks"]] },
    rugby: { cols: [["P", "gamesPlayed"], ["W", "gamesWon"], ["D", "gamesDrawn"], ["L", "gamesLost"], ["Pts", "points"]], order: ["rank", 1], leagues: [["rugby/267979", "Premiership Rugby"], ["rugby/270557", "United Rugby Championship"], ["rugby/270559", "French Top 14"], ["rugby/271937", "Champions Cup"], ["rugby-league/3", "Rugby league (NRL)"]] },
    afl: { cols: [["P", "gamesPlayed"], ["W", "wins"], ["D", "ties"], ["L", "losses"], ["Pts", "points"]], order: ["points", -1], leagues: [["australian-football/afl", "AFL"]] },
    lacrosse: { cols: PCT, order: ["winPercent", -1], leagues: [["lacrosse/nll", "NLL"], ["lacrosse/pll", "PLL"]] }
  };

  function parseTable(json, hub) {
    const cfg = TABLES[hub];
    const groups = json && json.standings ? [json] : (json && json.children) || [];
    return groups.map(g => {
      const rows = ((g.standings && g.standings.entries) || []).map(e => {
        const s = {}; (e.stats || []).forEach(x => { s[x.name] = x; });
        const who = e.team || e.athlete || {};
        const o = s[cfg.order[0]] || {};
        const logo = who.logos && who.logos[0] ? who.logos[0].href : who.flag && who.flag.href;
        return { id: e.team ? text(who.id) : "", name: text(who.displayName), logo: safeUrl(logo), sort: Number(o.value !== undefined ? o.value : o.displayValue) || 0, cells: cfg.cols.map(c => text(s[c[1]] && s[c[1]].displayValue) || "-"), played: !(s.gamesPlayed && Number(s.gamesPlayed.value) === 0) };
      }).sort((a, b) => (a.sort - b.sort) * cfg.order[1]);
      return { name: text(g.name), season: text(g.standings && g.standings.seasonDisplayName), rows };
    })  .filter(g => g.rows.some(r => r.played));
  }
  // ---------- one match in full: scorecard, statistics, line-ups, key moments, report link, videos ----------
  const SPORT_PATH = { cricket: "cricket", football: "soccer", basketball: "basketball", nfl: "football", icehockey: "hockey", rugby: "rugby", baseball: "baseball", lacrosse: "lacrosse", volleyball: "volleyball", afl: "australian-football" };
  function parseDetail(d) {
    const out = { cards: [], stats: null, players: [], moments: [], talk: [], form: [], h2h: [], lineups: [], report: null, videos: [], notes: [] };
    if (!d || typeof d !== "object") return out;
    (d.matchcards || []).forEach(c => {
      const P = c.playerDetails || []; if (!P.length) return;
      if (/batting/i.test(c.headline)) out.cards.push({ type: "batting", team: text(c.teamName), innings: text(c.inningsNumber), total: `${text(c.runs)} ${text(c.total)}`.trim(), extras: text(c.extras), head: ["", "R", "B", "4s", "6s"], rows: P.map(p => [text(p.playerName), text(p.runs), text(p.ballsFaced), text(p.fours), text(p.sixes)]), sub: P.map(p => text(p.dismissal)) });
      else if (/bowling/i.test(c.headline)) out.cards.push({ type: "bowling", team: text(c.teamName), innings: text(c.inningsNumber), total: "", head: ["", "O", "M", "R", "W", "Econ"], rows: P.map(p => [text(p.playerName), text(p.overs), text(p.maidens), text(p.conceded), text(p.wickets), text(p.economyRate)]) });
    });
    const T = (d.boxscore && d.boxscore.teams) || [];
    if (T.length === 2) {
      const flat = t => (t.statistics || []).flatMap(s => Array.isArray(s.stats) ? [] : [[text(s.label || s.displayName || s.name), text(s.displayValue)]]).filter(x => x[0] && x[1]);
      const [a, b] = T.map(flat), bm = new Map(b);
      const rows = a.filter(x => bm.has(x[0])).map(x => [x[0], x[1], bm.get(x[0])]);
      if (rows.length) out.stats = { teams: T.map(t => text(t.team && t.team.displayName)), rows };
    }
    ((d.boxscore && d.boxscore.players) || []).forEach(p => (p.statistics || []).forEach(s => {
      const head = s.labels || s.names || [], rows = (s.athletes || []).filter(a => a.athlete && (a.stats || []).length).map(a => [text(a.athlete.displayName), ...a.stats.map(text)]);
      if (rows.length) out.players.push({ team: text(p.team && p.team.displayName), name: text(s.text || s.name || s.type).replace(/^players$/i, ""), head: ["", ...head.map(text)], rows });
    }));
    (d.keyEvents || []).filter(k => k.text && !/^(kickoff|halftime|start|end|delay)/i.test((k.type && k.type.text) || "")).forEach(k => out.moments.push({ time: text(k.clock && k.clock.displayValue), text: text(k.text), big: k.scoringPlay === true }));
    if (!out.moments.length) (d.scoringPlays || []).forEach(k => out.moments.push({ time: `${k.period ? `P${k.period.number} ` : ""}${text(k.clock && k.clock.displayValue)}`.trim(), text: `${text(k.text)} (${text(k.awayScore)}-${text(k.homeScore)})`, big: true }));
    (d.rosters || []).forEach(r => { const L = (r.roster || []).filter(p => p.athlete); if (L.length) out.lineups.push({ team: text(r.team && r.team.displayName), formation: text(r.formation), players: L.map(p => ({ name: text(p.athlete.displayName), role: p.position && p.position.id !== "UKN" ? text(p.position.name) : "", no: text(p.jersey), starter: p.starter !== false })) }); });
    const A = d.article, link = A && safeUrl(A.links && A.links.web && A.links.web.href);
    if (A && A.headline && link) out.report = { title: text(A.headline), quote: text(A.description), link, date: A.published || "", source: "ESPN" };
    (d.videos || []).forEach(v => { const l = safeUrl(v.links && v.links.web && v.links.web.href); if (l && v.headline) out.videos.push({ title: text(v.headline), link: l, image: safeUrl(v.thumbnail), source: "ESPN" }); });
    const games = (list, me) => (list || []).map(e => ({ date: e.gameDate || e.date || "", score: text(e.score), result: text(e.gameResult), home: text(e.homeTeamScore), away: text(e.awayTeamScore), vs: text(e.opponent && e.opponent.displayName), at: text(e.atVs), league: text(e.leagueAbbreviation || e.competitionName || e.leagueName), me }));
    (d.lastFiveGames || []).forEach(t => { const g = games(t.events).filter(x => x.vs && x.date); if (g.length) out.form.push({ team: text(t.team && t.team.displayName), games: g }); });
    ((d.headToHeadGames || [])[0] ? [d.headToHeadGames[0]] : []).forEach(t => { out.h2h = games(t.events, text(t.team && t.team.displayName)).filter(x => x.vs && x.date); });
    if (!out.h2h.length) (d.seasonseries || []).filter(x => x.type === "head-to-head").slice(0, 1).forEach(x => { out.h2hNote = text(x.summary); });
    (d.commentary || []).filter(k => k.text && k.time && k.time.displayValue).reverse().slice(0, 60).forEach(k => out.talk.push({ time: text(k.time.displayValue), text: text(k.text) }));
    (d.notes || []).forEach(n => /toss|matchnote|playerofmatch/i.test(n.type || "") && n.text && out.notes.push(text(n.text)));
    return out;
  }
  async function loadDetail(m) {
    if (m.source !== "ESPN" || !SPORT_PATH[m.hub]) return parseDetail(null);
    const base = teamBase(m.hub, m.leagueId), ev = encodeURIComponent(m.eventId);
    const out = parseDetail(await getJson(`${base}/summary?event=${ev}`));
    if (m.hub === "cricket" && m.state !== "pre") try { out.talk = await loadBalls(base, ev); } catch (e) { /* ball by ball is not offered for every match */ }
    return out;
  }
  // Ball by ball as plain facts (over, bowler, batter, runs), not the source's written commentary.
  async function loadBalls(base, ev) {
    const get = async n => (await getJson(`${base}/playbyplay?event=${ev}&page=${n}`)).commentary, first = await get(1); if (!first) return [];
    const n = first.pageCount || 1, more = await Promise.all([n, n - 1].filter(x => x > 1).map(get)), seen = new Set();
    return [first, ...more].flatMap(p => (p && p.items) || []).filter(i => i.shortText && !seen.has(i.id) && seen.add(i.id))
      .sort((a, b) => (b.period - a.period) || (b.sequence - a.sequence)).slice(0, 48)
      .map(i => ({ time: text(i.over && i.over.overs), text: text(i.shortText), big: i.scoreValue >= 4 || !!(i.dismissal && i.dismissal.dismissal) }));
  }

  // ---------- matches on any date ----------
  const loadDate = day => loadScores([...head(0), board("nfl", "football/nfl"), board("basketball", "basketball/nba"), ...LATER.filter(x => !x.add && x.type !== "header")].map(s => ({ ...s, date: day.replace(/-/g, "") })));

  // ---------- teams, players and leading scorers ----------
  const teamBase = (hub, league) => `${API}/site/v2/sports/${SPORT_PATH[hub]}/${encodeURIComponent(league)}`;
  const hasTeams = hub => !!SPORT_PATH[hub] && hub !== "cricket";
  async function loadTeam(hub, league, id) {
    if (!hasTeams(hub)) return null;
    const base = `${teamBase(hub, league)}/teams/${encodeURIComponent(id)}`, soft = p => p.catch(() => null);
    const [t, r, s, f] = await Promise.all([getJson(base), soft(getJson(`${base}/roster`)), soft(getJson(`${base}/schedule`)), hub === "football" ? soft(getJson(`${base}/schedule?fixture=true`)) : null]);
    const team = t.team || {}, one = x => (Array.isArray(x) && x[0] ? x[0].href : undefined), seen = new Set();
    const squad = ((r && r.athletes) || []).flatMap(a => a.items || [a]).map(a => ({ id: text(a.id), name: text(a.displayName), no: text(a.jersey), role: text(a.position && (a.position.displayName || a.position.name)), age: text(a.age), from: text(a.citizenship || (a.birthPlace && a.birthPlace.country)) })).filter(a => a.name);
    const events = [s, f].flatMap(x => (x && x.events) || []).map(e => ({ ...e, competitions: (e.competitions || []).map(c => ({ ...c, competitors: (c.competitors || []).map(k => ({ ...k, score: k.score && typeof k.score === "object" ? k.score.displayValue : k.score, team: { ...k.team, logo: one(k.team && k.team.logos) } })) })) }));
    const matches = parseScoreboard({ leagues: [{ name: text((team.defaultLeague && team.defaultLeague.name) || league.toUpperCase()) }], events }, { hub, type: "scoreboard", path: `${SPORT_PATH[hub]}/${league}` }, Date.now());
    const rec = team.record && team.record.items && team.record.items[0];
    return { id: text(team.id), name: text(team.displayName), logo: safeUrl(one(team.logos)), color: hex(team.color), standing: text(team.standingSummary), record: text(rec && rec.summary), squad, matches: matches.filter(m => !seen.has(m.id) && seen.add(m.id)) };
  }
  async function loadPlayer(hub, league, id) {
    const d = await getJson(`${API}/common/v3/sports/${SPORT_PATH[hub]}/${encodeURIComponent(league)}/athletes/${encodeURIComponent(id)}`), a = d.athlete; if (!a) return null;
    const card = [...(a.links || []), ...(d.links || [])].find(l => /playercard|overview/.test(String(l.rel))) || {};
    return { name: text(a.displayName), photo: safeUrl(a.headshot && a.headshot.href), team: text(a.team && a.team.displayName), teamId: text(a.team && a.team.id), role: text(a.position && a.position.displayName), born: text(a.displayDOB), age: text(a.age), height: text(a.displayHeight), nation: text(a.citizenship || (a.flag && a.flag.alt)),
      season: text(a.statsSummary && a.statsSummary.displayName), stats: ((a.statsSummary && a.statsSummary.statistics) || []).map(x => [text(x.displayName), text(x.displayValue)]).filter(x => x[0] && x[1]), link: safeUrl(card.href),
      videos: (d.videos || []).map(v => ({ title: text(v.headline), link: safeUrl(v.links && v.links.web && v.links.web.href), image: safeUrl(v.thumbnail), source: "ESPN" })).filter(v => v.title && v.link).slice(0, 4) };
  }
  const LEADERS = { football: [["eng.1", "Premier League"], ["esp.1", "LaLiga"], ["ita.1", "Serie A"], ["ger.1", "Bundesliga"], ["fra.1", "Ligue 1"], ["uefa.champions", "Champions League"], ["ind.1", "Indian Super League"]], basketball: [["nba", "NBA"], ["wnba", "WNBA"]], nfl: [["nfl", "NFL"]], icehockey: [["nhl", "NHL"]], baseball: [["mlb", "MLB"]] };
  function parseLeaders(d) {
    const flat = !!d && Array.isArray(d.stats), cats = flat ? d.stats : (d && d.leaders && d.leaders.categories) || [];
    return cats.map(c => ({ name: text(c.displayName), rows: (c.leaders || []).slice(0, 20).map(l => { const a = l.athlete || {}, tm = l.team || a.team || {}; return { id: text(a.id), name: text(a.displayName), team: text(tm.displayName || tm.name), value: text(flat ? l.value : l.displayValue) }; }).filter(r => r.name) })).filter(c => c.rows.length);
  }
  const loadLeaders = async (hub, league) => parseLeaders(await getJson(hub === "football" ? `${teamBase(hub, league)}/statistics` : `${API}/site/v3/sports/${SPORT_PATH[hub]}/${encodeURIComponent(league)}/leaders`));
  // Full finishing order for races and golf.
  async function loadField(m) {
    const p = { f1: "racing/f1", golf: `golf/${m.leagueId}`, motorsport: `racing/${m.leagueId}` }[m.hub]; if (!p) return [];
    const d = await getJson(`${API}/site/v2/sports/${p}/scoreboard`), ev = (d.events || []).find(e => String(e.id) === m.eventId); if (!ev) return [];
    const c = (ev.competitions || []).find(x => m.id.endsWith(`-${x.id}`)) || ev.competitions[0];
    return [...(c.competitors || [])].sort((a, b) => (a.order || 999) - (b.order || 999)).map(x => ({ pos: text(x.order), name: text(((x.athlete || x.team) || {}).displayName), score: m.hub === "golf" ? text(x.score) : "" })).filter(x => x.name);
  }

  // World rankings published by the ESPN feed. Other sports use the ranking pages in sportSources.js.
  // The UFC list in this feed is years old, so it is not used.
  const RANKINGS = { tennis: ["tennis/atp", "tennis/wta"] };
  function parseRankings(d) {
    return ((d && d.rankings) || []).map(r => ({ name: text(r.name || r.shortName), rows: (r.ranks || []).map(x => { const w = x.athlete || x.team || {}; return [text(x.current), text(w.displayName || w.name), text(x.points)]; }).filter(x => x[0] && x[1]) })).filter(r => r.rows.length);
  }
  const loadRankings = async hub => (await Promise.all((RANKINGS[hub] || []).map(async p => parseRankings(await getJson(`${API}/site/v2/sports/${p}/rankings`))))).flat();

  // ---------- news for every sport: GDELT, an open index of the world's news. It allows one request every 5 seconds. ----------
  const GDELT_LANG = { en: "english", hi: "hindi", bn: "bengali", mr: "marathi", te: "telugu", ta: "tamil", gu: "gujarati", ur: "urdu", kn: "kannada", ml: "malayalam", pa: "punjabi", or: "oriya", as: "assamese", es: "spanish", pt: "portuguese", fr: "french", de: "german", it: "italian", ar: "arabic", ru: "russian", tr: "turkish", ja: "japanese", ko: "korean", id: "indonesian" };
  let last = 0, queue = Promise.resolve(); const kept = new Map();
  function parseWorldNews(d, words) {
    const seen = new Set();
    return ((d && d.articles) || []).map(a => ({ title: text(a.title).replace(/\s+([,.:;!?%'’])/g, "$1").replace(/\s*[|\-–]\s*[^|\-–]{2,40}$/, m => m.length > 45 ? m : ""), link: safeUrl(a.url), date: (a.seendate || "").replace(/^(\d{4})(\d\d)(\d\d)T(\d\d)(\d\d)(\d\d)Z$/, "$1-$2-$3T$4:$5:$6Z"), source: text(a.domain), lang: text(a.language) }))
      .filter(a => a.title && a.link && a.source && !seen.has(a.title.toLowerCase()) && seen.add(a.title.toLowerCase()))
      .filter(a => !/^english$/i.test(a.lang) || !words || words.some(w => a.title.toLowerCase().includes(w)));
  }
  function loadWorldNews(word, lang = "en") {
    const key = `${word}|${lang}`, had = kept.get(key); if (had && Date.now() - had.at < 18e5) return had.p;
    const run = async () => {
      const wait = last + 5500 - Date.now(); if (wait > 0) await new Promise(r => setTimeout(r, wait));
      last = Date.now();
      const q = `${/\s/.test(word) ? `"${word}"` : word} sourcelang:${GDELT_LANG[lang] || "english"}`;
      return parseWorldNews(await getJson(`https://api.gdeltproject.org/api/v2/doc/doc?query=${encodeURIComponent(q)}&mode=artlist&format=json&maxrecords=60&sort=datedesc&timespan=2w`, 20000), [word.toLowerCase()]).slice(0, 18);
    };
    const p = (queue = queue.then(run, run)); kept.set(key, { at: Date.now(), p }); p.catch(() => kept.delete(key));
    return p;
  }

  // Real squads only. Returns [] when the feed has not published them.
  async function loadSquads(m) {
    if (m.hub === "cricket") {
      const d = await getJson(`${API}/site/v2/sports/cricket/${encodeURIComponent(m.leagueId)}/summary?event=${encodeURIComponent(m.eventId)}`);
      const from = l => (l || []).map(t => ({ team: text(t.team && t.team.displayName), players: (t.athletes || t.roster || []).map(p => {
        const a = p.athlete || p, pos = [p.position, a.position].find(x => x && x.id !== "UKN") || {};
        return { id: text(a.id), name: text(a.displayName || a.name), role: text(pos.name) };
      }).filter(p => p.id && p.name) })).filter(t => t.players.length);
      const squads = from(d.squads);
      return squads.length === 2 ? squads : from(d.rosters);
    }
    const out = await Promise.all(m.teams.map(async t => {
      const d = await getJson(`${API}/site/v2/sports/soccer/${encodeURIComponent(m.leagueId)}/teams/${encodeURIComponent(t.id)}/roster`);
      return { team: t.name, players: (d.athletes || []).map(a => ({ id: text(a.id), name: text(a.displayName), role: text(a.position && a.position.name) })).filter(p => p.id && p.name) };
    }));
    return out.filter(t => t.players.length);
  }
  const loadTable = async (hub, path) => parseTable(await getJson(`${API}/v2/sports/${path}/standings`), hub);

  root.WSFeeds = { SOURCES, LATER, HUB_EXTRA, NEWS, TABLES, parse, badgeFor, sortMatches, loadScores, parseNews, loadNews, parseTable, loadTable, loadSquads, parseDetail, loadDetail, loadDate, hasTeams, loadTeam, loadPlayer, LEADERS, parseLeaders, loadLeaders, loadField, RANKINGS, parseRankings, loadRankings, parseWorldNews, loadWorldNews, safeUrl };
})(globalThis);
