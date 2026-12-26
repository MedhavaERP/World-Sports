# MASTER PROMPT — WORLD SPORTS / SPORTSDUNIA Platform

> Copy and paste this entire prompt into any AI coding agent or developer brief to build, audit, or upgrade the **World Sports / SportsDunia** multi-sport platform from scratch.

---

## Project Vision

Build a full-featured, production-grade **Global Multi-Sport Platform** combining:
1. **SportsDunia-style (`sportsdunia.com`)** multi-sport news, live match strip, category hubs, and official **"Where to Watch Live"** broadcast guides — expanded to cover **100+ sports**, not just cricket or a handful of leagues.
2. **Eurovision Sport-style (`eurovisionsport.com`)** dark-mode broadcast aesthetic, bold hero showcase, clean typography, and instant video/highlight access.
3. **100-Year Global Sports Almanac (1920–2026+)** covering historic games, Olympic Games (1896–2028), FIFA World Cups, ICC World Cups, Pro Kabaddi League, F1, Tennis Grand Slams, Basketball, Hockey, and more.
4. **Universal Athletic Hall of Fame & Head-to-Head Comparison** with interactive 6-axis radar charts and verified career statistics across all major sports.
5. **Fantasy Studio (Dream11-style)** with manual XI creation (100-credit budget, role constraints, C/VC) and multi-team combination generator (1 to 20 teams with strategy presets).

---

## Core Non-Negotiable Requirements

### 1. Zero Fake Data & Verified Live Sources Only
- **STRICTLY DO NOT** invent, simulate, or hardcode fake "LIVE" matches, fake scores, fake commentary, or fake streaming links.
- If a real-time verified API/source has no live match for a sport or returns an error, show an honest **"No Live Matches Right Now"** / **"Scheduled"** state — **never fake a live match**.
- Only pull live fixtures/scores/broadcast details from **authorized governing bodies, official federation portals, and verified public/licensed APIs** (e.g., IOC, FIFA, UEFA, ICC, BCCI, FA, RFEF, FIBA, NBA, NFL, World Athletics, World Aquatics, FIG, IKF, ATP/WTA, FIA, FIH).
- Every match card, article, stat, image, and video must display **source credit and a working official external link**.

### 2. Official Live Match Broadcasting ("Where to Watch")
- Do **not** host pirated or fake video streams.
- Provide verified, region-wise **"Where to Watch Live"** broadcast modals for every match covering:
  - Sanctioning governing body (e.g., BCCI, ICC, UEFA, FA, RFEF, IKF, NBA, ATP)
  - Authorized TV channels (e.g., Star Sports, Sports18, Sony Sports, DD Sports, Sky Sports, TNT Sports, NBC/USA, Willow TV)
  - Official OTT apps & direct links (e.g., JioCinema, Disney+ Hotstar, Sony LIV, FanCode, Peacock, ESPN+, NBA League Pass, Tennis TV)
  - Match date, kick-off/toss time with timezone, venue, and commentary languages.

### 3. Complete Global & Domestic Coverage (All Authorized Associations)
- Cover **international, domestic, and franchise/league matches** across authorized associations and boards worldwide.
- Do not restrict the site to cricket only; treat Football, Cricket, Basketball, Tennis, Field Hockey, Volleyball, Table Tennis, Baseball, Rugby, F1, Athletics, Aquatics, Kabaddi, Gymnastics, Badminton, Combat Sports, Winter Olympics, and Esports as first-class citizens.
- Provide pagination / multi-page hubs so users can browse all active games even if it spans 10+ pages.

### 4. Ranked 1–100 Sports Directory (IOC Olympics + Global Sports)
- Include the complete **Olympics Sports List** (`https://www.olympics.com/en/sports/`) plus major non-Olympic/returning global sports (Cricket, Kabaddi, F1, Chess, Snooker, Padel, Pickleball, Kho-Kho, Mallakhamb, Olympic Esports, etc.).
- Rank sports from **#1 to #100 by global viewership/fanbase** (e.g., Football #1, Cricket #2, Basketball #3, Tennis #4, Field Hockey #5, ... through #100).
- Support filtering by **category** (Ball & Goal, Bat & Ball, Combat & Martial, Track & Field, Water & Aquatics, Racquet, Wheels & Motors, Gymnastic & Artistic, Precision, Traditional & Kabaddi), **Olympic status** (Summer, Winter, LA 2028 additions), and **keyword search**.
- Clicking any sport opens a rich detail modal with governing body, Olympic disciplines, reigning champions, legends, rules/evolution, official links, and highlights.

### 5. Offline Backup Database & Zero-Blank-Page Instant Search
- Maintain a pre-indexed in-app backup archive (`data/sportsBackupDatabase.js` + `data/allSportsDirectory.js` + `data/playersData.js` + `data/sportsData.js`) containing:
  - Summer Olympic editions (1896–2028) & all-time medal table
  - FIFA World Cup finals (1930–2022)
  - ICC ODI & T20 World Cup finals (1975–2024)
  - Pro Kabaddi League champions (Season 1–10+)
  - Multi-sport player legends & knowledge graph entries
- Universal top search must tokenize multi-word queries and immediately return categorized results across sports, players, broadcasts, historic matches, Olympic editions, and the knowledge graph — **never a dead/static page or empty result**.

### 6. UI/UX Architecture (SportsDunia + Broadcast Dark Mode)
- Dark broadcast palette (`#070a12` / `#070b14` background, `#121620` cards, crisp cyan/amber/red accents, readable high-contrast typography using `Inter`, `Chakra Petch`, and `JetBrains Mono`).
- **Header:** Brand logo, sport dropdown nav (`Football`, `Cricket`, `Kabaddi`, `NBA`, `Olympics`, `1-100 Sports`, `More`), universal instant search bar, profile/app icons.
- **Viewership Ranking Ticker:** Quick jump pills for top ranked sports (`#1 Football`, `#2 Cricket`, ...).
- **Hero Showcase Slider:** Featured major tours/tournaments with working action buttons.
- **Multi-Sport Match Center Strip:** Sport filter tabs + `Live Matches` vs `All Matches / Today` toggle + horizontally scrollable cards with `Where to Watch Live` button.
- **Latest News and Analysis:** Left column featured cards + right column compact 2-column ratings/streaming guide grid.
- **Explore By Categories:** 15+ sport category tiles linking to dedicated **Sport Hub Pages**.
- **Dedicated Sport Hub Pages:** Sub-navigation (`Home`, `News & Reports`, `Ratings`, `Players`, `Stadiums`, `Analysis`, `Transfers`, `Prediction`, `Leagues`, `Teams`).
- **Interactive Modules:** Every single button, card, dropdown, search result, modal close button, and external link must actually work (no static screenshot clones).

### 7. Additional Core Views
- **Olympics Hub:** LA 2028 new sports (Cricket T20, Flag Football, Squash, Baseball/Softball, Lacrosse), all-time medal table, 1896–2028 editions timeline.
- **Live Center / Scores & Boards:** Accurate sport-specific match logic (never mix up batting vs bowling teams, overs, or scorecards) with defensive error handling.
- **100-Year Historic Archive:** Filter by decade (1920s–2020s) and sport, with detailed match report modals.
- **Athletic Hall of Fame:** Multi-sport legends with side-by-side H2H comparison and Chart.js 6-axis radar chart.
- **Fantasy Studio:** Manual 11-player builder + 1/5/10/20 team combination generator with strategies (`Safe H2H`, `Grand League Risky`, `Bowler Heavy`, `Smart Mix`) and copy export.

### 8. Backend & Verification Requirements
- Provide a clean backend server (`server.js` using Node.js) exposing `/api/all-live-games` to aggregate authorized live feeds with CORS and graceful per-board error handling.
- Keep module initializations isolated inside `try/catch` blocks so one missing/failed module never breaks the entire UI.
- **Before declaring done:** Run syntax checks on all JS files, start the server, verify all routes/API endpoints, test search queries across multiple sports/players, verify all modals and links open properly, check for zero console errors, and clearly disclose any feed that requires API keys or paid licensing.
