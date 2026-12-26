// World Sports - records and venues
window.AnalyticsEngine = {
  trendsChart: null,

  init() {
    this.renderDecadeTrends();
    this.renderVenues();
  },

  renderDecadeTrends() {
    const container = document.getElementById("analytics-trends-cards");
    if (!container) return;

    const trends = [
      {
        title: "Cricket: ODI Run Rates Over 50 Years",
        stat: "About 3.9 an over (1975 World Cup) → about 5.8 (2023 World Cup)",
        badge: "Faster scoring",
        color: "text-emerald-400",
        desc: "Batting revolutions catalyzed by fielding restrictions, shorter boundaries, heavier willows, and the IPL era."
      },
      {
        title: "Football: World Cup Tactical Shifts",
        stat: "2-3-5 → 4-3-3 and high pressing",
        badge: "New tactics",
        color: "text-cyan-400",
        desc: "From individual dribbling matches to high-intensity counter-pressing (Gegenpressing) and inverted full-backs."
      },
      {
        title: "Basketball: The 3-Point Revolution",
        stat: "2.8 attempts a game (1979-80) → 35.1 (2023-24)",
        badge: "12 times more threes",
        color: "text-amber-400",
        desc: "Stephen Curry and mathematical analytics rewrote court geometry, replacing mid-range jumpers with deep perimeter spacing."
      },
      {
        title: "Athletics: Men's 100m Sprint Progression",
        stat: "10.6 s (1912) → 9.58 s (Usain Bolt, 2009)",
        badge: "1.02 seconds faster",
        color: "text-purple-400",
        desc: "A full second shaved off human limits via biomechanics, synthetic track surfaces, and spike plate engineering."
      }
    ];

    container.innerHTML = trends.map(t => `
      <div class="glass-panel rounded-2xl p-5 border border-slate-800 flex flex-col justify-between">
        <div>
          <div class="flex items-center justify-between mb-2">
            <span class="text-xs font-bold  font-mono ${t.color}">${t.badge}</span>
          </div>
          <h4 class="text-base font-bold font-display text-white">${t.title}</h4>
          <div class="text-sm font-mono font-black text-cyan-300 mt-2">${t.stat}</div>
          <p class="text-xs text-slate-400 mt-2 leading-relaxed">${t.desc}</p>
        </div>
      </div>
    `).join('');
  },

  renderVenues() {
    const container = document.getElementById("analytics-venues-container");
    if (!container) return;

    const venues = [
      {
        name: "Lord's Cricket Ground",
        city: "London, England",
        opened: 1814,
        sport: "Cricket",
        capacity: "31,100",
        legend: "Home of Cricket • 1975, 1979, 1983, 1999 & 2019 World Cup Finals"
      },
      {
        name: "Estádio do Maracanã",
        city: "Rio de Janeiro, Brazil",
        opened: 1950,
        sport: "Football",
        capacity: "78,838 (Record 199,854)",
        legend: "1950 Maracanazo • 2014 World Cup Final • Pelé's 1000th goal"
      },
      {
        name: "Eden Gardens",
        city: "Kolkata, India",
        opened: 1864,
        sport: "Cricket",
        capacity: "68,000",
        legend: "Miracle of 2001 (Laxman 281) • Rohit Sharma's 264 world record"
      },
      {
        name: "Santiago Bernabéu",
        city: "Madrid, Spain",
        opened: 1947,
        sport: "Football",
        capacity: "85,000",
        legend: "15-time European Champions home • 1982 World Cup Final"
      },
      {
        name: "Centre Court, Wimbledon",
        city: "London, UK",
        opened: 1922,
        sport: "Tennis",
        capacity: "14,979",
        legend: "Sacred cathedral of lawn tennis • 2008 Nadal-Federer epic"
      },
      {
        name: "Autodromo Nazionale Monza",
        city: "Monza, Italy",
        opened: 1922,
        sport: "Formula 1",
        capacity: "118,865",
        legend: "The Temple of Speed • Fastest recorded F1 average speeds in history"
      }
    ];

    container.innerHTML = venues.map(v => `
      <div class="p-4 rounded-xl bg-slate-900/60 border border-slate-800 text-xs">
        <div class="flex items-center justify-between mb-1">
          <span class="font-bold text-white text-sm">${v.name}</span>
          <span class="px-2 py-0.5 rounded text-xs font-mono bg-slate-800 text-cyan-400">${v.sport}</span>
        </div>
        <div class="text-slate-400 font-mono text-xs">${v.city} • Est. ${v.opened} • Cap: ${v.capacity}</div>
        <p class="text-slate-300 mt-2">${v.legend}</p>
      </div>
    `).join('');
  },

  // Men's 100 m world record (World Athletics progression). Chart.js is loaded only when this page opens.
  RECORDS: [[1912, 10.6], [1921, 10.4], [1930, 10.3], [1936, 10.2], [1956, 10.1], [1960, 10.0], [1968, 9.95], [1983, 9.93], [1988, 9.92], [1991, 9.86], [1994, 9.85], [1996, 9.84], [1999, 9.79], [2005, 9.77], [2007, 9.74], [2008, 9.69], [2009, 9.58]],
  initTrendsChart() {
    const canvas = document.getElementById("analytics-evolution-canvas");
    if (!canvas || this.trendsChart) return;
    if (!window.Chart) {
      if (this.loading) return; this.loading = true;
      const s = document.createElement("script"); s.src = "vendor/chart.min.js"; s.onload = () => this.initTrendsChart(); document.head.appendChild(s); return;
    }
    const ink = { color: "#9fb1a6" }, grid = { color: "rgba(255,255,255,0.06)" };
    this.trendsChart = new Chart(canvas, {
      type: "line",
      data: { datasets: [{ label: "Men's 100 m world record (seconds)", data: this.RECORDS.map(([x, y]) => ({ x, y })), borderColor: "#ff4b1f", backgroundColor: "#ff4b1f", stepped: true, borderWidth: 2, pointRadius: 3 }] },
      options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false }, tooltip: { callbacks: { title: i => String(i[0].parsed.x), label: i => `${i.parsed.y} s` } } },
        scales: { x: { type: "linear", min: 1910, max: 2026, ticks: { ...ink, callback: v => String(v) }, grid }, y: { ticks: { ...ink, callback: v => `${v.toFixed(1)} s` }, grid } } }
    });
  }
};
