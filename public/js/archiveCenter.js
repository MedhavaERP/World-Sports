// World Sports - 100-Year Historic Archive Engine (With Media, Video Links & Source Attribution)
window.ArchiveCenter = {
  activeDecade: "all",
  activeSport: "all",
  searchQuery: "",
  activeModalMatch: null,

  init() {
    this.renderFilters();
    this.renderMatches();
  },

  setDecade(decade) {
    this.activeDecade = decade;
    this.renderFilters();
    this.renderMatches();
  },

  setSport(sport) {
    this.activeSport = sport;
    this.renderFilters();
    this.renderMatches();
  },

  setSearch(query) {
    this.searchQuery = query.toLowerCase().trim();
    this.renderMatches();
  },

  getFilteredMatches() {
    return window.HISTORIC_MATCHES.filter(match => {
      const matchDecade = this.activeDecade === "all" || match.decade === this.activeDecade;
      const matchSport = this.activeSport === "all" || match.sport === this.activeSport;
      const matchesSearch = !this.searchQuery || 
        match.headline.toLowerCase().includes(this.searchQuery) ||
        match.event.toLowerCase().includes(this.searchQuery) ||
        match.playerOfTheMatch.toLowerCase().includes(this.searchQuery) ||
        match.teams.team1.name.toLowerCase().includes(this.searchQuery) ||
        match.teams.team2.name.toLowerCase().includes(this.searchQuery) ||
        match.venue.toLowerCase().includes(this.searchQuery) ||
        match.year.toString().includes(this.searchQuery);

      return matchDecade && matchSport && matchesSearch;
    });
  },

  renderFilters() {
    const decadeContainer = document.getElementById("archive-decade-filters");
    const sportContainer = document.getElementById("archive-sport-filters");
    if (!decadeContainer || !sportContainer) return;

    const decades = [
      { id: "all", label: "All years" },
      { id: "1920s", label: "1920s" },
      { id: "1930s", label: "1930s" },
      { id: "1950s", label: "1950s" },
      { id: "1970s", label: "1960s-70s" },
      { id: "1980s", label: "1980s" },
      { id: "1990s", label: "1990s" },
      { id: "2000s", label: "2000s" },
      { id: "2010s", label: "2010s" },
      { id: "2020s", label: "2020s" }
    ];

    decadeContainer.innerHTML = decades.map(d => {
      const isActive = this.activeDecade === d.id;
      return `
        <button onclick="ArchiveCenter.setDecade('${d.id}')"
          class="pill ${
            isActive 
              ? 'pill-on' 
              : ''
          }">
          ${d.label}
        </button>
      `;
    }).join('');

    const sports = [
      { id: "all", label: "All sports" },
      { id: "olympics", label: "Olympics" },
      { id: "cricket", label: "Cricket" },
      { id: "football", label: "Football" },
      { id: "basketball", label: "Basketball" },
      { id: "tennis", label: "Tennis" },
      { id: "f1", label: "F1" }
    ];

    sportContainer.innerHTML = sports.map(s => {
      const isActive = this.activeSport === s.id;
      return `
        <button onclick="ArchiveCenter.setSport('${s.id}')"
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

  renderMatches() {
    const container = document.getElementById("archive-grid-container");
    const countLabel = document.getElementById("archive-match-count");
    if (!container) return;

    const matches = this.getFilteredMatches();
    if (countLabel) countLabel.innerText = `${matches.length} records`;

    if (matches.length === 0) {
      container.innerHTML = `
        <div class="col-span-full py-16 text-center text-slate-400 bg-slate-900/60 rounded-3xl border border-slate-800">
          <i data-lucide="archive-x" class="w-12 h-12 mx-auto text-slate-600 mb-3"></i>
          <p class="text-sm font-semibold text-white">No historic matches found matching your filters.</p>
          <p class="text-xs text-slate-500 mt-1">Try resetting decade or sport filters.</p>
        </div>
      `;
      if (window.lucide) window.lucide.createIcons();
      return;
    }

    container.innerHTML = matches.map(match => {
      return `
        <div class="glass-panel rounded-2xl overflow-hidden glass-card-hover border border-slate-800/90 flex flex-col justify-between relative group">
          
          <div class="px-5 pt-5 flex items-center gap-2">
            <span class="badge badge-break">${match.year}</span>
            <span class="badge badge-post">${match.sport}</span>
          </div>
          <div class="p-5 flex-1 flex flex-col justify-between">
            <div>
              <h3 class="text-base font-bold font-display text-white group-hover:text-amber-400 transition-colors leading-snug">
                ${match.headline}
              </h3>
              
              <div class="text-xs text-slate-400 font-mono mt-1 mb-3">
                ${match.event} • ${match.venue}
              </div>

              <!-- Score / Outcome Box -->
              <div class="bg-slate-900/80 rounded-xl p-3 border border-slate-800 mb-3 text-xs font-mono">
                <div class="flex items-center justify-between">
                  <div class="flex items-center space-x-2">
                    <span>${match.teams.team1.flag}</span>
                    <span class="font-bold text-white">${match.teams.team1.name}</span>
                  </div>
                  <span class="font-bold text-cyan-300">${match.teams.team1.score}</span>
                </div>
                <div class="flex items-center justify-between mt-1.5 pt-1.5 border-t border-slate-800/60">
                  <div class="flex items-center space-x-2">
                    <span>${match.teams.team2.flag}</span>
                    <span class="font-bold text-white">${match.teams.team2.name}</span>
                  </div>
                  <span class="font-bold text-cyan-300">${match.teams.team2.score}</span>
                </div>
                <div class="text-xs font-semibold text-emerald-400 mt-2 text-right">
                  Result: ${match.winner}
                </div>
              </div>

              <!-- Excerpt -->
              <p class="text-xs text-slate-300 line-clamp-2 leading-relaxed mb-3">
                ${match.summary}
              </p>
            </div>

            <!-- Footer: Source Link & Read Report Action -->
            <div class="pt-3 border-t border-slate-800/80 space-y-2">
              <div class="flex items-center justify-between text-xs text-slate-400 font-mono">
                <span class="truncate">Source: <a href="${match.sourceUrl}" target="_blank" rel="noopener noreferrer" class="text-cyan-400 hover:underline">${match.sourceName}</a></span>
              </div>

              <div class="flex items-center space-x-2">
                <button onclick="ArchiveCenter.openMatchModal('${match.id}')"
                  class="flex-1 py-2 px-3 rounded-xl text-xs font-semibold bg-slate-800 hover:bg-amber-500 hover:text-slate-950 text-slate-200 border border-slate-700 hover:border-amber-400 transition-all flex items-center justify-center space-x-1.5">
                  <i data-lucide="book-open" class="w-3.5 h-3.5"></i>
                  <span>Read the report</span>
                </button>
                <a href="https://www.youtube.com/results?search_query=${encodeURIComponent(match.event + ' ' + match.teams.team1.name + ' ' + match.teams.team2.name)}" target="_blank" rel="noopener noreferrer"
                  class="px-3 py-2 rounded-xl text-xs font-semibold bg-red-600/20 hover:bg-red-600 text-red-300 hover:text-white border border-red-500/30 transition-all flex items-center justify-center space-x-1" title="Search YouTube for this match">
                  <i data-lucide="play" class="w-3.5 h-3.5"></i>
                  <span>Find video</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      `;
    }).join('');

    if (window.lucide) window.lucide.createIcons();
  },

  openMatchModal(matchId) {
    const match = window.HISTORIC_MATCHES.find(m => m.id === matchId);
    if (!match) return;

    const modal = document.getElementById("archive-match-modal");
    const content = document.getElementById("archive-modal-content");
    if (!modal || !content) return;

    content.innerHTML = `
      <div class="relative">
        <!-- Close Button -->
        <button onclick="ArchiveCenter.closeMatchModal()" class="absolute top-0 right-0 p-2 text-slate-400 hover:text-white rounded-full bg-slate-800/80 border border-slate-700 z-10">
          <i data-lucide="x" class="w-5 h-5"></i>
        </button>

        <div class="flex items-center space-x-3 mb-2 flex-wrap gap-2">
          <span class="px-3 py-1 rounded-full text-xs font-mono font-bold bg-amber-500/20 text-amber-300 border border-amber-500/30">
            ${match.year} • ${match.decade} ARCHIVE
          </span>
          <span class="px-2.5 py-1 rounded-full text-xs  font-mono bg-cyan-500/20 text-cyan-300 border border-cyan-500/30">
            ${match.sport}
          </span>
          <span class="text-xs text-slate-400 font-mono">${match.date}</span>
        </div>

        <h2 class="text-2xl md:text-3xl font-extrabold font-display text-white mt-2 leading-tight">
          ${match.headline}
        </h2>
        <div class="text-sm text-cyan-400 font-mono mt-1 mb-6">
          ${match.event} • ${match.venue}
        </div>

        <!-- Official Source Credit Card -->
        <div class="mb-6 p-3 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-between text-xs font-mono">
          <div class="flex items-center space-x-2 text-slate-300">
            <i data-lucide="shield-check" class="w-4 h-4 text-emerald-400"></i>
            <span>Reference: <strong class="text-white">${match.sourceName}</strong></span>
          </div>
          <a href="${match.sourceUrl}" target="_blank" rel="noopener noreferrer" class="text-cyan-400 hover:text-cyan-300 underline font-semibold flex items-center space-x-1">
            <span>View Source Record</span>
            <i data-lucide="external-link" class="w-3.5 h-3.5"></i>
          </a>
        </div>

        <!-- Scores and Result Box -->
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4 bg-slate-900/90 rounded-2xl p-5 border border-slate-800 mb-6">
          <div>
            <div class="text-xs text-slate-400  font-mono mb-1 font-bold">Teams & Match Scores</div>
            <div class="space-y-2 mt-2">
              <div class="flex items-center justify-between text-sm">
                <span class="font-bold text-white flex items-center space-x-2">
                  <span>${match.teams.team1.flag}</span>
                  <span>${match.teams.team1.name}</span>
                </span>
                <span class="font-mono font-bold text-amber-400 text-base">${match.teams.team1.score}</span>
              </div>
              <div class="flex items-center justify-between text-sm">
                <span class="font-bold text-white flex items-center space-x-2">
                  <span>${match.teams.team2.flag}</span>
                  <span>${match.teams.team2.name}</span>
                </span>
                <span class="font-mono font-bold text-amber-400 text-base">${match.teams.team2.score}</span>
              </div>
            </div>
          </div>

          <div class="border-t md:border-t-0 md:border-l border-slate-800 pt-3 md:pt-0 md:pl-5 flex flex-col justify-center">
            <div class="text-xs text-slate-400  font-mono font-bold">Result</div>
            <div class="text-lg font-bold text-emerald-400 mt-1">${match.winner}</div>
            <div class="text-xs text-slate-300 mt-0.5">${match.margin}</div>
            <div class="text-xs text-cyan-300 mt-2 font-mono">
              <span class="text-slate-400">Honoree / POTM:</span> ${match.playerOfTheMatch}
            </div>
          </div>
        </div>

        <!-- Cricinfo Vintage Match Report -->
        <div class="space-y-6">
          <div class="bg-slate-900/60 rounded-2xl p-5 border border-slate-800/80">
            <h4 class="text-base font-bold font-display text-amber-400 mb-2 flex items-center space-x-2">
              <i data-lucide="newspaper" class="w-4 h-4"></i>
              <span>Match report</span>
            </h4>
            <p class="text-slate-300 text-sm leading-relaxed whitespace-pre-line font-sans">
              ${match.vintageReport}
            </p>
          </div>

          <!-- Turning Point & Impact -->
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div class="p-4 rounded-xl bg-cyan-950/20 border border-cyan-800/30">
              <h5 class="text-xs font-bold  text-cyan-400 font-mono mb-2 flex items-center space-x-1.5">
                <i data-lucide="zap" class="w-4 h-4"></i>
                <span>The Pivotal Turning Point</span>
              </h5>
              <p class="text-xs text-slate-300 leading-relaxed">${match.turningPoint}</p>
            </div>

            <div class="p-4 rounded-xl bg-purple-950/20 border border-purple-800/30">
              <h5 class="text-xs font-bold  text-purple-400 font-mono mb-2 flex items-center space-x-1.5">
                <i data-lucide="history" class="w-4 h-4"></i>
                <span>Historical Impact & Global Legacy</span>
              </h5>
              <p class="text-xs text-slate-300 leading-relaxed">${match.impactAnalysis}</p>
            </div>
          </div>

          <!-- Key Statistical Highlights -->
          <div class="bg-slate-900/60 rounded-2xl p-5 border border-slate-800/80">
            <h4 class="text-sm font-bold  font-mono text-slate-300 mb-3 flex items-center space-x-2">
              <i data-lucide="bar-chart-2" class="w-4 h-4 text-emerald-400"></i>
              <span>Match Milestone Metrics</span>
            </h4>
            <div class="grid grid-cols-2 sm:grid-cols-4 gap-3">
              ${match.statsHighlights.map(st => `
                <div class="bg-slate-900 rounded-xl p-3 border border-slate-800 text-center">
                  <div class="text-xs text-slate-400">${st.label}</div>
                  <div class="text-sm font-bold text-emerald-400 font-mono mt-1">${st.value}</div>
                </div>
              `).join('')}
            </div>
          </div>

          <!-- Top Performers -->
          <div class="bg-slate-900/60 rounded-2xl p-5 border border-slate-800/80">
            <h4 class="text-sm font-bold  font-mono text-slate-300 mb-3 flex items-center space-x-2">
              <i data-lucide="award" class="w-4 h-4 text-amber-400"></i>
              <span>Top Individual Performers</span>
            </h4>
            <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
              ${match.topPerformers.map(tp => `
                <div class="p-3 rounded-xl bg-slate-900 border border-slate-800 text-xs">
                  <div class="font-bold text-white">${tp.name}</div>
                  <div class="text-xs text-cyan-400 font-mono">${tp.role}</div>
                  <div class="text-slate-300 mt-1">${tp.stat}</div>
                </div>
              `).join('')}
            </div>
          </div>
        </div>
      </div>
    `;

    modal.classList.remove("hidden");
    modal.classList.add("flex");
    if (window.lucide) window.lucide.createIcons();
  },

  closeMatchModal() {
    const modal = document.getElementById("archive-match-modal");
    if (modal) {
      modal.classList.add("hidden");
      modal.classList.remove("flex");
    }
  }
};
