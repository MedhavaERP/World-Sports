// World Sports - historic match archive (local reference data, with a source link per record)
window.HISTORIC_MATCHES = [
  // 1. OLYMPICS 1928 - MAJOR DHYAN CHAND
  {
    id: "hist-1928-hockey",
    wiki: "Field hockey at the 1928 Summer Olympics",
    sport: "olympics",
    year: 1928,
    decade: "1920s",
    date: "26 May 1928",
    event: "Amsterdam 1928 Olympic Games - Men's Hockey Final",
    venue: "Olympisch Stadion, Amsterdam, Netherlands",
    sourceName: "International Olympic Committee (Olympics.com)",
    sourceUrl: "https://olympics.com/en/olympic-games/amsterdam-1928",
    teams: {
      team1: { name: "India", score: "3", code: "IND", flag: "🇮🇳" },
      team2: { name: "Netherlands", score: "0", code: "NED", flag: "🇳🇱" }
    },
    winner: "India (3 - 0)",
    margin: "Won by 3 goals (Olympic Gold)",
    playerOfTheMatch: "Major Dhyan Chand (2 Goals in Final, 14 Tournament Goals)",
  },

  // 2. CRICKET 1930 - DONALD BRADMAN 334
  {
    id: "hist-1930-ashes",
    wiki: "Australian cricket team in England in 1930",
    sport: "cricket",
    year: 1930,
    decade: "1930s",
    date: "11-15 July 1930",
    event: "The Ashes - 3rd Test at Headingley",
    venue: "Headingley, Leeds, England",
    sourceName: "ESPNcricinfo Archives & Wisden Almanack",
    sourceUrl: "https://www.espncricinfo.com/series/australia-tour-of-england-1930-61803/england-vs-australia-3rd-test-62580/full-scorecard",
    teams: {
      team1: { name: "Australia", score: "566 & DNB", code: "AUS", flag: "🇦🇺" },
      team2: { name: "England", score: "391 & 95/3", code: "ENG", flag: "🏴󠁧󠁢󠁥󠁮󠁧󠁿" }
    },
    winner: "Match Drawn (Rain saved England)",
    margin: "Bradman historic 334",
    playerOfTheMatch: "Sir Donald Bradman (334 off 448 balls, 46 boundaries)",
  },

  // 3. OLYMPICS 1936 - JESSE OWENS
  {
    id: "hist-1936-jesse-owens",
    wiki: "Jesse Owens",
    sport: "olympics",
    year: 1936,
    decade: "1930s",
    date: "3-9 August 1936",
    event: "Berlin 1936 Olympic Games - Men's Track & Field",
    venue: "Olympiastadion, Berlin, Germany",
    sourceName: "International Olympic Committee (Olympics.com)",
    sourceUrl: "https://olympics.com/en/athletes/jesse-owens",
    teams: {
      team1: { name: "Jesse Owens (USA)", score: "4x Gold Medals", code: "USA", flag: "🇺🇸" },
      team2: { name: "Luz Long (GER)", score: "Silver / Fair Play Hero", code: "GER", flag: "🇩🇪" }
    },
    winner: "Jesse Owens (4 Olympic Gold Medals)",
    margin: "100m, 200m, Long Jump & 4x100m Relay Gold",
    playerOfTheMatch: "Jesse Owens (4 Olympic Golds, 2 World Records)",
  },

  // 4. FOOTBALL 1950 - MARACANAZO
  {
    id: "hist-1950-maracanazo",
    wiki: "Uruguay v Brazil (1950 FIFA World Cup)",
    sport: "football",
    year: 1950,
    decade: "1950s",
    date: "16 July 1950",
    event: "FIFA World Cup - Final Decider",
    venue: "Estádio do Maracanã, Rio de Janeiro, Brazil",
    sourceName: "FIFA.com World Cup Archive",
    sourceUrl: "https://www.fifa.com/en/tournaments/mens/worldcup/1950brazil",
    teams: {
      team1: { name: "Uruguay", score: "2", code: "URU", flag: "🇺🇾" },
      team2: { name: "Brazil", score: "1", code: "BRA", flag: "🇧🇷" }
    },
    winner: "Uruguay (2 - 1)",
    margin: "Won by 1 goal (World Champions)",
    playerOfTheMatch: "Alcides Ghiggia (1 Goal, 1 Assist, Game Winner 79')",
  },

  // 5. FOOTBALL 1958 - PELE ARRIVAL
  {
    id: "hist-1958-pele",
    wiki: "1958 FIFA World Cup final",
    sport: "football",
    year: 1958,
    decade: "1950s",
    date: "29 June 1958",
    event: "FIFA World Cup Final - Råsunda Stadium",
    venue: "Råsunda Stadium, Solna, Sweden",
    sourceName: "FIFA.com Historical Archive",
    sourceUrl: "https://www.fifa.com/en/tournaments/mens/worldcup/1958sweden",
    teams: {
      team1: { name: "Brazil", score: "5", code: "BRA", flag: "🇧🇷" },
      team2: { name: "Sweden", score: "2", code: "SWE", flag: "🇸🇪" }
    },
    winner: "Brazil (5 - 2)",
    margin: "Won by 3 goals",
    playerOfTheMatch: "Pelé (2 legendary goals, youngest ever World Cup winner)",
  },

  // 6. OLYMPICS 1968 - BOB BEAMON
  {
    id: "hist-1968-bob-beamon",
    wiki: "Bob Beamon",
    sport: "olympics",
    year: 1968,
    decade: "1970s",
    date: "18 October 1968",
    event: "Mexico City 1968 Olympic Games - Men's Long Jump",
    venue: "Estadio Olímpico Universitario, Mexico City, Mexico",
    sourceName: "International Olympic Committee (Olympics.com)",
    sourceUrl: "https://olympics.com/en/news/bob-beamon-leap-of-the-century-mexico-1968",
    teams: {
      team1: { name: "Bob Beamon (USA)", score: "8.90m (WR)", code: "USA", flag: "🇺🇸" },
      team2: { name: "Klaus Beer (GDR)", score: "8.19m (Silver)", code: "GDR", flag: "🇩🇪" }
    },
    winner: "Bob Beamon (Gold Medal, 8.90m)",
    margin: "Shattered World Record by 55 centimeters (21.6 in)",
    playerOfTheMatch: "Bob Beamon (The Leap of the 20th Century)",
  },

  // 7. CRICKET 1983 - KAPIL'S DEVILS
  {
    id: "hist-1983-cwc",
    wiki: "1983 Cricket World Cup final",
    sport: "cricket",
    year: 1983,
    decade: "1980s",
    date: "25 June 1983",
    event: "Prudential World Cup Final - Lord's",
    venue: "Lord's, London, England",
    sourceName: "International Cricket Council (ICC) & Wisden",
    sourceUrl: "https://www.icc-cricket.com/news/1983-world-cup-final-india-west-indies",
    teams: {
      team1: { name: "India", score: "183 all out (54.4 ov)", code: "IND", flag: "🇮🇳" },
      team2: { name: "West Indies", score: "140 all out (52 ov)", code: "WI", flag: "🌴" }
    },
    winner: "India",
    margin: "Won by 43 runs",
    playerOfTheMatch: "Mohinder Amarnath (26 runs, 3/12 in 7 overs)",
  },

  // 8. FOOTBALL 1986 - MARADONA HAND OF GOD & GOAL OF CENTURY
  {
    id: "hist-1986-maradona",
    wiki: "Argentina v England (1986 FIFA World Cup)",
    sport: "football",
    year: 1986,
    decade: "1980s",
    date: "22 June 1986",
    event: "FIFA World Cup Quarter-Final",
    venue: "Estadio Azteca, Mexico City, Mexico",
    sourceName: "FIFA.com & El Gráfico",
    sourceUrl: "https://www.fifa.com/en/tournaments/mens/worldcup/1986mexico",
    teams: {
      team1: { name: "Argentina", score: "2", code: "ARG", flag: "🇦🇷" },
      team2: { name: "England", score: "1", code: "ENG", flag: "🏴󠁧󠁢󠁥󠁮󠁧󠁿" }
    },
    winner: "Argentina (2 - 1)",
    margin: "Won by 1 goal",
    playerOfTheMatch: "Diego Armando Maradona (2 Iconic Goals: 51', 55')",
  },

  // 9. BASKETBALL 1998 - MICHAEL JORDAN THE LAST SHOT
  {
    id: "hist-1998-jordan",
    wiki: "1998 NBA Finals",
    sport: "basketball",
    year: 1998,
    decade: "1990s",
    date: "14 June 1998",
    event: "NBA Finals - Game 6",
    venue: "Delta Center, Salt Lake City, Utah, USA",
    sourceName: "NBA.com Historical Archive & Chicago Bulls",
    sourceUrl: "https://www.nba.com/news/history-finals-moments-michael-jordan-last-shot-1998",
    teams: {
      team1: { name: "Chicago Bulls", score: "87", code: "CHI", flag: "🐂" },
      team2: { name: "Utah Jazz", score: "86", code: "UTA", flag: "🎷" }
    },
    winner: "Chicago Bulls (Series 4-2)",
    margin: "Won by 1 point (NBA Champions)",
    playerOfTheMatch: "Michael Jordan (45 points, strip on Malone, game-winner 5.2s)",
  },

  // 10. OLYMPICS 2008 - USAIN BOLT 9.69s
  {
    id: "hist-2008-usain-bolt",
    wiki: "Usain Bolt",
    sport: "olympics",
    year: 2008,
    decade: "2000s",
    date: "16 August 2008",
    event: "Beijing 2008 Olympic Games - Men's 100m Final",
    venue: "Beijing National Stadium (Bird's Nest), Beijing, China",
    sourceName: "International Olympic Committee (Olympics.com) & World Athletics",
    sourceUrl: "https://olympics.com/en/athletes/usain-bolt",
    teams: {
      team1: { name: "Usain Bolt (JAM)", score: "9.69s (WR Gold)", code: "JAM", flag: "🇯🇲" },
      team2: { name: "Richard Thompson (TTO)", score: "9.89s (Silver)", code: "TTO", flag: "🇹🇹" }
    },
    winner: "Usain Bolt (Olympic Gold & World Record)",
    margin: "Won by 0.20 seconds with unlaced shoe and chest thump",
    playerOfTheMatch: "Usain Bolt (Fastest Human in History)",
  },

  // 11. CRICKET 2011 - DHONI 91* & WC FINAL
  {
    id: "hist-2011-cwc",
    wiki: "2011 Cricket World Cup final",
    sport: "cricket",
    year: 2011,
    decade: "2010s",
    date: "2 April 2011",
    event: "ICC Cricket World Cup Final",
    venue: "Wankhede Stadium, Mumbai, India",
    sourceName: "International Cricket Council (ICC) & ESPNcricinfo",
    sourceUrl: "https://www.espncricinfo.com/series/icc-cricket-world-cup-2010-11-381449/india-vs-sri-lanka-final-433606/full-scorecard",
    teams: {
      team1: { name: "India", score: "277/4 (48.2 ov)", code: "IND", flag: "🇮🇳" },
      team2: { name: "Sri Lanka", score: "274/6 (50 ov)", code: "SL", flag: "🇱🇰" }
    },
    winner: "India",
    margin: "Won by 6 wickets",
    playerOfTheMatch: "MS Dhoni (91* off 79 balls, 8x4, 2x6)",
  },

  // 12. OLYMPICS 2020/2021 - NEERAJ CHOPRA JAVELIN GOLD
  {
    id: "hist-2021-neeraj-chopra",
    wiki: "Neeraj Chopra",
    sport: "olympics",
    year: 2021,
    decade: "2020s",
    date: "7 August 2021",
    event: "Tokyo 2020 Olympic Games - Men's Javelin Throw Final",
    venue: "Japan National Stadium, Tokyo, Japan",
    sourceName: "International Olympic Committee (Olympics.com) & Athletics Federation of India",
    sourceUrl: "https://olympics.com/en/athletes/neeraj-chopra",
    teams: {
      team1: { name: "Neeraj Chopra (IND)", score: "87.58m (Gold)", code: "IND", flag: "🇮🇳" },
      team2: { name: "Jakub Vadlejch (CZE)", score: "86.67m (Silver)", code: "CZE", flag: "🇨🇿" }
    },
    winner: "Neeraj Chopra (Olympic Gold)",
    margin: "Won by 0.91m over Czech Republic",
    playerOfTheMatch: "Neeraj Chopra (India's First Track & Field Olympic Gold)",
  },

  // 13. FOOTBALL 2022 - MESSI WORLD CUP FINAL
  {
    id: "hist-2022-messi-wc",
    wiki: "2022 FIFA World Cup final",
    sport: "football",
    year: 2022,
    decade: "2020s",
    date: "18 December 2022",
    event: "FIFA World Cup Final - Lusail Iconic Stadium",
    venue: "Lusail Stadium, Lusail, Qatar",
    sourceName: "FIFA.com Official Match Center",
    sourceUrl: "https://www.fifa.com/en/tournaments/mens/worldcup/qatar2022/match-center/400128145",
    teams: {
      team1: { name: "Argentina", score: "3 (4)", code: "ARG", flag: "🇦🇷" },
      team2: { name: "France", score: "3 (2)", code: "FRA", flag: "🇫🇷" }
    },
    winner: "Argentina (4 - 2 on penalties)",
    margin: "3-3 AET, 4-2 Shootout",
    playerOfTheMatch: "Lionel Messi (2 Goals, Shootout Penalty, Golden Ball)",
  },

  // 14. CRICKET 2024 - INDIA T20 WORLD CUP CHAMPIONS
  {
    id: "hist-2024-t20-wc",
    wiki: "2024 Men's T20 World Cup final",
    sport: "cricket",
    year: 2024,
    decade: "2020s",
    date: "29 June 2024",
    event: "ICC Men's T20 World Cup Final",
    venue: "Kensington Oval, Bridgetown, Barbados",
    sourceName: "International Cricket Council (ICC) & ESPNcricinfo",
    sourceUrl: "https://www.espncricinfo.com/series/icc-men-s-t20-world-cup-2024-1411166/india-vs-south-africa-final-1415755/full-scorecard",
    teams: {
      team1: { name: "India", score: "176/7 (20 ov)", code: "IND", flag: "🇮🇳" },
      team2: { name: "South Africa", score: "169/8 (20 ov)", code: "SA", flag: "🇿🇦" }
    },
    winner: "India",
    margin: "Won by 7 runs",
    playerOfTheMatch: "Virat Kohli (76 off 59 balls, 6x4, 2x6)",
  }
];
