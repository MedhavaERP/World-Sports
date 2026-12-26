// World Sports - historic match archive (local reference data, with a source link per record)
window.HISTORIC_MATCHES = [
  // 1. OLYMPICS 1928 - MAJOR DHYAN CHAND
  {
    id: "hist-1928-hockey",
    sport: "olympics",
    year: 1928,
    decade: "1920s",
    date: "26 May 1928",
    event: "Amsterdam 1928 Olympic Games - Men's Hockey Final",
    headline: "The Wizard's Arrival: Major Dhyan Chand mesmerizes the globe with Olympic Gold",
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
    summary: "India made their Olympic hockey debut in spellbinding fashion. Captain Jaipal Singh and center-forward Dhyan Chand dismantled European opposition without conceding a single goal across the entire tournament (scoring 29, conceding 0).",
    turningPoint: "At the 15th minute, Dhyan Chand weaved through 4 Dutch defenders using impossible stick-work, prompting local officials to later check his stick for glue or magnets.",
    impactAnalysis: "Kickstarted India's untouchable streak of six consecutive Olympic gold medals (1928–1956), universally establishing Indian hockey as the pinnacle of sporting perfection in the 20th century.",
    vintageReport: "Amsterdam was stunned into silence and then explosive applause. The local Dutch press labeled Dhyan Chand 'the magician of hockey'. Playing with effortless agility on the pristine European turf, the Indian team demonstrated a short-passing, geometrical style never witnessed before in the West.",
    statsHighlights: [
      { label: "Goals Conceded in 1928", value: "0 (Clean Sheet Entire Games)" },
      { label: "Total Goals Scored", value: "29 Goals" },
      { label: "Dhyan Chand Goals", value: "14 in 5 matches" },
      { label: "Consecutive Golds Started", value: "6 Golds (1928-1956)" }
    ],
    topPerformers: [
      { name: "Major Dhyan Chand", role: "Center Forward", stat: "2 Goals in Final, 14 Total" },
      { name: "Richard Allen", role: "Goalkeeper", stat: "5 Clean Sheets, 0 Goals allowed" },
      { name: "Feroze Khan", role: "Inside Left", stat: "5 Tournament Goals" }
    ]
  },

  // 2. CRICKET 1930 - DONALD BRADMAN 334
  {
    id: "hist-1930-ashes",
    sport: "cricket",
    year: 1930,
    decade: "1930s",
    date: "11-15 July 1930",
    event: "The Ashes - 3rd Test at Headingley",
    headline: "The Don's Opus: Donald Bradman smashes 309 runs in a single day at Leeds",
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
    summary: "At only 21 years of age, Donald Bradman delivered the most punishing exhibition of batting dominance in cricket history, scoring a century before lunch, 219 by tea, and 309 before stumps on Day 1.",
    turningPoint: "Bradman reached his triple century in just 214 minutes of batting, decimating Harold Larwood and Maurice Tate so thoroughly that England later engineered the controversial Bodyline tactic.",
    impactAnalysis: "Cemented Bradman's supernatural status. The match redefined human batting consistency and directly forced English cricket to devise extreme bowling lines.",
    vintageReport: "From the first ball bowled by Maurice Tate, Bradman moved as though time moved slower for him than others. The English crowd rose repeatedly as records tumbled: fastest 100, fastest 200, and the only 300 scored in one single day of Test cricket.",
    statsHighlights: [
      { label: "Runs Scored on Day 1", value: "309 (All-Time Record)" },
      { label: "Final Score", value: "334 (448 balls, 46x4, 0x6)" },
      { label: "1930 Ashes Series Total", value: "974 runs @ 139.14" },
      { label: "Career Test Average", value: "99.94" }
    ],
    topPerformers: [
      { name: "Sir Donald Bradman", role: "Batsman", stat: "334 runs (448b, 46x4)" },
      { name: "Wally Hammond", role: "England All-Rounder", stat: "113 runs & 3 wickets" },
      { name: "Clarrie Grimmett", role: "Leg Spinner", stat: "5/135 in 1st innings" }
    ]
  },

  // 3. OLYMPICS 1936 - JESSE OWENS
  {
    id: "hist-1936-jesse-owens",
    sport: "olympics",
    year: 1936,
    decade: "1930s",
    date: "3-9 August 1936",
    event: "Berlin 1936 Olympic Games - Men's Track & Field",
    headline: "Defying Nazi Aryan Mythology: Jesse Owens sweeps 4 Olympic Gold Medals in Berlin",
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
    summary: "Under the direct gaze of Adolf Hitler, African-American sprinter Jesse Owens shattered Nazi racial supremacy propaganda by winning 4 gold medals. German long-jumper Luz Long advised Owens on his takeoff mark, embodying the pure Olympic spirit.",
    turningPoint: "In the long jump qualifying round after two fouls, German competitor Luz Long offered Owens technical advice to place a towel inches before the foul line. Owens qualified and leaped 8.06m to win gold.",
    impactAnalysis: "One of the most profound socio-political moments in sports history. Owens destroyed the Nazi myth of Aryan supremacy while cementing a lasting legacy of racial equality in athletics.",
    vintageReport: "Luz Long walked arm-in-arm with Owens across the Berlin infield before 100,000 spectators. Owens remarked: 'You can melt down all the medals and cups I have and they wouldn't be a plating on the 24-carat friendship I felt for Luz Long.'",
    statsHighlights: [
      { label: "Gold Medals Won", value: "4 (100m, 200m, Long Jump, 4x100)" },
      { label: "100m Final Time", value: "10.3s (World Record Equaled)" },
      { label: "200m Final Time", value: "20.7s (Olympic Record)" },
      { label: "Long Jump Gold Mark", value: "8.06 meters" }
    ],
    topPerformers: [
      { name: "Jesse Owens", role: "USA Sprinter & Jumper", stat: "4 Gold Medals (100m, 200m, LJ, 4x100m)" },
      { name: "Luz Long", role: "Germany Long Jumper", stat: "Silver Medal (Pierre de Coubertin Fair Play Medal)" },
      { name: "Mack Robinson", role: "USA Sprinter", stat: "Silver in 200m (21.1s)" }
    ]
  },

  // 4. FOOTBALL 1950 - MARACANAZO
  {
    id: "hist-1950-maracanazo",
    sport: "football",
    year: 1950,
    decade: "1950s",
    date: "16 July 1950",
    event: "FIFA World Cup - Final Decider",
    headline: "The Maracanazo: Uruguay shocks 200,000 Brazilians to snatch the Jules Rimet",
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
    summary: "Brazil only needed a draw to lift their first World Cup before 200,000 spectators. After Friaça put Brazil ahead, Uruguay's captain Obdulio Varela inspired a legendary counter-offensive, capped by Ghiggia's 79th-minute dagger.",
    turningPoint: "79th minute: Alcides Ghiggia faked a cross, saw keeper Barbosa cheat toward the center, and slid a low drive into the near post.",
    impactAnalysis: "One of the most consequential upsets ever. It drove Brazil to abandon their white kits forever in favor of the iconic yellow and blue 'Canarinho'.",
    vintageReport: "'Only three people have silenced the Maracanã: Frank Sinatra, Pope John Paul II, and me,' Ghiggia famously reflected. The final whistle brought a traumatic quietness over Rio de Janeiro.",
    statsHighlights: [
      { label: "Official Attendance", value: "199,854 (All-Time Record)" },
      { label: "Brazilian Goal", value: "Friaça 47'" },
      { label: "Uruguay Goals", value: "Schiaffino 66', Ghiggia 79'" },
      { label: "Uruguay World Cups", value: "2 (1930, 1950)" }
    ],
    topPerformers: [
      { name: "Alcides Ghiggia", role: "Right Winger", stat: "Winning goal + assist" },
      { name: "Obdulio Varela", role: "Captain / Midfielder", stat: "10 tackles, master leadership" },
      { name: "Juan Alberto Schiaffino", role: "Forward", stat: "Equalizer goal 66'" }
    ]
  },

  // 5. FOOTBALL 1958 - PELE ARRIVAL
  {
    id: "hist-1958-pele",
    sport: "football",
    year: 1958,
    decade: "1950s",
    date: "29 June 1958",
    event: "FIFA World Cup Final - Råsunda Stadium",
    headline: "The King is Crowned: 17-Year Old Pelé's brace leads Brazil to inaugural glory",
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
    summary: "A teenage Pelé electrified the world. His somersault header and his world-famous sombrero flick over Sigge Parling before volleying into the corner cemented the birth of the Joga Bonito era.",
    turningPoint: "55th minute: Pelé controlled a high ball on his chest, lobbed it cleanly over a rushing Swedish defender, and volleyed home without letting it touch the ground.",
    impactAnalysis: "Brazil became the first non-European team to win the World Cup on European soil. Pelé became the global standard against whom every football genius would be measured.",
    vintageReport: "Swedish defender Sigge Parling remarked after the match: 'When Pelé scored the fifth goal, I felt like applauding.' Tears rolled down the face of the 17-year-old boy from Santos as his teammates hoisted him on their shoulders.",
    statsHighlights: [
      { label: "Pelé's Age in Final", value: "17 years, 249 days (Record)" },
      { label: "Pelé Goals in Knockouts", value: "6 goals in 3 games" },
      { label: "Total Match Goals", value: "7 (Highest scoring Final)" },
      { label: "Vavá Goals", value: "2 goals (9', 32')" }
    ],
    topPerformers: [
      { name: "Pelé", role: "Forward", stat: "2 Goals (55', 90'), Masterclass" },
      { name: "Garrincha", role: "Right Winger", stat: "2 Pinpoint Assists" },
      { name: "Vavá", role: "Striker", stat: "2 Goals (9', 32')" }
    ]
  },

  // 6. OLYMPICS 1968 - BOB BEAMON
  {
    id: "hist-1968-bob-beamon",
    sport: "olympics",
    year: 1968,
    decade: "1970s",
    date: "18 October 1968",
    event: "Mexico City 1968 Olympic Games - Men's Long Jump",
    headline: "The Leap of the Century: Bob Beamon shatters world record by 55cm to invent 'Beamonesque'",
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
    summary: "On his very first attempt, 22-year-old Bob Beamon hit the takeoff board with maximum velocity and soared 8.90 metres. The optical measuring device could not reach the landing mark, requiring officials to use a manual measuring tape.",
    turningPoint: "Defending champion Lynn Davies turned to Beamon after the 8.90m jump and uttered the famous words: 'You have destroyed this event.'",
    impactAnalysis: "Broke the world record by an unthinkable 55 cm, a margin larger than the previous 40 years of progress combined. Coined the English adjective 'Beamonesque' for any superhuman feat.",
    vintageReport: "When teammate Ralph Boston explained to Beamon that 8.90m equaled 29 feet and 2.5 inches, Beamon suffered a cataplectic seizure from sheer shock and collapsed to his knees, weeping on the track.",
    statsHighlights: [
      { label: "Winning Jump Mark", value: "8.90 meters (29 ft 2.5 in)" },
      { label: "World Record Improvement", value: "+55 cm (Record Progression)" },
      { label: "Olympic Record Status", value: "Still Standing After 58 Years" },
      { label: "Wind Assistance", value: "+2.0 m/s (Legal limit)" }
    ],
    topPerformers: [
      { name: "Bob Beamon", role: "USA Long Jumper", stat: "8.90m World Record on Jump 1" },
      { name: "Klaus Beer", role: "East Germany", stat: "8.19m (Silver Medal)" },
      { name: "Ralph Boston", role: "USA Legend", stat: "8.16m (Bronze Medal)" }
    ]
  },

  // 7. CRICKET 1983 - KAPIL'S DEVILS
  {
    id: "hist-1983-cwc",
    sport: "cricket",
    year: 1983,
    decade: "1980s",
    date: "25 June 1983",
    event: "Prudential World Cup Final - Lord's",
    headline: "Kapil's Devils: 66-1 Underdog India stuns the mighty West Indies at Lord's",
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
    summary: "Defending a paltry total of 183 against the two-time reigning World Champions, Kapil Dev's disciplined medium-pacers and unforgettable running catch of Viv Richards turned Indian cricket into a global religion.",
    turningPoint: "Kapil Dev's 30-yard backward running catch to dismiss Viv Richards off Madan Lal when Richards was blazing at 33 off 28 balls.",
    impactAnalysis: "Completely shifted the geopolitical and financial epicenter of world cricket to the sub-continent and inspired young boys like Sachin Tendulkar to pick up a bat.",
    vintageReport: "Wisden called it the most improbable result in sporting history. India's seam bowlers bowled with pinpoint seam and swing, suffocating Greenidge, Haynes, and Richards in overcast London conditions.",
    statsHighlights: [
      { label: "India Target Defended", value: "183 runs" },
      { label: "Mohinder Amarnath Figures", value: "3/12 in 7 overs (ER: 1.71)" },
      { label: "Kapil Dev's Iconic Catch", value: "Dismissed Viv Richards" },
      { label: "India Pre-tournament Odds", value: "66 to 1" }
    ],
    topPerformers: [
      { name: "Mohinder Amarnath", role: "All-Rounder", stat: "26 runs & 3/12" },
      { name: "Kapil Dev", role: "Captain", stat: "15 runs, 1/21, Iconic Richards catch" },
      { name: "Madan Lal", role: "Pacer", stat: "3/31 (Greenidge, Richards, Haynes)" }
    ]
  },

  // 8. FOOTBALL 1986 - MARADONA HAND OF GOD & GOAL OF CENTURY
  {
    id: "hist-1986-maradona",
    sport: "football",
    year: 1986,
    decade: "1980s",
    date: "22 June 1986",
    event: "FIFA World Cup Quarter-Final",
    headline: "Hand of God & Goal of the Century: Diego Maradona's four-minute divine spectacle",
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
    summary: "In a clash following the Falklands War, Diego Maradona authored two goals that will echo forever: the infamous 'Hand of God' punch, followed 240 seconds later by dribbling past five English players over 60 meters.",
    turningPoint: "55th minute: Receiving the ball in his own half, Maradona executed a turn on Reid, danced past Beardsley, Butcher, Fenwick, and slid past Peter Shilton.",
    impactAnalysis: "Considered the greatest individual single-match performance in football history. Propelled Argentina to their 2nd World Cup crown.",
    vintageReport: "Victor Hugo Morales' commentary immortalized the goal: 'Barrilete cósmico, ¿de qué planeta viniste?' (Cosmic kite, from what planet did you come?). It was sheer unadulterated street genius.",
    statsHighlights: [
      { label: "Dribble Distance for 2nd Goal", value: "60 meters in 10 seconds" },
      { label: "Opponents Beaten in 2nd Goal", value: "5 players + Goalkeeper" },
      { label: "Fouls Drawn by Maradona", value: "11 fouls in the match" },
      { label: "Maradona Tournament Stats", value: "5 goals, 5 assists (Champion)" }
    ],
    topPerformers: [
      { name: "Diego Maradona", role: "Attacking Midfielder", stat: "2 Goals (51', 55'), 7 key passes" },
      { name: "Gary Lineker", role: "England Striker", stat: "1 Goal (81', Golden Boot winner)" },
      { name: "Jorge Burruchaga", role: "Midfielder", stat: "Continuous creative linkup" }
    ]
  },

  // 9. BASKETBALL 1998 - MICHAEL JORDAN THE LAST SHOT
  {
    id: "hist-1998-jordan",
    sport: "basketball",
    year: 1998,
    decade: "1990s",
    date: "14 June 1998",
    event: "NBA Finals - Game 6",
    headline: "The Last Shot: Michael Jordan's farewell masterpiece seals Bulls' 2nd Three-Peat",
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
    summary: "With Scottie Pippen hobbled by back spasms, Jordan took entire charge. Trailing by 3 with 41 seconds left, Jordan scored a layup, stole the ball from Karl Malone, and sank a 20-foot jumper over Bryon Russell.",
    turningPoint: "With 9.8 seconds left, Jordan drove right, crossed back over Byron Russell, rose at the top of the key, and froze in follow-through as the ball ripped through the net.",
    impactAnalysis: "Jordan's sixth championship ring and sixth Finals MVP, closing the greatest dynasty in basketball history with the most cinematic game-winner ever.",
    vintageReport: "Bob Costas on the broadcast: 'Jordan with 45 points... Chicago with the lead! If that's the last image of Michael Jordan, how magnificent is it?' Jordan scored over half of Chicago's total points.",
    statsHighlights: [
      { label: "Jordan Points Scored", value: "45 of Chicago's 87 points" },
      { label: "Final 41 Seconds Swing", value: "Layup + Malone Strip + Game Winner" },
      { label: "Finals MVP Awards", value: "6 (All-Time Record)" },
      { label: "Bulls Championships", value: "6 in 8 years (2 Three-Peats)" }
    ],
    topPerformers: [
      { name: "Michael Jordan", role: "Shooting Guard", stat: "45 PTS, 4 STL, 15/35 FG, 12/15 FT" },
      { name: "Karl Malone", role: "Utah Power Forward", stat: "31 PTS, 11 REB, 7 AST" },
      { name: "Toni Kukoč", role: "Bulls Forward", stat: "15 PTS, 3 REB, 4 AST" }
    ]
  },

  // 10. OLYMPICS 2008 - USAIN BOLT 9.69s
  {
    id: "hist-2008-usain-bolt",
    sport: "olympics",
    year: 2008,
    decade: "2000s",
    date: "16 August 2008",
    event: "Beijing 2008 Olympic Games - Men's 100m Final",
    headline: "Lightning in the Bird's Nest: Usain Bolt clocks 9.69s while celebrating with arms outstretched",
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
    summary: "Usain Bolt unleashed the single most electrifying sprint in history. By 60 meters, he had pulverized the field; by 80 meters, he opened his arms, slapped his chest, and coasted across the finish line in a world record 9.69 seconds.",
    turningPoint: "At 70 meters, Bolt looked to his left, saw nobody within two strides, and began his legendary victory celebration 20 meters before the finish line.",
    impactAnalysis: "Kicked off Bolt's immortal 'Triple-Triple' dominance (100m, 200m, 4x100m across Beijing, London, and Rio). Scientific studies estimated he would have clocked 9.55s had he sprinted all the way through.",
    vintageReport: "The Bird's Nest stadium gasped in collective disbelief. Jamaican flags soared as Bolt danced barefoot with golden spikes, striking his signature 'To Di World' lightning bolt pose for global photographers.",
    statsHighlights: [
      { label: "100m Final Time", value: "9.69 seconds (World Record)" },
      { label: "Top Speed Recorded", value: "43.9 km/h (27.3 mph)" },
      { label: "Stride Count", value: "41 strides (avg 2.44m per stride)" },
      { label: "Victory Margin", value: "0.20s (Largest in modern Olympic 100m)" }
    ],
    topPerformers: [
      { name: "Usain Bolt", role: "Jamaica Sprinter", stat: "9.69s World Record Gold" },
      { name: "Richard Thompson", role: "Trinidad & Tobago", stat: "9.89s Silver Medal" },
      { name: "Walter Dix", role: "USA Sprinter", stat: "9.91s Bronze Medal" }
    ]
  },

  // 11. CRICKET 2011 - DHONI 91* & WC FINAL
  {
    id: "hist-2011-cwc",
    sport: "cricket",
    year: 2011,
    decade: "2010s",
    date: "2 April 2011",
    event: "ICC Cricket World Cup Final",
    headline: "Dhoni Finishes Off in Style: India claims World Cup crown after 28 long years",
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
    summary: "Chasing 275 after Mahela Jayawardene's exquisite 103*, India lost Sehwag and Tendulkar early. Gautam Gambhir's gritty 97 stabilized the chase before captain MS Dhoni promoted himself above Yuvraj Singh, ending the 28-year wait with a towering six over long-on.",
    turningPoint: "Dhoni promoting himself ahead of in-form Yuvraj Singh to tackle Sri Lankan off-spinners Muralitharan and Randiv, followed by the Gambhir-Dhoni 109-run alliance.",
    impactAnalysis: "India became the first host nation to win the Cricket World Cup. A fitting farewell gift to Sachin Tendulkar in his 6th and final World Cup tournament.",
    vintageReport: "Ravi Shastri's words roared across billions of televisions: 'Dhoni finishes off in style. A magnificent strike into the crowd! India lift the World Cup after 28 years!' Virat Kohli carried Sachin: 'Sachin Tendulkar has carried the burden of the nation for 21 years; it was time we carried him.'",
    statsHighlights: [
      { label: "MS Dhoni innings", value: "91* (79 balls, 8x4, 2x6)" },
      { label: "Gautam Gambhir innings", value: "97 (122 balls, 9x4)" },
      { label: "Mahela Jayawardene innings", value: "103* (88 balls, 13x4)" },
      { label: "Player of the Tournament", value: "Yuvraj Singh (362 runs, 15 wickets)" }
    ],
    topPerformers: [
      { name: "MS Dhoni", role: "Captain / Wicketkeeper", stat: "91* (79 balls)" },
      { name: "Gautam Gambhir", role: "Opener", stat: "97 (122 balls)" },
      { name: "Zaheer Khan", role: "Pace Bowler", stat: "2/60 (Initial spell 3 maidens)" }
    ]
  },

  // 12. OLYMPICS 2020/2021 - NEERAJ CHOPRA JAVELIN GOLD
  {
    id: "hist-2021-neeraj-chopra",
    sport: "olympics",
    year: 2021,
    decade: "2020s",
    date: "7 August 2021",
    event: "Tokyo 2020 Olympic Games - Men's Javelin Throw Final",
    headline: "The Golden Arm: Neeraj Chopra makes history as India's first Olympic Athletics Champion",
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
    summary: "With his second throw measuring 87.58 metres, 23-year-old Subedar Neeraj Chopra turned around and raised both arms in celebration before the javelin even landed. He secured India's first Olympic gold medal in track and field in over 120 years.",
    turningPoint: "On throw 2, Chopra unleashed an 87.58m monster throw with perfect shoulder whip and aerodynamic angle, putting insurmountable psychological pressure on world champion Johannes Vetter.",
    impactAnalysis: "Ended a 121-year drought since Norman Pritchard in 1900. Transformed Indian Olympic athletics overnight and inspired a generational explosion of field event medals.",
    vintageReport: "Sunil Gavaskar and millions across India sang the national anthem as the Tricolour ascended the podium in Tokyo. Chopra dedicated the medal to sprint legend Milkha Singh, who had missed an Olympic medal by 0.1s in 1960.",
    statsHighlights: [
      { label: "Gold Winning Mark", value: "87.58 meters (Throw 2)" },
      { label: "India Athletics Gold Wait", value: "121 Years Ended" },
      { label: "Individual Olympic Golds for India", value: "2nd in History (after Bindra 2008)" },
      { label: "Silver Medalist Distance", value: "Jakub Vadlejch 86.67m" }
    ],
    topPerformers: [
      { name: "Neeraj Chopra", role: "India Javelin Thrower", stat: "87.58m Olympic Gold Medal" },
      { name: "Jakub Vadlejch", role: "Czech Republic", stat: "86.67m Silver Medal" },
      { name: "Vítězslav Veselý", role: "Czech Republic", stat: "85.44m Bronze Medal" }
    ]
  },

  // 13. FOOTBALL 2022 - MESSI WORLD CUP FINAL
  {
    id: "hist-2022-messi-wc",
    sport: "football",
    year: 2022,
    decade: "2020s",
    date: "18 December 2022",
    event: "FIFA World Cup Final - Lusail Iconic Stadium",
    headline: "The Greatest Final Ever: Lionel Messi completes football with Argentina in 3-3 penalty classic",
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
    summary: "Argentina led 2-0 through Messi and Di Maria before Kylian Mbappé scored twice in 97 seconds. In extra time, Messi scored again (108'), Mbappé answered with a hat-trick penalty (118'). Emi Martinez made a 123rd-minute miracle save on Kolo Muani before Argentina swept the shootout.",
    turningPoint: "123rd minute: Emi Martinez's outstretched left boot denying Randal Kolo Muani in a 1-on-1, followed by saving Kingsley Coman's penalty in the shootout.",
    impactAnalysis: "Cemented Lionel Messi as the consensus greatest football player in history (GOAT), bringing the World Cup back to Argentina for the first time since Maradona in 1986.",
    vintageReport: "Peter Drury: 'Lionel Messi has conquered his final peak. Lionel Messi has shaken hands with paradise. The little boy from Rosario Santa Fe has just pitched up in heaven.' Mbappé's hat-trick was the first in a final since 1966.",
    statsHighlights: [
      { label: "Lionel Messi Final", value: "2 Goals (23' pen, 108'), Shootout Goal" },
      { label: "Kylian Mbappé Final", value: "Hat-trick (80' pen, 81' volley, 118' pen)" },
      { label: "Penalty Shootout", value: "Argentina 4 - 2 France" },
      { label: "Emi Martinez Crucial Save", value: "Minute 122:43 vs Kolo Muani" }
    ],
    topPerformers: [
      { name: "Lionel Messi", role: "Playmaker / Captain", stat: "2 Goals, 1 Shootout pen, Golden Ball" },
      { name: "Kylian Mbappé", role: "Forward", stat: "Hat-trick (3 Goals) + Shootout pen" },
      { name: "Emiliano Martínez", role: "Goalkeeper", stat: "Match-saving stop 123', 1 penalty save" }
    ]
  },

  // 14. CRICKET 2024 - INDIA T20 WORLD CUP CHAMPIONS
  {
    id: "hist-2024-t20-wc",
    sport: "cricket",
    year: 2024,
    decade: "2020s",
    date: "29 June 2024",
    event: "ICC Men's T20 World Cup Final",
    headline: "Unbreakable: India ends 11-year ICC drought as Bumrah & Suryakumar pull off miraculous defense",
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
    summary: "Kohli anchored India from 34/3 to 176. South Africa cruised to 151/4, needing just 30 runs off 30 balls with Heinrich Klaasen on fire. Jasprit Bumrah (2/18), Hardik Pandya (3/20), and Suryakumar Yadav's impossible boundary-rope catch on David Miller sealed an undefeated championship.",
    turningPoint: "Last over, 16 needed: Suryakumar Yadav ran, leapt, caught David Miller's straight loft at wide long-off, juggled the ball over the rope while airborne, and stepped back in to complete the catch of the century.",
    impactAnalysis: "India became the first team to win a men's T20 World Cup without losing a single match (8-0). Rohit Sharma and Virat Kohli retired from T20Is on top of the world.",
    vintageReport: "Tears of relief streamed down Rohit Sharma's face as he planted the Indian flag in the Barbados pitch. Jasprit Bumrah's 16th and 18th overs (conceding just 6 runs) broke South Africa's spirit before Suryakumar's acrobatics.",
    statsHighlights: [
      { label: "Equation at 15 overs", value: "SA needed 30 runs from 30 balls (97% win prob)" },
      { label: "Bumrah Spell", value: "4-0-18-2 (Economy: 4.50)" },
      { label: "Hardik Pandya Final Defense", value: "3/20 (including Klaasen and Miller)" },
      { label: "Virat Kohli Final Score", value: "76 (59 balls) in final T20I innings" }
    ],
    topPerformers: [
      { name: "Virat Kohli", role: "Opener", stat: "76 (59) & POTM" },
      { name: "Jasprit Bumrah", role: "Pacer", stat: "2/18 in 4 overs (Player of Tournament)" },
      { name: "Hardik Pandya", role: "All-Rounder", stat: "3/20 & Defended 16 in final over" }
    ]
  }
];
