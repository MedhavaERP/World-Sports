// WORLD SPORTS - Comprehensive Olympic Games Almanac & Paris 2024 / LA 2028 Hub
window.OlympicsHubEngine = {
  init() {
    this.renderOlympicEditionsTimeline();
    this.renderAllTimeMedalTable();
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
          <span class="text-slate-500">Local reference data</span>
          <a href="https://olympics.com/en/olympic-games" target="_blank" rel="noopener noreferrer" class="text-amber-400 hover:underline flex items-center space-x-1">
            <span>Historical Records</span>
            <i data-lucide="external-link" class="w-3.5 h-3.5"></i>
          </a>
        </div>
      </div>
    `).join('');

    if (window.lucide) window.lucide.createIcons();
  },

  renderAllTimeMedalTable() {
    const container = document.getElementById("olympics-alltime-medals");
    if (!container) return;

    const table = [
      { rank: 1, nation: "United States", code: "USA", flag: "https://flagcdn.com/w40/us.png", gold: 1105, silver: 879, bronze: 780, total: 2764 },
      { rank: 2, nation: "Soviet Union", code: "URS", flag: "https://flagcdn.com/w40/ru.png", gold: 473, silver: 376, bronze: 355, total: 1204 },
      { rank: 3, nation: "Great Britain", code: "GBR", flag: "https://flagcdn.com/w40/gb.png", gold: 298, silver: 340, bronze: 343, total: 981 },
      { rank: 4, nation: "China", code: "CHN", flag: "https://flagcdn.com/w40/cn.png", gold: 303, silver: 226, bronze: 198, total: 727 },
      { rank: 5, nation: "Germany", code: "GER", flag: "https://flagcdn.com/w40/de.png", gold: 305, silver: 305, bronze: 312, total: 922 },
      { rank: 6, nation: "France", code: "FRA", flag: "https://flagcdn.com/w40/fr.png", gold: 239, silver: 278, bronze: 298, total: 815 },
      { rank: 7, nation: "Italy", code: "ITA", flag: "https://flagcdn.com/w40/it.png", gold: 229, silver: 201, bronze: 228, total: 658 },
      { rank: 8, nation: "Australia", code: "AUS", flag: "https://flagcdn.com/w40/au.png", gold: 182, silver: 192, bronze: 226, total: 600 },
      { rank: 9, nation: "India", code: "IND", flag: "https://flagcdn.com/w40/in.png", gold: 10, silver: 10, bronze: 21, total: 41 }
    ];

    container.innerHTML = `
      <div class="overflow-x-auto">
        <table class="w-full text-left text-xs font-mono">
          <thead>
            <tr class="border-b border-slate-800 text-slate-400">
              <th class="py-3 px-3">Rank</th>
              <th>Nation</th>
              <th class="text-right text-amber-400">Gold</th>
              <th class="text-right text-slate-300">Silver</th>
              <th class="text-right text-amber-600">Bronze</th>
              <th class="text-right text-cyan-300 font-bold px-3">Total Medals</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-800/60">
            ${table.map(t => `
              <tr class="hover:bg-slate-800/40 transition-colors">
                <td class="py-2.5 px-3 font-bold text-slate-400">#${t.rank}</td>
                <td class="flex items-center space-x-2.5 py-2.5">
                  <img src="${t.flag}" class="w-6 h-4 rounded object-cover shadow-xs border border-slate-700" alt="">
                  <span class="font-bold text-white">${t.nation} (${t.code})</span>
                </td>
                <td class="text-right font-black text-amber-400">${t.gold}</td>
                <td class="text-right text-slate-300 font-bold">${t.silver}</td>
                <td class="text-right text-amber-600 font-bold">${t.bronze}</td>
                <td class="text-right font-black text-cyan-300 px-3 text-sm">${t.total}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    `;
  },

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
