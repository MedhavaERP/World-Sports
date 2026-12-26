// WORLD SPORTS - historic matches. Results are stored facts; the text comes from Wikipedia with credit.
window.ArchiveCenter = {
  decade: "", sport: "",
  init() {
    document.getElementById("archive-filters").addEventListener("click", e => {
      const b = e.target.closest("[data-k]"); if (!b) return; this[b.dataset.k] = b.dataset.v; this.render();
    });
    this.render();
  },
  render() {
    const all = window.HISTORIC_MATCHES || [], e = Main.esc, t = I18n.t;
    // Only combinations that have matches are offered, so no button leads to an empty list.
    const decades = [...new Set(all.filter(m => !this.sport || m.sport === this.sport).map(m => m.decade))], sports = [...new Set(all.filter(m => !this.decade || m.decade === this.decade).map(m => m.sport))];
    const pill = (k, v, l) => `<button data-k="${k}" data-v="${e(v)}" aria-pressed="${this[k] === v}" class="pill ${this[k] === v ? "pill-on" : ""}">${e(l)}</button>`;
    document.getElementById("archive-filters").innerHTML = `<div class="flex flex-wrap gap-2">${pill("decade", "", t("all"))}${decades.map(d => pill("decade", d, d)).join("")}</div><div class="flex flex-wrap gap-2 mt-2">${pill("sport", "", t("allSports"))}${sports.map(s => pill("sport", s, s === "olympics" ? t("olympics") : Main.HUBS[s] ? Main.nameOf(s) : s)).join("")}</div>`;
    const show = all.filter(m => (!this.decade || m.decade === this.decade) && (!this.sport || m.sport === this.sport));
    document.getElementById("archive-grid-container").innerHTML = show.map(m => `<button onclick="ArchiveCenter.openMatchModal('${e(m.id)}')" class="panel panel-hover p-5 text-left flex flex-col"><span class="badge badge-break self-start">${e(m.year)}</span><span class="font-bold text-lg mt-3 leading-snug">${e(m.event)}</span><span class="mt-3 text-sm w-full">${this.teams(m)}</span><span class="text-sm font-semibold text-emerald-400 mt-3">${e(m.winner)}</span><span class="text-xs text-slate-400 mt-1">${e(m.venue)}</span></button>`).join("");
  },
  teams(m) { const e = Main.esc; return ["team1", "team2"].map(k => `<span class="flex justify-between gap-3 py-0.5"><b>${e(m.teams[k].name)}</b><span class="num font-bold">${e(m.teams[k].score)}</span></span>`).join(""); },
  openMatchModal(id) {
    const m = (window.HISTORIC_MATCHES || []).find(x => x.id === id); if (!m) return;
    const e = Main.esc, t = I18n.t, yt = `https://www.youtube.com/results?search_query=${encodeURIComponent(m.event)}`;
    document.getElementById("archive-modal-content").innerHTML = `<div class="relative"><button onclick="ArchiveCenter.closeMatchModal()" aria-label="Close" class="arrow absolute top-0 right-0">✕</button>
      <p class="text-sm text-slate-400">${e(m.date)}</p><h2 class="text-2xl mt-1 pr-12">${e(m.event)}</h2><p class="text-sm text-slate-400 mt-1">${e(m.venue)}</p>
      <div class="mt-5 rounded-lg bg-slate-950 p-4">${this.teams(m)}<p class="font-semibold text-emerald-400 mt-2">${e(m.winner)} · ${e(m.margin)}</p></div>
      <p class="text-xs text-slate-400 mt-2">${t("refOnly")}. ${t("source")}: <a class="text-cyan-400 underline" href="${e(m.sourceUrl)}" target="_blank" rel="noopener noreferrer">${e(m.sourceName)} ↗</a></p>
      <div id="arch-text" class="mt-6"></div><div class="mt-6"><a class="btn-soft" href="${yt}" target="_blank" rel="noopener noreferrer">${t("videos")} – YouTube ↗</a></div></div>`;
    document.getElementById("archive-match-modal").classList.replace("hidden", "flex");
    document.querySelector("#archive-modal-content button").focus();
    Main.articleInto("arch-text", m.wiki);
  },
  closeMatchModal() { document.getElementById("archive-match-modal").classList.replace("flex", "hidden"); }
};
