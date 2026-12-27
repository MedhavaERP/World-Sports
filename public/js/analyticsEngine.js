// World Sports - records and venues
window.AnalyticsEngine = {
  trendsChart: null,

  init() {},

  // Men's 100 m world record (World Athletics progression). Chart.js is loaded only when this page opens.
  RECORDS: [[1912, 10.6], [1921, 10.4], [1930, 10.3], [1936, 10.2], [1956, 10.1], [1960, 10.0], [1968, 9.95], [1983, 9.93], [1988, 9.92], [1991, 9.86], [1994, 9.85], [1996, 9.84], [1999, 9.79], [2005, 9.77], [2007, 9.74], [2008, 9.69], [2009, 9.58]],
  initTrendsChart() {
    const canvas = document.getElementById("analytics-evolution-canvas");
    if (!canvas || this.trendsChart) return;
    if (!window.Chart) {
      if (this.loading) return; this.loading = true;
      const s = document.createElement("script"); s.src = "/vendor/chart.min.js"; s.onload = () => this.initTrendsChart(); document.head.appendChild(s); return;
    }
    const ink = { color: "#525f78" }, grid = { color: "#e6eaf1" };
    this.trendsChart = new Chart(canvas, {
      type: "line",
      data: { datasets: [{ label: "Men's 100 m world record (seconds)", data: this.RECORDS.map(([x, y]) => ({ x, y })), borderColor: "#e2062c", backgroundColor: "#e2062c", stepped: true, borderWidth: 2, pointRadius: 3 }] },
      options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false }, tooltip: { callbacks: { title: i => String(i[0].parsed.x), label: i => `${i.parsed.y} s` } } },
        scales: { x: { type: "linear", min: 1910, max: 2026, ticks: { ...ink, callback: v => String(v) }, grid }, y: { ticks: { ...ink, callback: v => `${v.toFixed(1)} s` }, grid } } }
    });
  }
};
