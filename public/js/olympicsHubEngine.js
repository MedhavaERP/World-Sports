// WORLD SPORTS - Comprehensive Olympic Games Almanac & Paris 2024 / LA 2028 Hub
window.OlympicsHubEngine = {
  init() {
    this.renderOlympicEditionsTimeline();
    this.renderLA28NewSports();
  },

  renderOlympicEditionsTimeline() {
    const container = document.getElementById("olympics-editions-timeline");
    if (!container) return;

    const editions = window.WORLD_SPORTS_BACKUP.olympicEditions;
    container.innerHTML = editions.map(ed => `
      <div class="bg-slate-900/80 p-5 rounded-2xl border border-slate-800 hover:border-amber-500/50 shadow-md transition-all flex flex-col justify-between group">
        <div>
          <div class="flex items-center justify-between text-xs font-mono mb-2">
            <span class="text-amber-400 font-bold text-sm">Olympiad ${ed.edition} • ${ed.year}</span>
            <span class="px-2 py-0.5 rounded text-xs font-bold bg-slate-800 text-slate-300">${ed.city}</span>
          </div>

          ${ed.champions ? `
            <div class="text-xs font-mono text-cyan-300 font-semibold mb-2">
              Top Nations: ${ed.champions}
            </div>
          ` : ''}

          <p class="text-xs text-slate-300 leading-relaxed font-sans mt-2">
            ${ed.highlights}
          </p>
        </div>

        <div class="mt-4 pt-3 border-t border-slate-800/80 flex items-center justify-between text-xs font-mono">
          <span class="text-slate-500">${I18n.t('refOnly')}</span>
          <a href="https://en.wikipedia.org/wiki/${ed.year}_Summer_Olympics" target="_blank" rel="noopener noreferrer" class="text-amber-400 hover:underline flex items-center space-x-1">
            <span>Wikipedia</span>
            <i data-lucide="external-link" class="w-3.5 h-3.5"></i>
          </a>
        </div>
      </div>
    `).join('');

    if (window.lucide) window.lucide.createIcons();
  },

  loadMedals() { Main.wikiInto("oly-medals", "All-time Olympic Games medal table", "best"); },

  renderLA28NewSports() {
    const container = document.getElementById("olympics-la28-sports");
    if (!container) return;

    const newSports = [
      {
        name: "Cricket (T20)",
        icon: "🏏",
        details: "Returns to the Olympics after 128 years. Men's and Women's six-team T20 tournament.",
        governing: "ICC"
      },
      {
        name: "Flag Football",
        icon: "🏈",
        details: "Non-contact, fast 5v5 American football format making its historic Olympic debut.",
        governing: "IFAF & NFL"
      },
      {
        name: "Squash",
        icon: "🎾",
        details: "The ultimate four-walled racket endurance battle finally joins the Olympic program.",
        governing: "WSF"
      },
      {
        name: "Baseball & Softball",
        icon: "⚾",
        details: "Returns to the American heartland at Dodger Stadium and classic baseball grounds.",
        governing: "WBSC & MLB"
      },
      {
        name: "Lacrosse (Sixes)",
        icon: "🥍",
        details: "Traditional North American sport returning in the thrilling 6v6 format.",
        governing: "World Lacrosse"
      }
    ];

    container.innerHTML = newSports.map(s => `
      <div class="bg-slate-900/80 p-5 rounded-2xl border border-slate-800 hover:border-cyan-500/50 shadow-md transition-all flex flex-col justify-between">
        <div>
          <div class="flex items-center space-x-3 mb-2">
            
            <div>
              <h4 class="font-bold font-display text-white text-base">${s.name}</h4>
              <span class="text-xs font-mono text-cyan-400 font-bold ">${s.governing}</span>
            </div>
          </div>
          <p class="text-xs text-slate-300 leading-relaxed font-sans mt-2">${s.details}</p>
        </div>
      </div>
    `).join('');
  }
};
