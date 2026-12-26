# 📜 WORLD SPORTS / SPORTSDUNIA — Project Rule Book

This rule book defines the mandatory standards for data authenticity, broadcasting compliance, UI/UX quality, technical architecture, and QA verification for the **WORLD SPORTS / SPORTSDUNIA** project. Any future developer or AI agent modifying this codebase **must** follow these rules without exception.

---

## RULE 1 — Zero Fake Data Policy (Highest Priority)
1. **Never fabricate a live match.** Do not invent scores, match statuses, venues, dates, commentary, or "LIVE IN PROGRESS" badges for past, simulated, or nonexistent matches.
2. **Blank/Honest > Fake.** If an official API returns zero live games, times out, or requires a paid key, display a clear status message (e.g., *"No live matches right now"* or *"Scheduled — starts at HH:MM IST"*).
3. **Clearly distinguish Demo/Archive vs Live.** Historical scorecards (e.g., 2024 Pune Test, 2022 FIFA Final) belong strictly in the **100-Year Archive** or **Completed Results**, never labeled `LIVE`.
4. **No fake timestamps or fake viewer counts.** If viewer numbers or "Updated X mins ago" labels are shown, they must come from an actual source or be omitted/marked as estimates.

---

## RULE 2 — Authorized Sources & Credit Attribution
1. Every live score, schedule, stat, video link, and image must come from an **authorized sports federation, governing body, official broadcaster, or verified public/licensed API**, such as:
   - **Multi-Sport / Olympic:** IOC (`olympics.com`), Eurovision Sport (`eurovisionsport.com`)
   - **Cricket:** ICC, BCCI, CA, ECB, NZC, PCB, ESPNcricinfo RSS
   - **Football:** FIFA, UEFA, The FA / Premier League, RFEF / La Liga
   - **Basketball:** FIBA, NBA
   - **Kabaddi:** IKF, Pro Kabaddi League (`prokabaddi.com`)
   - **Tennis:** ITF, ATP Tour, WTA Tour
   - **Athletics / Aquatics / Gymnastics:** World Athletics, World Aquatics, FIG
   - **Hockey / Motorsport / Others:** FIH, FIA / Formula 1, World Rugby, WBSC, ITTF, BWF, WKF, FIDE, UWW, NFL
2. **Mandatory Credit & Source Link:** Every match card, article, player profile, and broadcast modal must credit its governing body / data source and include a working outbound link (`target="_blank" rel="noopener noreferrer"`).
3. **No unauthorized scraping/piracy:** Do not bypass paywalls, CAPTCHAs, DRM, or bot checks. Do not link to illegal streaming sites.

---

## RULE 3 — Official Live Broadcasting ("Where to Watch") Rules
1. Never claim the site directly streams live copyrighted broadcasts unless backed by an official embed/license.
2. Instead, show a structured **Where to Watch Live** guide per match with:
   - Sanctioning body
   - Region-wise authorized **TV channels** (e.g., Star Sports, Sports18, Sony Sports, DD Sports, Sky Sports, TNT Sports, NBC/USA, Willow TV)
   - Official **OTT apps & direct links** (e.g., JioCinema, Disney+ Hotstar, Sony LIV, FanCode, Peacock, ESPN+, NBA League Pass, Tennis TV)
   - Local & IST kick-off/toss time, venue, pricing/free-tier note, and commentary languages.
3. Verify that all broadcast links open properly and point to the genuine broadcaster domain.

---

## RULE 4 — Global Multi-Sport Scope & 1–100 Ranking Ladder
1. **Never become cricket-only.** The brand is **WORLD SPORTS / SPORTSDUNIA**, covering global international, domestic, and league competitions across all major sports.
2. Maintain the **1–100 Sports Directory** (`data/allSportsDirectory.js`) ordered by global viewership/fanbase (Football #1, Cricket #2, Basketball #3, ... through #100 Olympic Esports).
3. Include **all IOC Summer & Winter Olympic sports** (`olympics.com/en/sports/`), **LA 2028 additions** (Cricket T20, Flag Football, Squash, Baseball/Softball, Lacrosse), and major regional sports (Kabaddi, Kho-Kho, Mallakhamb, Sepak Takraw, etc.).
4. Support category pills, Olympic filter (`all`, `summer`, `winter`, `la28`), and instant in-directory search.

---

## RULE 5 — Sports Match Logic & Data Integrity
1. **Team/Role Consistency:** In cricket scorecards and commentary, the **batting team's players** must strictly match the batters listed at the crease, and the **bowling team's players** must strictly match the active bowler(s). Never invert teams.
2. **Validate Every Record Before Display:** Check `score`, `overs`, `wickets`, `statusBadge`, `matchDate`, `venue`, and `recentBalls` for valid types and non-contradictory values.
3. **Defensive Rendering:** Always use safe fallbacks (`|| []`, `|| {}`, `|| '-'`) so undefined fields never throw uncaught `TypeError`s and crash the page.
4. **Accurate Units & Formats:** Keep IST/UTC times clearly labeled; separate Test / ODI / T20, 90-min Football / AET / Penalties, 4-quarter Basketball, and Best-of-3/5 Tennis.

---

## RULE 6 — UI/UX & Design System Rules
1. **Visual Direction:** SportsDunia-inspired dark editorial sports layout merged with Eurovision Sport dark broadcast aesthetics:
   - Background: `#070a12` / `#070b14`
   - Cards: `#121620` with subtle slate borders (`#1e293b` / `rgba(255,255,255,0.08)`)
   - Accents: Cyan (`#38bdf8`), Live Red (`#ef4444` pulse only for genuinely live items), Gold/Amber (`#f59e0b`), Emerald (`#10b981`)
   - Typography: `Inter` (UI/body), `Chakra Petch` (display/headers), `JetBrains Mono` (scores, stats, dates, badges)
2. **No Static Screenshot Clones:** Every tab, dropdown, match card, category tile, search result, modal, and close button must be interactive and functional.
3. **Consistent Layout Sections (Home):**
   - Sticky Header (Brand, Sport Dropdowns, Universal Search, App/Profile controls)
   - 1–100 Viewership Ranking Ticker
   - Hero Featured Tour Slider (with slide controls)
   - Multi-Sport Match Center Strip (`All`, `Cricket`, `Football`, `Kabaddi`, `NBA`, `Tennis`, plus `Live` vs `All Matches` toggle)
   - Latest News and Analysis (Featured Left + 2-Col Grid Right)
   - Explore By Categories (15+ tiles -> Dedicated Sport Hub pages)
   - Multi-column Footer with official governing body links
4. **Responsive:** Must work cleanly on desktop, tablet, and mobile (`overflow-x-auto no-scrollbar` for horizontal strips).

---

## RULE 7 — Offline Backup & Zero-Blank-Page Search Rules
1. Keep verified historical/encyclopedic data pre-indexed inside local backup modules:
   - `data/allSportsDirectory.js` (1–100 sports)
   - `data/sportsBackupDatabase.js` (Olympics 1896–2028, FIFA WC, ICC WC, PKL, Knowledge Graph)
   - `data/playersData.js` (Multi-sport Hall of Fame)
   - `data/sportsData.js` (100-year historic matches)
2. Universal search in `js/app.js` must:
   - Tokenize multi-word queries and ignore filler words (`of`, `in`, `the`, `a`, `an`, `and`, `or`)
   - Search across all local indexes simultaneously
   - Never freeze on a single static result and never return a blank screen without helpful fallback feedback.

---

## RULE 8 — Engineering & Architecture Rules
1. **Zero-Build-Required Core:** Keep `index.html`, `styles.css`, `data/*.js`, `js/*.js`, and `server.js` runnable immediately via `node server.js` (no mandatory build step required to serve the app).
2. **Isolated Module Bootstrapping:** Every engine module initialized in `App.init()` must execute inside its own `try/catch` block and log warnings cleanly without halting other modules.
3. **Backend API (`server.js`):**
   - Expose `/api/all-live-games` (and alias `/api/live-scores`)
   - Return structured JSON with `updatedAt` ISO timestamp and `boards[]`
   - Handle each board fetch in its own `try/catch` so one failing upstream feed does not kill the whole API response.
4. **No Dead Code or Broken Syntax:** Never leave unclosed template literals, undefined DOM IDs, or broken script paths in `index.html`.
5. **Security & Privacy:** Never hardcode secret API keys in client-side JS; keep private keys in server-side `.env` variables if added later.

---

## RULE 9 — Mandatory Pre-Live Verification Checklist
Before telling the user the website is "live" or "verified", complete every check below:
- [ ] **Syntax check:** Validate all `.js` files in `data/`, `js/`, and `server.js` with Node (`new Function` or `node --check`).
- [ ] **Server check:** Start `node server.js` and verify HTTP `200` on `/` and valid JSON from `/api/all-live-games`.
- [ ] **Live data audit:** Confirm no past/archived match is labeled `LIVE`; verify batting/bowling teams and scores match reality.
- [ ] **UI & Click test:** Test every top nav dropdown, `Live` vs `All Matches` toggle, `Where to Watch Live` modal, `1-100 Sports` filters, `Sport Hub` view, `Olympics Hub`, `Athletic Hall` radar chart, and `Fantasy Studio`.
- [ ] **Search test:** Query `kabaddi`, `gymnastics`, `neeraj`, `dravid`, `sobers`, `messi`, `jordan`, `snooker`, `padel`, and `1936 berlin` — confirm instant relevant results.
- [ ] **Console check:** Open browser DevTools and verify zero uncaught `TypeError` / `SyntaxError` / `404` script errors.
- [ ] **Honest status report:** Explicitly state which feeds are fetched live from external APIs vs which datasets are local offline archives/snapshots.

---

## RULE 10 — Current Known Gap Notice (As of Export)
To keep this rule book 100% honest with Rule 1:
- `server.js` currently connects live to **5 upstream feeds** (Cricinfo RSS + ESPN EPL, La Liga, NBA, NFL). To cover *every* global association (FIFA, FIBA, ATP/WTA, BWF, IKF/PKL, FIH, F1, Olympics, domestic boards worldwide), integrate licensed multi-sport APIs (e.g., Sportradar, API-Sports, CricAPI/EntitySport, official federation feeds) on the server with caching and rate limiting.
- `data/liveMatchesData.js` and `data/newsData.js` currently store **static snapshot records**. Always replace or refresh them from verified live feeds before production deployment, and never display static snapshots as live real-time matches.
- `data/allSportsDirectory.js` holds all 100 ranked sports, and several `videoUrl` fields share a placeholder YouTube embed ID (`50q1fPtNK_Q`) — replace each sport's `videoUrl` with its verified official federation highlight video URL when curating the video library.
