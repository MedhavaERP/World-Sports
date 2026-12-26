// WORLD SPORTS - team builder. Uses only real upcoming/live matches and the squads published in the feed.
// No invented points, credits, form or selection percentages.
(function () {
  const $ = id => document.getElementById(id), esc = v => window.Main.esc(v);
  const T = { matchId: "", squads: [], picks: [], c: "", vc: "", role: "All", teams: [], msg: "", busy: false };
  const NAMES = { cricket: ["Wicketkeeper", "Batter", "All-rounder", "Bowler"], football: ["Goalkeeper", "Defender", "Midfielder", "Forward"] };
  // [minimum, maximum] players per role in a team of 11.
  const LIMITS = { cricket: { Wicketkeeper: [1, 4], Batter: [3, 6], "All-rounder": [1, 4], Bowler: [3, 6] }, football: { Goalkeeper: [1, 1], Defender: [3, 5], Midfielder: [3, 5], Forward: [1, 3] } };
  const roleOf = r => /keeper/i.test(r) ? (/goal/i.test(r) ? "Goalkeeper" : "Wicketkeeper") : /all-?\s?rounder/i.test(r) ? "All-rounder" : /bowl/i.test(r) ? "Bowler" : /bat/i.test(r) ? "Batter" : /defen/i.test(r) ? "Defender" : /midf/i.test(r) ? "Midfielder" : /forward|strik|attack/i.test(r) ? "Forward" : "Role not listed";
  const match = () => window.Main.matches().find(m => m.id === T.matchId);
  const players = () => T.squads.flatMap(s => s.players.map(p => ({ ...p, team: s.team, kind: roleOf(p.role) })));
  const list = () => window.Main.current().filter(m => ["cricket", "football"].includes(m.hub) && m.teams.length === 2 && (m.live || m.state === "pre")).slice(0, 40);

  function check(ids, all, hub) {
    const chosen = ids.map(id => all.find(p => p.id === id)).filter(Boolean), out = [];
    if (chosen.length !== 11) out.push(`Pick ${11 - chosen.length} more`);
    [...new Set(chosen.map(p => p.team))].forEach(t => { if (chosen.filter(p => p.team === t).length > 7) out.push(`More than 7 from ${t}`); });
    if (chosen.every(p => p.kind !== "Role not listed")) Object.entries(LIMITS[hub]).forEach(([k, [min, max]]) => {
      const n = chosen.filter(p => p.kind === k).length;
      if (chosen.length === 11 && n < min) out.push(`Need at least ${min} ${k.toLowerCase()}`);
      if (n > max) out.push(`At most ${max} ${k.toLowerCase()}`);
    });
    return out;
  }
  // Random team that respects every rule. Returns null when the squads cannot satisfy them.
  function randomTeam(all, hub) {
    const mix = a => { const b = [...a]; for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
    for (let n = 0; n < 300; n++) {
      const pool = mix(all), picked = [];
      Object.entries(LIMITS[hub]).forEach(([k, [min]]) => pool.filter(p => p.kind === k).slice(0, min).forEach(p => picked.push(p)));
      for (const p of pool) {
        if (picked.length >= 11) break;
        const lim = LIMITS[hub][p.kind];
        if (!picked.includes(p) && (!lim || picked.filter(x => x.kind === p.kind).length < lim[1]) && picked.filter(x => x.team === p.team).length < 7) picked.push(p);
      }
      if (picked.length === 11 && !check(picked.map(p => p.id), all, hub).length) { const cap = mix(picked); return { players: picked, c: cap[0].id, vc: cap[1].id }; }
    }
    return null;
  }

  function renderMatches() {
    const sel = $("tb-match"); if (!sel) return;
    const l = list(), key = l.map(m => m.id).join();
    if (sel.dataset.key === key) return;
    sel.dataset.key = key;
    sel.innerHTML = `<option value="">${l.length ? "Choose a real match…" : "No upcoming cricket or football match in the feed"}</option>` + l.map(m => `<option value="${esc(m.id)}">${window.Main.HUBS[m.hub].name}: ${esc(m.teams[0].name)} vs ${esc(m.teams[1].name)} – ${esc(m.league)}</option>`).join("");
    sel.value = l.some(m => m.id === T.matchId) ? T.matchId : "";
  }
  async function choose(id) {
    Object.assign(T, { matchId: id, squads: [], picks: [], c: "", vc: "", role: "All", teams: [], msg: "", busy: !!id });
    render(); const m = match(); if (!m) { T.busy = false; return render(); }
    try { const s = await window.WSFeeds.loadSquads(m); if (T.matchId !== id) return; T.squads = s; T.msg = s.length === 2 ? "" : "The squads for this match have not been published in the feed yet. Please choose another match."; if (s.length !== 2) T.squads = []; }
    catch (e) { if (T.matchId !== id) return; T.msg = "The squads could not be loaded right now. Please try again."; }
    T.busy = false; render();
  }
  function render() {
    const m = match(), all = players(), box = $("tb-body"); if (!box) return;
    if (!T.squads.length) { box.innerHTML = `<div class="panel p-8 text-center text-slate-300">${T.busy ? "Loading the real squads…" : esc(T.msg || "Choose a match above. The player lists come from the official squads in the feed.")}</div>`; return; }
    const problems = check(T.picks, all, m.hub), kinds = NAMES[m.hub].concat(all.some(p => p.kind === "Role not listed") ? "Role not listed" : []);
    box.innerHTML = `<div class="grid lg:grid-cols-12 gap-6 items-start">
      <div class="lg:col-span-7 panel p-4">
        <div class="flex items-center justify-between gap-3 flex-wrap mb-3"><p class="font-bold text-white text-lg">${T.picks.length} / 11 selected</p><p class="text-sm ${problems.length ? "text-amber-400" : "text-emerald-400"}">${esc(problems.length ? problems.join(" · ") : "Valid team")}</p></div>
        <div class="flex gap-2 overflow-x-auto no-scrollbar mb-3">${["All", ...kinds].map(k => `<button data-tb="role" data-v="${esc(k)}" class="pill ${T.role === k ? "pill-on" : ""}">${esc(k)}</button>`).join("")}</div>
        <div class="space-y-2 max-h-[560px] overflow-y-auto pr-1">${all.filter(p => T.role === "All" || p.kind === T.role).map(p => { const on = T.picks.includes(p.id); return `<div class="flex items-center gap-2 rounded-xl border p-2.5 ${on ? "border-cyan-500 bg-slate-800" : "border-slate-800"}">
          <button data-tb="pick" data-v="${esc(p.id)}" aria-pressed="${on}" class="flex-1 text-left min-w-0"><span class="font-semibold text-white block truncate">${on ? "✓ " : ""}${esc(p.name)}</span><span class="text-xs text-slate-400">${esc(p.team)} · ${esc(p.role && p.kind !== "Role not listed" ? p.role : "Role not listed")}</span></button>
          ${on ? ["c", "vc"].map(k => `<button data-tb="${k}" data-v="${esc(p.id)}" aria-label="${k === "c" ? "Captain" : "Vice-captain"}" aria-pressed="${T[k] === p.id}" class="arrow text-xs font-bold ${T[k] === p.id ? "!bg-cyan-400 !text-slate-950" : ""}">${k.toUpperCase()}</button>`).join("") : ""}</div>`; }).join("")}</div>
        <button data-tb="copy" class="btn mt-4 w-full" ${problems.length ? "disabled" : ""}>Copy my team</button>
      </div>
      <div class="lg:col-span-5 space-y-4"><div class="panel p-4"><h3 class="font-bold text-white">Make random teams</h3><p class="text-sm text-slate-400 mt-1">Random valid line-ups from the same squads. This is not a prediction.</p>
        <div class="flex gap-2 mt-3"><select id="tb-count" aria-label="Number of teams" class="field">${[1, 3, 5, 10, 20].map(n => `<option ${n === 5 ? "selected" : ""}>${n}</option>`).join("")}</select><button data-tb="random" class="btn flex-1">Make teams</button></div></div>
        ${T.teams.map((t, i) => `<div class="panel p-4"><div class="flex justify-between items-center"><h4 class="font-bold text-white">Team ${i + 1}</h4><button data-tb="copy-random" data-v="${i}" class="text-sm text-cyan-400 underline">Copy</button></div><ul class="mt-2 text-sm text-slate-300 columns-2">${t.players.map(p => `<li class="break-inside-avoid py-0.5">${esc(p.name)}${p.id === t.c ? " <b class='text-cyan-400'>(C)</b>" : p.id === t.vc ? " <b class='text-amber-400'>(VC)</b>" : ""}</li>`).join("")}</ul></div>`).join("")}</div></div>`;
  }
  function copy(ps, c, vc) {
    const m = match();
    const txt = [`${m.teams[0].name} vs ${m.teams[1].name} – ${m.league}`, ...ps.map((p, i) => `${i + 1}. ${p.name} (${p.team})${p.id === c ? " (C)" : p.id === vc ? " (VC)" : ""}`)].join("\n");
    navigator.clipboard.writeText(txt).then(() => window.App.toast("Team copied"), () => window.App.toast("Your browser did not allow copying"));
  }
  const act = {
    role: v => { T.role = v; }, c: v => { if (T.vc === v) T.vc = ""; T.c = v; }, vc: v => { if (T.c === v) T.c = ""; T.vc = v; },
    pick: v => {
      if (T.picks.includes(v)) { T.picks = T.picks.filter(x => x !== v); if (T.c === v) T.c = ""; if (T.vc === v) T.vc = ""; return; }
      const next = [...T.picks, v], bad = check(next, players(), match().hub).filter(x => !/^(Pick|Need)/.test(x));
      if (next.length > 11) return window.App.toast("A team has 11 players"); if (bad.length) return window.App.toast(bad[0]); T.picks = next;
    },
    random: () => { const n = Number($("tb-count").value), out = []; for (let i = 0; i < n; i++) { const t = randomTeam(players(), match().hub); if (t) out.push(t); } T.teams = out; if (!out.length) window.App.toast("These squads cannot make a valid team"); },
    copy: () => copy(T.picks.map(id => players().find(p => p.id === id)), T.c, T.vc), "copy-random": v => { const t = T.teams[v]; copy(t.players, t.c, t.vc); }
  };
  window.TeamBuilder = {
    check, randomTeam, roleOf, renderMatches,
    open(id) { window.App.switchView("fantasy"); renderMatches(); const s = $("tb-match"); if (s) s.value = id; choose(id); },
    init() {
      $("tb-match").addEventListener("change", e => choose(e.target.value));
      $("tb-body").addEventListener("click", e => { const b = e.target.closest("[data-tb]"); if (!b || b.disabled) return; const top = $("tb-body").querySelector(".overflow-y-auto"), y = top ? top.scrollTop : 0; act[b.dataset.tb](b.dataset.v); render(); const n = $("tb-body").querySelector(".overflow-y-auto"); if (n) n.scrollTop = y; });
      renderMatches(); render();
    }
  };
})();
