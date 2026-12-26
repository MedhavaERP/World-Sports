// WORLD SPORTS - Athletic Hall of Fame & Head-to-Head Clash Engine (Eurovision Dark Theme)
window.PlayerStats = {
  activeSport: "all",
  searchQuery: "",
  player1Id: "ply-rahul-dravid",
  player2Id: "ply-garry-sobers",

  init() {
    this.renderSportFilters();
    this.renderPlayerCards();
    this.initComparisonSelectors();
    this.renderComparison();
  },

  setSport(sport) {
    this.activeSport = sport;
    this.renderSportFilters();
    this.renderPlayerCards();
  },

  setSearch(query) {
    this.searchQuery = query.toLowerCase().trim();
    this.renderPlayerCards();
    
    // Auto-match for H2H if exact or close match found
    if (this.searchQuery) {
      const match = (window.PLAYERS_DATABASE || []).find(p => p.name.toLowerCase().includes(this.searchQuery));
      if (match) {
        this.player1Id = match.id;
        const sel1 = document.getElementById("select-player-1");
        if (sel1) sel1.value = match.id;
        this.renderComparison();
      }
    }
  },

  getFilteredPlayers() {
    return (window.PLAYERS_DATABASE || []).filter(p => {
      const matchSport = this.activeSport === "all" || p.sport === this.activeSport;
      const matchSearch = !this.searchQuery ||
        p.name.toLowerCase().includes(this.searchQuery) ||
        p.country.toLowerCase().includes(this.searchQuery) ||
        p.badge.toLowerCase().includes(this.searchQuery) ||
        p.role.toLowerCase().includes(this.searchQuery);

      return matchSport && matchSearch;
    });
  },

  renderSportFilters() {
    const container = document.getElementById("player-sport-filters");
    if (!container) return;

    const sports = [
      { id: "all", label: "All World Athletes" },
      { id: "cricket", label: "Cricket" },
      { id: "football", label: "Football" },
      { id: "tennis", label: "Tennis" },
      { id: "basketball", label: "Basketball" },
      { id: "f1", label: "Formula 1" },
      { id: "olympics", label: "Olympics / Athletics" },
      { id: "hockey", label: "Hockey" }
    ];

    container.innerHTML = sports.map(s => {
      const isActive = this.activeSport === s.id;
      return `
        <button onclick="PlayerStats.setSport('${s.id}')"
          class="pill ${
            isActive 
              ? 'pill-on' 
              : ''
          }">
          ${s.label}
        </button>
      `;
    }).join('');
  },

  renderPlayerCards() {
    const container = document.getElementById("players-grid-container");
    if (!container) return;

    const players = this.getFilteredPlayers();
    if (players.length === 0) {
      container.innerHTML = `
        <div class="col-span-full py-16 text-center text-slate-400 bg-slate-900/60 rounded-3xl border border-slate-800">
          <p class="text-sm font-semibold text-white">No athletes found matching "${this.searchQuery}".</p>
          <p class="text-xs text-slate-500 font-mono mt-1">Try searching for Sobers, Dravid, Bradman, Tendulkar, Messi, Jordan, or Bolt.</p>
        </div>
      `;
      return;
    }

    container.innerHTML = players.map(p => {
      const statKeys = Object.keys(p.stats).slice(0, 4);

      return `
        <div class="bg-slate-900/80 rounded-2xl p-5 border border-slate-800 hover:border-cyan-500/50 shadow-lg transition-all flex flex-col justify-between group">
          <div>
            <div class="flex items-start justify-between">
              <div>
                <div class="flex items-center space-x-2">
                  <img src="${p.flagUrl}" class="w-5 h-3.5 rounded object-cover shadow-xs border border-slate-700" alt="">
                  <span class="text-xs font-bold text-slate-300 font-mono">${p.country}</span>
                  <span class="px-2 py-0.5 rounded text-xs  font-mono bg-slate-800 text-cyan-400 font-semibold border border-slate-700">
                    ${p.sport}
                  </span>
                </div>
                <h3 class="text-lg font-bold font-display text-white group-hover:text-cyan-300 transition-colors mt-2 leading-tight">${p.name}</h3>
                <div class="text-xs text-amber-400 font-semibold mt-0.5">${p.badge}</div>
                <div class="text-xs text-slate-400 font-mono mt-0.5">${p.role} • Era: ${p.era}</div>
              </div>
            </div>

            <!-- Stats Mini Matrix -->
            <div class="mt-4 grid grid-cols-2 gap-2 bg-slate-950 p-3 rounded-xl border border-slate-800 text-xs">
              ${statKeys.map(k => `
                <div>
                  <div class="text-xs text-slate-400 capitalize font-medium">${k.replace(/([A-Z])/g, ' $1')}</div>
                  <div class="font-bold text-cyan-300 font-mono text-xs">${p.stats[k]}</div>
                </div>
              `).join('')}
            </div>

            <p class="text-xs text-slate-500 mt-3">Reference: ${p.sourceCredit}</p>
            <p class="text-xs text-slate-300 mt-2 line-clamp-3 leading-relaxed font-sans">
              ${p.bio}
            </p>
          </div>

          <div class="mt-4 pt-3 border-t border-slate-800 flex items-center space-x-2">
            <button onclick="PlayerStats.setComparisonLeft('${p.id}')"
              class="flex-1 py-1.5 rounded-lg text-xs font-bold bg-cyan-950/40 hover:bg-cyan-500 hover:text-slate-950 text-cyan-300 border border-cyan-800/60 transition-all text-center">
              Compare P1
            </button>
            <button onclick="PlayerStats.setComparisonRight('${p.id}')"
              class="flex-1 py-1.5 rounded-lg text-xs font-bold bg-amber-950/40 hover:bg-amber-500 hover:text-slate-950 text-amber-300 border border-amber-800/60 transition-all text-center">
              Compare P2
            </button>
          </div>
        </div>
      `;
    }).join('');

    if (window.lucide) window.lucide.createIcons();
  },

  initComparisonSelectors() {
    const sel1 = document.getElementById("select-player-1");
    const sel2 = document.getElementById("select-player-2");
    if (!sel1 || !sel2) return;

    const options = (window.PLAYERS_DATABASE || []).map(p => `
      <option value="${p.id}">${p.name} (${p.country})</option>
    `).join('');

    sel1.innerHTML = options;
    sel2.innerHTML = options;

    sel1.value = this.player1Id;
    sel2.value = this.player2Id;

    sel1.addEventListener("change", (e) => {
      this.player1Id = e.target.value;
      this.renderComparison();
    });

    sel2.addEventListener("change", (e) => {
      this.player2Id = e.target.value;
      this.renderComparison();
    });
  },

  setComparisonLeft(id) {
    this.player1Id = id;
    const sel1 = document.getElementById("select-player-1");
    if (sel1) sel1.value = id;
    this.renderComparison();
    document.getElementById("h2h-comparison-section")?.scrollIntoView({ behavior: 'smooth' });
  },

  setComparisonRight(id) {
    this.player2Id = id;
    const sel2 = document.getElementById("select-player-2");
    if (sel2) sel2.value = id;
    this.renderComparison();
    document.getElementById("h2h-comparison-section")?.scrollIntoView({ behavior: 'smooth' });
  },

  renderComparison() {
    const p1 = (window.PLAYERS_DATABASE || []).find(p => p.id === this.player1Id) || window.PLAYERS_DATABASE[0];
    const p2 = (window.PLAYERS_DATABASE || []).find(p => p.id === this.player2Id) || window.PLAYERS_DATABASE[1];

    const container = document.getElementById("comparison-results");
    if (!container) return;

    const allStatKeys = Array.from(new Set([...Object.keys(p1.stats), ...Object.keys(p2.stats)]));

    container.innerHTML = `
      <div class="mt-4">
        <!-- Comparison Table -->
        <div class="space-y-4">
          <div class="flex items-center justify-between pb-3 border-b border-slate-800">
            <div class="text-left">
              <div class="flex items-center space-x-1.5">
                <img src="${p1.flagUrl}" class="w-5 h-3.5 rounded object-cover shadow-xs border border-slate-700" alt="">
                <span class="text-xs font-bold text-cyan-400">${p1.country}</span>
              </div>
              <h3 class="text-xl font-bold font-display text-white mt-0.5">${p1.name}</h3>
              <span class="text-xs text-amber-400 font-semibold">${p1.badge}</span>
            </div>
            
            <div class="px-3 py-1 rounded-full bg-slate-800 border border-slate-700 text-slate-400 font-black font-display text-base">VS</div>
            
            <div class="text-right">
              <div class="flex items-center justify-end space-x-1.5">
                <span class="text-xs font-bold text-amber-400">${p2.country}</span>
                <img src="${p2.flagUrl}" class="w-5 h-3.5 rounded object-cover shadow-xs border border-slate-700" alt="">
              </div>
              <h3 class="text-xl font-bold font-display text-white mt-0.5">${p2.name}</h3>
              <span class="text-xs text-amber-400 font-semibold">${p2.badge}</span>
            </div>
          </div>

          <div class="divide-y divide-slate-800/60 text-xs font-mono">
            ${allStatKeys.map(k => {
              const val1 = p1.stats[k] || "—";
              const val2 = p2.stats[k] || "—";
              return `
                <div class="py-2.5 flex items-center justify-between">
                  <span class="font-bold text-cyan-300 text-left w-1/3 text-xs">${val1}</span>
                  <span class="text-slate-400 capitalize text-center w-1/3 text-xs font-sans font-medium">${k.replace(/([A-Z])/g, ' $1')}</span>
                  <span class="font-bold text-amber-300 text-right w-1/3 text-xs">${val2}</span>
                </div>
              `;
            }).join('')}
          </div>

          <!-- Accolades clash -->
          <div class="mt-4 pt-4 border-t border-slate-800 grid grid-cols-2 gap-3 text-xs">
            <div class="bg-slate-950 border border-slate-800 p-3.5 rounded-xl">
              <div class="text-xs text-cyan-400 font-bold  mb-2 font-mono flex items-center space-x-1">
                <span>${p1.name} Honors</span>
              </div>
              <ul class="space-y-1.5 text-slate-300 text-xs">
                ${p1.accolades.map(a => `<li class="flex items-start space-x-1.5"><i data-lucide="check" class="w-3.5 h-3.5 text-cyan-400 flex-shrink-0 mt-0.5"></i><span>${a}</span></li>`).join('')}
              </ul>
            </div>
            <div class="bg-slate-950 border border-slate-800 p-3.5 rounded-xl">
              <div class="text-xs text-amber-400 font-bold  mb-2 font-mono flex items-center space-x-1">
                <span>${p2.name} Honors</span>
              </div>
              <ul class="space-y-1.5 text-slate-300 text-xs">
                ${p2.accolades.map(a => `<li class="flex items-start space-x-1.5"><i data-lucide="check" class="w-3.5 h-3.5 text-amber-400 flex-shrink-0 mt-0.5"></i><span>${a}</span></li>`).join('')}
              </ul>
            </div>
          </div>
        </div>

      </div>
    `;

    if (window.lucide) window.lucide.createIcons();
  }
};
