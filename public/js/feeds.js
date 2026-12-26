// WORLD SPORTS - live data layer. Runs in the browser and in Node (server.js, tests).
// Rule 1: nothing in this file invents a match. Every record comes from a feed response.
(function (root) {
  const API = "https://site.api.espn.com/apis";
  const HOUR = 36e5;

  // type "header": every current league of the sport in one call. type "scoreboard": one league per call.
  const SOURCES = [
    { hub: "cricket", type: "header", sport: "cricket" },
    { hub: "football", type: "header", sport: "soccer" },
    { hub: "tennis", type: "header", sport: "tennis" },
    { hub: "icehockey", type: "header", sport: "hockey" },
    { hub: "baseball", type: "header", sport: "baseball" },
    { hub: "rugby", type: "header", sport: "rugby" },
    { hub: "mma", type: "header", sport: "mma" },
    { hub: "basketball", type: "scoreboard", path: "basketball/nba" },
    { hub: "basketball", type: "scoreboard", path: "basketball/wnba" },
    { hub: "nfl", type: "scoreboard", path: "football/nfl" },
    { hub: "f1", type: "scoreboard", path: "racing/f1" },
    { hub: "golf", type: "scoreboard", path: "golf/pga" },
    { hub: "afl", type: "scoreboard", path: "australian-football/afl" },
    { hub: "motorsport", type: "scoreboard", path: "racing/nascar-premier" },
    { hub: "motorsport", type: "scoreboard", path: "racing/irl" },
    { hub: "lacrosse", type: "scoreboard", path: "lacrosse/nll" },
    { hub: "lacrosse", type: "scoreboard", path: "lacrosse/pll" },
    { hub: "volleyball", type: "scoreboard", path: "volleyball/womens-college-volleyball" },
    { hub: "volleyball", type: "scoreboard", path: "volleyball/mens-college-volleyball" }
  ];

  // Loaded only when a visitor opens that sport's page.
  const HUB_EXTRA = {
    football: ["soccer/uefa.champions", "soccer/esp.1", "soccer/ita.1", "soccer/ger.1", "soccer/fra.1", "soccer/ind.1", "soccer/usa.1"]
      .map(path => ({ hub: "football", type: "scoreboard", path })),
    basketball: ["basketball/fiba", "basketball/nbl", "basketball/mens-college-basketball", "basketball/womens-college-basketball"].map(path => ({ hub: "basketball", type: "scoreboard", path })),
    nfl: [{ hub: "nfl", type: "scoreboard", path: "football/college-football" }],
    golf: ["golf/lpga", "golf/eur"].map(path => ({ hub: "golf", type: "scoreboard", path })),
    rugby: ["rugby/242041", "rugby/180659", "rugby/164205"].map(path => ({ hub: "rugby", type: "scoreboard", path })),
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
    ? `${API}/v2/scoreboard/header?sport=${s.sport}`
    : `${API}/site/v2/sports/${s.path}/scoreboard`;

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
    const b = badgeFor(m.state, `${m.typeName} ${m.summary}`, start, Date.parse(m.end) || 0, m.hub, now);
    return {
      id: `${m.hub}-${m.id}`, hub: m.hub, league: text(m.league), leagueId: text(m.leagueId), title: text(m.title), name: text(m.name), eventId: text(m.eventId),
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

  async function loadNews(hubs = Object.keys(NEWS)) {
    const failed = [];
    const parts = await Promise.all(hubs.filter(h => NEWS[h]).map(async h => {
      try { return parseNews(await getJson(`${API}/site/v2/sports/${NEWS[h]}/news?limit=12`), h).slice(0, 12); }
      catch (e) { failed.push({ hub: h, error: e.message }); return []; }
    }));
    const seen = new Set();
    const articles = parts.flat().sort((a, b) => Date.parse(b.date) - Date.parse(a.date)).filter(a => !seen.has(a.link) && seen.add(a.link));
    return { failed, articles };
  }

  const TABLES = {
    football: { cols: [["P", "gamesPlayed"], ["W", "wins"], ["D", "ties"], ["L", "losses"], ["GD", "pointDifferential"], ["Pts", "points"]], order: ["rank", 1],
      leagues: [["soccer/eng.1", "Premier League"], ["soccer/esp.1", "LaLiga"], ["soccer/ita.1", "Serie A"], ["soccer/ger.1", "Bundesliga"], ["soccer/uefa.champions", "Champions League"], ["soccer/ind.1", "Indian Super League"]] },
    cricket: { cols: [["P", "matchesPlayed"], ["W", "matchesWon"], ["L", "matchesLost"], ["NR", "noresult"], ["NRR", "netrr"], ["Pts", "matchPoints"]], order: ["rank", 1],
      leagues: [["cricket/8048", "IPL"], ["cricket/8044", "Big Bash League"]] },
    basketball: { cols: [["W", "wins"], ["L", "losses"], ["Pct", "winPercent"], ["GB", "gamesBehind"], ["Strk", "streak"]], order: ["winPercent", -1], leagues: [["basketball/nba", "NBA"]] },
    nfl: { cols: [["W", "wins"], ["L", "losses"], ["T", "ties"], ["Pct", "winPercent"], ["Diff", "pointDifferential"]], order: ["winPercent", -1], leagues: [["football/nfl", "NFL"]] },
    icehockey: { cols: [["P", "gamesPlayed"], ["W", "wins"], ["L", "losses"], ["OTL", "otLosses"], ["Pts", "points"]], order: ["points", -1], leagues: [["hockey/nhl", "NHL"]] },
    f1: { cols: [["Pts", "championshipPts"]], order: ["rank", 1], leagues: [["racing/f1", "Formula 1"]] },
    rugby: { cols: [["P", "gamesPlayed"], ["W", "gamesWon"], ["D", "gamesDrawn"], ["L", "gamesLost"], ["Pts", "points"]], order: ["rank", 1], leagues: [["rugby/267979", "Premiership Rugby"]] }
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
        return { name: text(who.displayName), logo: safeUrl(logo), sort: Number(o.value !== undefined ? o.value : o.displayValue) || 0, cells: cfg.cols.map(c => text(s[c[1]] && s[c[1]].displayValue) || "-") };
      }).sort((a, b) => (a.sort - b.sort) * cfg.order[1]);
      return { name: text(g.name), season: text(g.standings && g.standings.seasonDisplayName), rows };
    }).filter(g => g.rows.length);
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

  root.WSFeeds = { SOURCES, HUB_EXTRA, NEWS, TABLES, parse, badgeFor, sortMatches, loadScores, parseNews, loadNews, parseTable, loadTable, loadSquads, safeUrl };
})(globalThis);
