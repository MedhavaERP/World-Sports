// WORLD SPORTS - 1-100 Sports Directory & Olympic Almanac Engine
window.SportsDirectoryEngine = {
  activeCategory: "all",
  activeOlympicFilter: "all",
  searchQuery: "",
  activeSportModal: null,

  init() {
    this.renderCategoryPills();
    this.renderSportsGrid();
    this.setupDirectorySearch();
  },

  renderCategoryPills() {
    const container = document.getElementById("sports-dir-category-pills");
    if (!container) return;

    const categories = [
      { id: "all", label: `Top 1-100 Ranked (${window.ALL_SPORTS_DIRECTORY.length})` },
      { id: "Ball & Goal", label: "Ball & Goal" },
      { id: "Bat & Ball", label: "Bat & Ball" },
      { id: "Combat & Martial", label: "Combat & Martial" },
      { id: "Olympic Track & Field", label: "Track & Field" },
      { id: "Water & Aquatics", label: "Water & Aquatics" },
      { id: "Racquet", label: "Racquet" },
      { id: "Wheels & Motors", label: "Wheels & Motors" },
      { id: "Gymnastic & Artistic", label: "Gymnastic & Urban" },
      { id: "Precision", label: "Precision & Mind" },
      { id: "Winter Olympic", label: "Winter" },
      { id: "Traditional & Combat", label: "Traditional & Kabaddi" }
    ];

    container.innerHTML = categories.map(cat => {
      const isActive = this.activeCategory === cat.id;
      return `
        <button onclick="SportsDirectoryEngine.setCategory('${cat.id}')"
          class="pill ${
            isActive 
              ? 'pill-on' 
              : ''
          }">
          ${cat.label}
        </button>
      `;
    }).join('');
  },

  setCategory(catId) {
    this.activeCategory = catId;
    this.renderCategoryPills();
    this.renderSportsGrid();
  },

  setOlympicFilter(filterId) {
    this.activeOlympicFilter = filterId;
    document.querySelectorAll('[data-olympic]').forEach(b => b.classList.toggle('pill-on', b.dataset.olympic === filterId));
    this.renderSportsGrid();
  },

  setupDirectorySearch() {
    const input = document.getElementById("sports-dir-search-input");
    if (!input) return;

    input.addEventListener("input", (e) => {
      this.searchQuery = e.target.value.toLowerCase().trim();
      this.renderSportsGrid();
    });
  },

  getFilteredSports() {
    return (window.ALL_SPORTS_DIRECTORY || []).filter(sport => {
      const matchesCategory = this.activeCategory === "all" || sport.category === this.activeCategory;
      const matchesOlympic = this.activeOlympicFilter === "all" || 
        (this.activeOlympicFilter === "summer" && sport.olympicStatus.toLowerCase().includes("summer")) ||
        (this.activeOlympicFilter === "winter" && sport.olympicStatus.toLowerCase().includes("winter")) ||
        (this.activeOlympicFilter === "la28" && sport.olympicStatus.toLowerCase().includes("la 2028"));

      const matchesSearch = !this.searchQuery ||
        sport.name.toLowerCase().includes(this.searchQuery) ||
        sport.category.toLowerCase().includes(this.searchQuery) ||
        sport.governingBody.toLowerCase().includes(this.searchQuery) ||
        sport.reigningChampions.toLowerCase().includes(this.searchQuery) ||
        sport.greatestAthletes.some(a => a.toLowerCase().includes(this.searchQuery));

      return matchesCategory && matchesOlympic && matchesSearch;
    });
  },

  renderSportsGrid() {
    const container = document.getElementById("sports-dir-grid-container");
    const countBadge = document.getElementById("sports-dir-count-badge");
    if (!container) return;

    const sports = this.getFilteredSports();
    if (countBadge) countBadge.innerText = `${sports.length} sports`;

    if (sports.length === 0) {
      container.innerHTML = `
        <div class="col-span-full py-16 text-center text-slate-400 bg-slate-900/60 rounded-3xl border border-slate-800">
          <i data-lucide="search-x" class="w-12 h-12 mx-auto text-slate-600 mb-3"></i>
          <p class="text-base font-bold text-white">No sports found matching "${this.searchQuery}".</p>
          <p class="text-xs text-slate-500 font-mono mt-1">Try searching for Football, Cricket, Kabaddi, Gymnastics, Swimming, or F1.</p>
        </div>
      `;
      if (window.lucide) window.lucide.createIcons();
      return;
    }

    container.innerHTML = sports.map(sport => `
      <div onclick="SportsDirectoryEngine.openSportModal('${sport.id}')"
        class="bg-slate-900/80 rounded-2xl p-5 border border-slate-800 hover:border-cyan-500/60 shadow-lg hover:shadow-cyan-950/40 transition-all cursor-pointer group flex flex-col justify-between">
        <div>
          <!-- Top Row: Viewership Rank + Category + Olympic Badge -->
          <div class="flex items-center justify-between pb-3 border-b border-slate-800 text-xs font-mono">
            <div class="flex items-center space-x-2">
              <span class="w-7 h-7 rounded-lg bg-cyan-500 text-slate-950 font-black flex items-center justify-center text-xs shadow-md shadow-cyan-950/60">
                #${sport.rank}
              </span>
              <span class="text-slate-400 font-bold  text-xs">${sport.category}</span>
            </div>
            <span class="px-2 py-0.5 rounded text-xs font-bold bg-amber-500/10 text-amber-300 border border-amber-500/20">
              ${sport.viewers} (est.)
            </span>
          </div>

          <!-- Sport Name & Icon -->
          <div class="mt-4 ">
            
            <div>
              <h3 class="text-lg font-bold font-display text-white group-hover:text-cyan-300 transition-colors leading-tight">
                ${sport.name}
              </h3>
              <div class="text-xs text-slate-400 font-mono mt-0.5">${sport.governingBody.split('(')[0].trim()}</div>
            </div>
          </div>

          <!-- Brief Summary -->
          <p class="text-xs text-slate-400 mt-3 line-clamp-2 leading-relaxed">
            ${sport.description}
          </p>

          <!-- Reigning Champions Pill -->
          <div class="mt-4 bg-slate-950/80 p-2.5 rounded-xl border border-slate-800/80 text-xs font-mono">
            <div class="text-cyan-400 font-bold  text-xs mb-1">Champions (mostly 2024 data)</div>
            <div class="text-slate-300 line-clamp-1">${sport.reigningChampions}</div>
          </div>
        </div>

        <!-- Card Footer -->
        <div class="mt-4 pt-3 border-t border-slate-800 flex items-center justify-between text-xs">
          <span class="text-slate-500 font-mono text-xs truncate max-w-[150px]">${sport.olympicStatus.split('(')[0]}</span>
          <span class="text-cyan-400 group-hover:underline font-bold font-mono text-xs flex items-center space-x-1">
            <span>Read more</span>
            <i data-lucide="chevron-right" class="w-3.5 h-3.5"></i>
          </span>
        </div>
      </div>
    `).join('');

    if (window.lucide) window.lucide.createIcons();
  },

  openSportModal(sportId) {
    const sport = (window.ALL_SPORTS_DIRECTORY || []).find(s => s.id === sportId);
    if (!sport) return;

    const modal = document.getElementById("sport-detail-modal");
    const container = document.getElementById("sport-detail-modal-container");
    if (!modal || !container) return;

    container.innerHTML = `
      <div class="relative bg-slate-950 rounded-3xl overflow-hidden border border-slate-800 shadow-2xl max-w-4xl w-full p-6 sm:p-8 text-white max-h-[90vh] overflow-y-auto">
        <!-- Close Button -->
        <button onclick="SportsDirectoryEngine.closeSportModal()"
          class="absolute top-5 right-5 w-9 h-9 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white flex items-center justify-center transition-colors z-20">
          <i data-lucide="x" class="w-5 h-5"></i>
        </button>

        <!-- Sport Header -->
        <div class="flex items-start space-x-4">
          
          <div>
            <div class="flex items-center space-x-2 text-xs font-mono mb-1">
              <span class="px-2.5 py-0.5 rounded-full font-bold bg-cyan-500/20 text-cyan-300 border border-cyan-500/40">
                Approx. rank #${sport.rank}
              </span>
              <span class="text-slate-400">•</span>
              <span class="text-amber-400 font-bold">${sport.viewers} (est.)</span>
            </div>
            <h2 class="text-2xl sm:text-4xl font-extrabold font-display text-white">
              ${sport.name}
            </h2>
            <div class="text-xs text-slate-400 font-mono mt-1">${sport.governingBody}</div>
          </div>
        </div>

        <!-- Two Column Meta Section -->
        <div class="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
          <div class="bg-slate-900/80 p-4 rounded-2xl border border-slate-800 text-xs">
            <div class="text-cyan-400 font-bold  font-mono text-xs mb-1">Olympic Status & Disciplines</div>
            <div class="font-semibold text-white mb-2">${sport.olympicStatus}</div>
            <div class="flex flex-wrap gap-1.5">
              ${(sport.olympicDisciplines || []).map(d => `
                <span class="px-2 py-0.5 rounded-md text-xs font-mono bg-slate-800 text-slate-300 border border-slate-700">${d}</span>
              `).join('')}
            </div>
          </div>

          <div class="bg-slate-900/80 p-4 rounded-2xl border border-slate-800 text-xs">
            <div class="text-amber-400 font-bold  font-mono text-xs mb-1">Champions (mostly 2024 data, may have changed)</div>
            <div class="text-slate-200 leading-relaxed font-sans mt-1">${sport.reigningChampions}</div>
          </div>
        </div>

        <!-- Description & Rules Overview -->
        <div class="mt-5 p-5 rounded-2xl bg-slate-900/50 border border-slate-800/80 text-xs leading-relaxed text-slate-300 font-sans">
          <h4 class="text-xs font-bold font-mono  text-slate-400 mb-1.5">Rules, Format & Sporting Evolution</h4>
          <p>${sport.description}</p>
        </div>

        <!-- All-Time Legends Showcase -->
        <div class="mt-5">
          <h4 class="text-xs font-bold  font-mono text-slate-400 mb-2">All-Time Iconic Legends in ${sport.name}</h4>
          <div class="flex flex-wrap gap-2">
            ${(sport.greatestAthletes || []).map(athlete => `
              <span class="px-3 py-1.5 rounded-xl text-xs font-semibold bg-slate-900 text-cyan-300 border border-slate-800 flex items-center space-x-1.5">
                <i data-lucide="award" class="w-3.5 h-3.5 text-amber-400"></i>
                <span>${athlete}</span>
              </span>
            `).join('')}
          </div>
        </div>

        <!-- Actions Bar -->
        <div class="mt-8 pt-5 border-t border-slate-800 flex flex-wrap items-center justify-between gap-3">
          <div class="flex items-center space-x-3">
            <a href="https://www.youtube.com/results?search_query=${encodeURIComponent(sport.name + ' official highlights')}" target="_blank" rel="noopener noreferrer" class="btn">Find highlights on YouTube ↗</a>
            <a href="${sport.olympicUrl || sport.officialUrl}" target="_blank" rel="noopener noreferrer"
              class="px-4 py-2.5 rounded-xl font-semibold font-mono text-xs bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-700 transition-all flex items-center space-x-2">
              <span>Official page</span>
              <i data-lucide="external-link" class="w-3.5 h-3.5"></i>
            </a>
          </div>
        </div>
      </div>
    `;

    modal.classList.remove("hidden");
    modal.classList.add("flex");
    if (window.lucide) window.lucide.createIcons();
  },

  closeSportModal() {
    const modal = document.getElementById("sport-detail-modal");
    if (modal) {
      modal.classList.add("hidden");
      modal.classList.remove("flex");
    }
  }
};
