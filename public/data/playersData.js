// World Sports - Universal Athletic Hall of Fame Database (local reference data)
window.PLAYERS_DATABASE = [
  // 1. RAHUL DRAVID (THE WALL)
  {
    id: "ply-rahul-dravid",
    name: "Rahul Dravid",
    sport: "cricket",
    country: "India",
    flagUrl: "https://flagcdn.com/w40/in.png",
    role: "Top-order Batsman / The Wall",
    era: "1996 - 2012",
    badge: "The Wall / Master of Technique",
    sourceCredit: "ESPNcricinfo Statsguru / ICC Hall of Fame",
    stats: {
      matches: "164 Tests (509 total matches)",
      runs: "13,288 Test runs (24,208 international runs)",
      average: "52.31 (Test) / 39.16 (ODI)",
      centuries: "36 Test hundreds (48 international hundreds)",
      ballsFaced: "31,258 balls in Tests (World Record #1)",
      minutesBatted: "44,152 minutes at the crease (World Record #1)",
      catches: "210 Test catches (World Record for non-wicketkeeper)",
      highestScore: "270 vs Pakistan (Rawalpindi 2004)"
    },
    bio: "Known globally as 'The Wall', Rahul Sharad Dravid possessed the most impenetrable defensive technique in modern cricket. He faced more deliveries (31,258) and spent more time at the crease (735+ hours) than any batsman in Test history. Played match-defining epics including 180 at Eden Gardens 2001 (partnership of 376 with VVS Laxman), 233 & 72* at Adelaide 2003, and 270 at Rawalpindi.",
    accolades: [
      "ICC Test Player of the Year & Player of the Year (2004 Inaugural)",
      "World Record: Most balls faced in Test history (31,258 balls)",
      "World Record: Most minutes batted in Test history (44,152 mins)",
      "World Record: Most catches in Test history as non-wicketkeeper (210 catches)",
      "Inducted into ICC Cricket Hall of Fame (2018)",
      "Head Coach of India's 2024 T20 World Cup winning team"
    ]
  },

  // 2. SIR GARFIELD SOBERS
  {
    id: "ply-garry-sobers",
    name: "Sir Garfield Sobers",
    sport: "cricket",
    country: "West Indies",
    flagUrl: "https://flagcdn.com/w40/bb.png",
    role: "Left-hand Batsman / Left-arm Fast-Medium & Spin",
    era: "1954 - 1974",
    badge: "The Greatest All-Rounder in History",
    sourceCredit: "Wisden / ESPNcricinfo Statsguru",
    stats: {
      matches: "93 Tests",
      runs: "8,032 runs",
      average: "57.78 (Batting avg)",
      centuries: "26 centuries (incl. world record 365*)",
      wickets: "235 Test wickets",
      bowlingAvg: "34.03 (Bowling avg)",
      bestBowling: "6/73",
      sixSixes: "First batsman to hit 6 sixes in an over (1968)"
    },
    bio: "Wisden Cricketer of the Century. Sir Garry Sobers is universally acknowledged as the most versatile genius in cricket history. He bowled three distinct styles (fast-medium seam, orthodox left-arm spin, and unorthodox chinaman) and held the world record highest Test score (365*) for 36 years.",
    accolades: [
      "Wisden Cricketer of the Century (Selected in top 5)",
      "World Record Test Score: 365* (1958) held for 36 years",
      "Knighted by Queen Elizabeth II in 1975",
      "First player to hit 6 sixes in one over in first-class cricket (1968)"
    ]
  },

  // 3. SACHIN TENDULKAR
  {
    id: "ply-sachin-tendulkar",
    name: "Sachin Tendulkar",
    sport: "cricket",
    country: "India",
    flagUrl: "https://flagcdn.com/w40/in.png",
    role: "Right-hand Batsman / Master Blaster",
    era: "1989 - 2013",
    badge: "The God of Cricket",
    sourceCredit: "ESPNcricinfo Statsguru",
    stats: {
      matches: "664 international matches",
      runs: "34,357 runs (All-Time Record)",
      average: "53.78 (Test) / 44.83 (ODI)",
      centuries: "100 centuries (51 Test, 49 ODI - World Record)",
      fifties: "164 fifties",
      wickets: "201 international wickets",
      highestScore: "248* vs Bangladesh / 200* vs South Africa"
    },
    bio: "Revered as the God of Cricket. Holds virtually every major batting milestone: most runs in Tests (15,921) and ODIs (18,426), and the unprecedented milestone of 100 international centuries.",
    accolades: [
      "World Record: 100 International Centuries",
      "World Record: 34,357 International Runs",
      "2011 ICC Cricket World Cup Champion",
      "Bharat Ratna (India's Highest Civilian Honor, 2014)"
    ]
  },

  // 4. VIRAT KOHLI
  {
    id: "ply-virat-kohli",
    name: "Virat Kohli",
    sport: "cricket",
    country: "India",
    flagUrl: "https://flagcdn.com/w40/in.png",
    role: "Top-order Batsman / King Kohli",
    era: "2008 - 2026",
    badge: "The Chase Master",
    sourceCredit: "ESPNcricinfo Statsguru",
    stats: {
      matches: "530+ matches",
      runs: "27,000+ international runs",
      average: "48.74 (Test) / 58.18 (ODI) / 48.69 (T20I)",
      centuries: "80 international centuries (50 ODI tons - World Record)",
      strikeRate: "93.54 (ODI) / 137.04 (T20I)",
      chasingAverage: "65.44 in successful ODI chases (All-Time #1)"
    },
    bio: "The greatest chasing batsman in white-ball cricket history. Broke Sachin Tendulkar's record by hitting his 50th ODI century at the 2023 World Cup semi-final.",
    accolades: [
      "ICC ODI Player of the Decade (2010s)",
      "World Record: 50 ODI Centuries",
      "2011 ODI World Cup Champion",
      "2024 T20 World Cup Champion & Player of the Final"
    ]
  },

  // 5. SIR DONALD BRADMAN
  {
    id: "ply-donald-bradman",
    name: "Sir Donald Bradman",
    sport: "cricket",
    country: "Australia",
    flagUrl: "https://flagcdn.com/w40/au.png",
    role: "Top-order Batsman",
    era: "1928 - 1948",
    badge: "Statistical Outlier in All Sports",
    sourceCredit: "Wisden / Cricket Australia",
    stats: {
      matches: "52 Tests (80 innings)",
      runs: "6,996 runs",
      average: "99.94 (Highest statistical outlier in all sports)",
      centuries: "29 centuries (12 double hundreds)",
      highestScore: "334 vs England at Headingley (309 in a single day)"
    },
    bio: "A statistical anomaly across all human athletics. Bradman's Test batting average of 99.94 is 4.4 standard deviations above the mean, higher than Jordan, Gretzky, or Pelé in their respective disciplines.",
    accolades: ["99.94 Career Test Average", "12 Double Centuries (Record)", "Knighted in 1949"]
  },

  // 6. BRIAN LARA
  {
    id: "ply-brian-lara",
    name: "Brian Lara",
    sport: "cricket",
    country: "West Indies",
    flagUrl: "https://flagcdn.com/w40/tt.png",
    role: "Left-hand Batsman / The Prince of Trinidad",
    era: "1990 - 2007",
    badge: "The Record-Breaking Prince",
    sourceCredit: "ESPNcricinfo Statsguru",
    stats: {
      matches: "131 Tests (430 matches total)",
      runs: "11,953 Test runs (22,358 total)",
      average: "52.88 (Test)",
      centuries: "34 Test centuries (9 double tons)",
      highestScore: "400* (Highest Test Score in History)",
      firstClassRecord: "501* for Warwickshire (Highest first-class score)"
    },
    bio: "The only batsman in history to reclaim the world record highest Test score twice (375 and 400*) and the only player to score 501* in first-class cricket.",
    accolades: ["400* vs England (Highest individual score in Test history)", "501* for Warwickshire", "ICC Hall of Fame inducted"]
  },

  // 7. LIONEL MESSI
  {
    id: "ply-lionel-messi",
    name: "Lionel Messi",
    sport: "football",
    country: "Argentina",
    flagUrl: "https://flagcdn.com/w40/ar.png",
    role: "Playmaker / Right Winger / False 9",
    era: "2004 - 2026",
    badge: "The Definitive Football GOAT",
    sourceCredit: "FIFA & IFFHS records",
    stats: {
      matches: "1,080+ matches",
      goals: "845+ official goals",
      assists: "380+ assists (All-Time Record)",
      ballonDor: "8 Ballon d'Or (All-Time Record)",
      goldenBoots: "6 European Golden Shoes",
      trophies: "46 trophies (Most decorated player in history)",
      worldCups: "1 (2022 World Champion & 2x Golden Ball)"
    },
    bio: "Widely acknowledged as the greatest football player in history. Scored 91 goals in a single calendar year (2012) and captained Argentina to the 2022 FIFA World Cup title in Qatar.",
    accolades: ["8 Ballon d'Or trophies", "4x UEFA Champions League", "1x FIFA World Cup (2022)", "2x Copa América Champion"]
  },

  // 8. CRISTIANO RONALDO
  {
    id: "ply-cristiano-ronaldo",
    name: "Cristiano Ronaldo",
    sport: "football",
    country: "Portugal",
    flagUrl: "https://flagcdn.com/w40/pt.png",
    role: "Left Winger / Striker / Goal Machine",
    era: "2002 - 2026",
    badge: "The Ultimate Goal Machine",
    sourceCredit: "UEFA & FIFA records",
    stats: {
      matches: "1,240+ matches",
      goals: "900+ (All-Time Official Goals Record)",
      assists: "250+ assists",
      ballonDor: "5 Ballon d'Or",
      goldenBoots: "4 Golden Boots",
      trophies: "35+ trophies",
      uclTitles: "5 (UCL All-Time Top Scorer 140 goals)"
    },
    bio: "The all-time official top goalscorer in football history with 900+ goals. Won 5 UEFA Champions League titles and Euro 2016 with Portugal.",
    accolades: ["900+ Official Career Goals", "5x UEFA Champions League winner", "UEFA Euro 2016 Champion", "All-time UCL top scorer"]
  },

  // 9. MICHAEL JORDAN
  {
    id: "ply-michael-jordan",
    name: "Michael Jordan",
    sport: "basketball",
    country: "USA",
    flagUrl: "https://flagcdn.com/w40/us.png",
    role: "Shooting Guard / #23",
    era: "1984 - 2003",
    badge: "His Airness / 6-0 Finals GOAT",
    sourceCredit: "NBA.com & Naismith Memorial Hall of Fame",
    stats: {
      matches: "1,072 NBA games",
      points: "32,292 points (30.12 PPG - All-Time #1)",
      championships: "6 NBA Championships (6-0 in Finals)",
      finalsMVP: "6 Finals MVPs (All-Time Record)",
      mvpAwards: "5 regular season MVPs",
      scoringTitles: "10x NBA Scoring Champion"
    },
    bio: "The standard for competitive perfection in basketball. Led the Chicago Bulls to two separate three-peats (1991-93, 1996-98) with an unblemished 6-0 NBA Finals record.",
    accolades: ["6x NBA Champion & 6x Finals MVP", "10x Scoring Champion", "Defensive Player of the Year (1988)"]
  },

  // 10. LEBRON JAMES
  {
    id: "ply-lebron-james",
    name: "LeBron James",
    sport: "basketball",
    country: "USA",
    flagUrl: "https://flagcdn.com/w40/us.png",
    role: "Small Forward / Point Forward",
    era: "2003 - 2026",
    badge: "The King / All-Time Scoring Leader",
    sourceCredit: "NBA.com Official Records",
    stats: {
      matches: "1,500+ NBA games",
      points: "40,000+ points (NBA All-Time Scoring Leader)",
      rebounds: "11,000+ rebounds",
      assists: "11,000+ assists (Only player in 40k/11k/11k club)",
      championships: "4 NBA Titles with 3 franchises",
      finalsMVP: "4 Finals MVPs"
    },
    bio: "Surpassed Kareem Abdul-Jabbar to become the all-time leading scorer in NBA history. Has maintained MVP-caliber dominance across 22 consecutive NBA seasons.",
    accolades: ["All-Time NBA Scoring Leader (40,000+ pts)", "4x NBA Champion & 4x Finals MVP", "4x Regular Season MVP"]
  },

  // 11. ROGER FEDERER
  {
    id: "ply-roger-federer",
    name: "Roger Federer",
    sport: "tennis",
    country: "Switzerland",
    flagUrl: "https://flagcdn.com/w40/ch.png",
    role: "Right-handed / One-handed Backhand",
    era: "1998 - 2022",
    badge: "Poetry in Motion / 8x Wimbledon King",
    sourceCredit: "ATP Tour Official Records",
    stats: {
      matches: "1,526 matches (1,251 wins)",
      grandSlams: "20 Grand Slams (8 Wimbledon titles)",
      weeksAtNo1: "310 weeks (237 consecutive - World Record)",
      atpTitles: "103 ATP singles titles",
      aces: "11,478 career aces"
    },
    bio: "Turned tennis into an art form with his fluid movement, effortless power, and sublime one-handed backhand. Won 5 consecutive US Opens and 5 consecutive Wimbledons.",
    accolades: ["20 Grand Slam singles titles", "8 Wimbledon Gentlemen's Titles", "237 consecutive weeks at World No. 1"]
  },

  // 12. NOVAK DJOKOVIC
  {
    id: "ply-novak-djokovic",
    name: "Novak Djokovic",
    sport: "tennis",
    country: "Serbia",
    flagUrl: "https://flagcdn.com/w40/rs.png",
    role: "Right-handed / Two-handed Backhand",
    era: "2003 - 2026",
    badge: "The Grand Slam Emperor",
    sourceCredit: "ATP Tour Official Records",
    stats: {
      matches: "1,300+ matches (1,100+ wins)",
      grandSlams: "24 Grand Slams (All-Time Men's Record)",
      weeksAtNo1: "428 weeks (All-Time Record)",
      atpMasters: "40 ATP Masters 1000 titles (Record)",
      olympicGold: "Paris 2024 Olympic Gold (Career Golden Slam)"
    },
    bio: "The most statistically dominant tennis champion in history. Holds the all-time men's record of 24 Grand Slam titles and 428 weeks at World No. 1.",
    accolades: ["24 Grand Slam Titles", "428 Weeks at World No. 1", "Career Golden Slam winner"]
  },

  // 13. RAFAEL NADAL
  {
    id: "ply-rafael-nadal",
    name: "Rafael Nadal",
    sport: "tennis",
    country: "Spain",
    flagUrl: "https://flagcdn.com/w40/es.png",
    role: "Left-handed / The King of Clay",
    era: "2001 - 2024",
    badge: "The King of Clay / 14x Roland Garros",
    sourceCredit: "ATP Tour Official Records",
    stats: {
      matches: "1,300+ matches (1,080 wins)",
      grandSlams: "22 Grand Slams (14 French Open crowns)",
      rolandGarrosWinRate: "112 wins, 4 losses (96.6% win rate at French Open)",
      atpTitles: "92 ATP singles titles",
      olympicGold: "2008 Beijing Singles Gold & 2016 Rio Doubles Gold"
    },
    bio: "The greatest clay-court player to ever touch a racquet. Won 14 Roland Garros titles, an untouchable record in any individual sport, with unmatched topspin and gladiatorial fighting spirit.",
    accolades: ["14 Roland Garros Titles (Unsurpassed Record)", "22 Grand Slam Singles Titles", "Career Golden Slam Winner"]
  },

  // 14. USAIN BOLT
  {
    id: "ply-usain-bolt",
    name: "Usain Bolt",
    sport: "olympics",
    country: "Jamaica",
    flagUrl: "https://flagcdn.com/w40/jm.png",
    role: "Sprinter / 100m & 200m",
    era: "2004 - 2017",
    badge: "The Fastest Human in History",
    sourceCredit: "World Athletics & International Olympic Committee",
    stats: {
      worldRecords: "100m: 9.58s | 200m: 19.19s",
      olympicGolds: "8 Olympic Gold Medals (Triple-Triple)",
      worldChampionshipGolds: "11 World Championship Titles",
      topSpeed: "44.72 km/h (27.78 mph)"
    },
    bio: "The undisputed fastest man in history. Set the unbreakable 9.58s 100m and 19.19s 200m world records at Berlin 2009, winning 8 Olympic gold medals across Beijing, London, and Rio.",
    accolades: ["100m World Record (9.58s)", "200m World Record (19.19s)", "8x Olympic Gold Medalist"]
  },

  // 15. MAJOR DHYAN CHAND
  {
    id: "ply-dhyan-chand",
    name: "Major Dhyan Chand",
    sport: "hockey",
    country: "India",
    flagUrl: "https://flagcdn.com/w40/in.png",
    role: "Center Forward / Stick Magician",
    era: "1926 - 1948",
    badge: "The Hockey Wizard",
    sourceCredit: "FIH & Indian Olympic Association",
    stats: {
      matches: "185 international matches",
      goals: "570+ international goals (over 1,000 career goals)",
      olympicGolds: "3 consecutive Olympic Golds (1928, 1932, 1936)",
      goalRatio: "3.1 goals per international game"
    },
    bio: "The greatest field hockey player of all time. Sir Donald Bradman famously remarked: 'He scores goals like runs in cricket.' India won 3 Olympic gold medals with Dhyan Chand scoring 33 goals in 12 Olympic games.",
    accolades: ["3x Olympic Gold Medalist", "1,000+ career goals", "National Sports Day of India honors his birthday"]
  },

  // 16. LEWIS HAMILTON
  {
    id: "ply-lewis-hamilton",
    name: "Sir Lewis Hamilton",
    sport: "f1",
    country: "United Kingdom",
    flagUrl: "https://flagcdn.com/w40/gb.png",
    role: "Formula 1 Racing Driver / Mercedes & Ferrari",
    era: "2007 - 2026",
    badge: "7x F1 World Champion & Record Pole Sitter",
    sourceCredit: "FIA & Formula 1 Official Records",
    stats: {
      raceStarts: "350+ Grand Prix starts",
      worldTitles: "7 World Championships (Tied All-Time Record)",
      raceWins: "105 Grand Prix Wins (All-Time Record #1)",
      polePositions: "104 Pole Positions (All-Time Record #1)",
      podiums: "201 Podiums (All-Time Record #1)"
    },
    bio: "The most successful Formula 1 driver in motorsport history. Holds all-time records for most Grand Prix wins (105), pole positions (104), and podium finishes (201).",
    accolades: ["7x FIA Formula One World Champion", "105 Formula 1 Grand Prix Victories", "Knighted in 2021"]
  },

  // 17. AYRTON SENNA
  {
    id: "ply-ayrton-senna",
    name: "Ayrton Senna",
    sport: "f1",
    country: "Brazil",
    flagUrl: "https://flagcdn.com/w40/br.png",
    role: "Formula 1 Racing Driver / McLaren Honda",
    era: "1984 - 1994",
    badge: "The Rain Master / Monaco Legend",
    sourceCredit: "FIA & Formula 1 Historical Archives",
    stats: {
      raceStarts: "161 Grand Prix starts",
      worldTitles: "3 World Championships (1988, 1990, 1991)",
      raceWins: "41 Grand Prix Wins",
      polePositions: "65 Pole Positions",
      monacoWins: "6 Monaco Grand Prix wins (Record #1)"
    },
    bio: "Regarded by fellow drivers as the purest, fastest raw talent in motorsport history. His wet-weather mastery, qualifying speed, and fierce duels with Alain Prost redefined racing.",
    accolades: ["3x FIA Formula One World Champion", "6x Monaco GP Winner", "Inducted into International Motorsports Hall of Fame"]
  },

  // 18. PELÉ
  {
    id: "ply-pele",
    name: "Pelé (Edson Arantes do Nascimento)",
    sport: "football",
    country: "Brazil",
    flagUrl: "https://flagcdn.com/w40/br.png",
    role: "Forward / The King of Football (O Rei)",
    era: "1956 - 1977",
    badge: "O Rei / 3x FIFA World Cup Winner",
    sourceCredit: "FIFA & Guinness World Records",
    stats: {
      matches: "1,363 matches (incl. friendlies)",
      careerGoals: "1,279 career goals (Guinness World Record)",
      worldCups: "3 FIFA World Cups (1958, 1962, 1970 - Only Player in History)",
      internationalGoals: "77 goals in 92 games for Brazil"
    },
    bio: "The King of Football. The only footballer in history to win three FIFA World Cups. Debuted as a 17-year-old prodigy in 1958, scoring a hat-trick in the semi-final and two goals in the final.",
    accolades: ["3x FIFA World Cup Champion (Only player ever)", "FIFA Player of the Century", "1,279 Career Goals"]
  },

  // 19. DIEGO MARADONA
  {
    id: "ply-diego-maradona",
    name: "Diego Maradona",
    sport: "football",
    country: "Argentina",
    flagUrl: "https://flagcdn.com/w40/ar.png",
    role: "Attacking Midfielder / #10",
    era: "1976 - 1997",
    badge: "El Pibe de Oro / Goal of the Century",
    sourceCredit: "FIFA Official Archives",
    stats: {
      matches: "680 matches",
      goals: "345 goals",
      worldCups: "1986 World Cup Champion (Golden Ball)",
      napoliTitles: "2 Serie A titles (1987, 1990) & UEFA Cup (1989)"
    },
    bio: "Carried Argentina to the 1986 World Cup title in Mexico with the single most dazzling individual tournament in history, including the famous 'Goal of the Century' dribble past 5 English players.",
    accolades: ["1986 FIFA World Cup Champion & Golden Ball", "FIFA Goal of the Century (1986 vs England)", "FIFA Joint Player of the Century"]
  },

  // 20. NEERAJ CHOPRA
  {
    id: "ply-neeraj-chopra",
    name: "Neeraj Chopra",
    sport: "olympics",
    country: "India",
    flagUrl: "https://flagcdn.com/w40/in.png",
    role: "Track & Field / Javelin Throw",
    era: "2016 - 2026",
    badge: "Golden Arm / Olympic & World Champion",
    sourceCredit: "World Athletics & International Olympic Committee",
    stats: {
      personalBest: "89.94 meters (Stockholm Diamond League)",
      olympicMedals: "Gold (Tokyo 2020: 87.58m) & Silver (Paris 2024: 89.45m)",
      worldChampionships: "Gold (Budapest 2023: 88.17m)",
      diamondLeague: "Diamond League Champion (2022)"
    },
    bio: "First Indian track and field athlete to win Olympic Gold (Tokyo 2020) and World Athletics Championship Gold (2023). Completed the historic quadruple of Olympic, World, Asian, and Commonwealth Games golds.",
    accolades: ["Olympic Gold Medalist (Tokyo 2020)", "World Athletics Champion (Budapest 2023)", "Olympic Silver Medalist (Paris 2024)", "Major Dhyan Chand Khel Ratna"]
  }
];
