// World Sports - where each sport's reference information is read from (live, on Wikipedia).
// sport id | main article | world rankings | champions and records
window.SPORT_SOURCES = `
sport-football|Association football|FIFA Men's World Ranking;FIFA Women's World Ranking;UEFA coefficient|List of FIFA World Cup finals;List of men's footballers with 50 or more international goals;List of European Cup and UEFA Champions League finals
sport-cricket|Cricket|ICC Men's Test Team Rankings;ICC Men's ODI Team Rankings;ICC Men's T20I Team Rankings;ICC Women's ODI and T20I rankings|Cricket World Cup;ICC Men's T20 World Cup;List of Indian Premier League seasons and results
sport-basketball|Basketball|FIBA Men's World Ranking;FIBA Women's World Ranking|List of NBA champions;FIBA Basketball World Cup;List of NBA career scoring leaders
sport-hockey|Field hockey|FIH World Rankings|Men's FIH Hockey World Cup;Women's FIH Hockey World Cup;Field hockey at the Summer Olympics
sport-tennis|Tennis|ATP rankings;WTA rankings|List of Grand Slam men's singles champions;List of Grand Slam women's singles champions
sport-volleyball|Volleyball|FIVB Senior World Rankings|FIVB Men's Volleyball World Championship;FIVB Women's Volleyball World Championship
sport-table-tennis|Table tennis|ITTF World Ranking|World Table Tennis Championships;Table tennis at the Summer Olympics
sport-baseball|Baseball|WBSC World Rankings|List of World Series champions;World Baseball Classic
sport-golf|Golf|Official World Golf Ranking;Women's World Golf Rankings|List of men's major championships winning golfers;Ryder Cup
sport-rugby|Rugby union|World Rugby Rankings|Rugby World Cup;Women's Rugby World Cup;Six Nations Championship
sport-nfl|American football||List of Super Bowl champions;IFAF World Championship
sport-f1|Formula One||List of Formula One World Drivers' Champions;List of Formula One World Constructors' Champions;List of Formula One Grand Prix winners
sport-athletics|Sport of athletics|World Athletics Rankings|List of world records in athletics;World Athletics Championships
sport-boxing|Boxing|List of current world boxing champions|List of undisputed boxing champions;Boxing at the Summer Olympics
sport-badminton|Badminton|BWF World Ranking|BWF World Championships;Thomas Cup;Uber Cup
sport-ice-hockey|Ice hockey|IIHF World Ranking|List of Stanley Cup champions;Ice Hockey World Championships
sport-mma|Mixed martial arts|List of current mixed martial arts champions|List of UFC champions
sport-swimming|Swimming (sport)||List of world records in swimming;World Aquatics Championships
sport-gymnastics|Gymnastics||World Artistic Gymnastics Championships;Gymnastics at the Summer Olympics
sport-cycling|Cycle sport|UCI Road World Rankings|List of Tour de France general classification winners;UCI Road World Championships
sport-kabaddi|Kabaddi||Pro Kabaddi League;Kabaddi at the Asian Games
sport-wrestling|Wrestling||World Wrestling Championships;Wrestling at the Summer Olympics
sport-weightlifting|Olympic weightlifting||List of world records in Olympic weightlifting;World Weightlifting Championships
sport-archery|Archery||World Archery Championships;List of world records in archery
sport-shooting|Shooting sports||ISSF World Shooting Championships;Shooting at the Summer Olympics
sport-judo|Judo||World Judo Championships;Judo at the Summer Olympics
sport-taekwondo|Taekwondo||World Taekwondo Championships;Taekwondo at the Summer Olympics
sport-rowing|Rowing (sport)||World Rowing Championships;List of world best times in rowing
sport-canoe|Canoe sprint||ICF Canoe Sprint World Championships;Canoeing at the Summer Olympics
sport-fencing|Fencing||World Fencing Championships;Fencing at the Summer Olympics
sport-equestrian|Equestrianism||FEI World Equestrian Games;Equestrian events at the Summer Olympics
sport-sailing-surfing|Sailing (sport)||America's Cup;Sailing at the Summer Olympics;World Surf League
sport-urban-olympic|Skateboarding||Skateboarding at the Summer Olympics;Sport climbing at the Summer Olympics
sport-handball|Handball||IHF World Men's Handball Championship;IHF World Women's Handball Championship
sport-squash|Squash (sport)|PSA World Rankings|World Squash Championships;List of PSA men's number 1 ranked players
sport-ice-skating|Ice skating||World Figure Skating Championships;List of world records in speed skating
sport-skiing|Skiing||FIS Alpine Ski World Cup;FIS Nordic World Ski Championships
sport-winter-sliding|Winter sports||Winter Olympic Games;Biathlon World Championships
sport-triathlon|Triathlon||World Triathlon Championship Series;Triathlon at the Summer Olympics
sport-chess|Chess|FIDE rankings;Comparison of top chess players throughout history|World Chess Championship;Chess Olympiad
sport-afl|Australian rules football||List of VFL/AFL premiers;AFL Women's
sport-snooker|Snooker|Snooker world rankings|World Snooker Championship;List of snooker players by number of ranking titles
sport-karate|Karate||World Karate Championships;Karate at the Summer Olympics
sport-padel|Padel (sport)|Premier Padel|
sport-pickleball|Pickleball||Major League Pickleball
sport-sepak-takraw|Sepak takraw||ISTAF World Cup;Sepak takraw at the Asian Games
sport-netball|Netball|World Netball Rankings|Netball World Cup
sport-polo|Polo||World Polo Championship
sport-alpine-skiing|Alpine skiing||FIS Alpine World Ski Championships;List of FIS Alpine Ski World Cup men's champions
sport-figure-skating|Figure skating|ISU World Standings and Season's World Ranking|World Figure Skating Championships;Figure skating at the Winter Olympics
sport-snowboarding|Snowboarding||FIS Snowboarding World Championships;Snowboarding at the Winter Olympics
sport-biathlon|Biathlon||Biathlon World Cup;Biathlon World Championships
sport-bobsleigh|Bobsleigh||Bobsleigh World Championships;Bobsleigh at the Winter Olympics
sport-luge|Luge||FIL World Luge Championships;Luge at the Winter Olympics
sport-speed-skating|Speed skating||List of world records in speed skating;Speed skating at the Winter Olympics
sport-curling|Curling|World Curling Federation|World Curling Championships;Curling at the Winter Olympics
sport-beach-volleyball|Beach volleyball||Beach Volleyball World Championships;Beach volleyball at the Summer Olympics
sport-3x3-basketball|3x3 basketball||FIBA 3x3 World Cup;3x3 basketball at the Summer Olympics
sport-lacrosse|Lacrosse|World Lacrosse|World Lacrosse Championship;National Lacrosse League
sport-water-polo|Water polo|FINA Water Polo World Rankings|Water polo at the World Aquatics Championships;Water polo at the Summer Olympics
sport-artistic-swimming|Artistic swimming||Artistic swimming at the Summer Olympics
sport-diving|Diving (sport)||Diving at the Summer Olympics
sport-open-water|Open water swimming||Open water swimming at the World Aquatics Championships;Marathon swimming
sport-track-cycling|Track cycling||UCI Track Cycling World Championships;List of world records in track cycling
sport-bmx|BMX racing||UCI BMX World Championships;Cycling at the Summer Olympics
sport-mountain-biking|Mountain bike racing||UCI Mountain Bike World Championships;UCI Mountain Bike World Cup
sport-trampoline|Trampolining||Trampoline Gymnastics World Championships
sport-rhythmic-gymnastics|Rhythmic gymnastics||Rhythmic Gymnastics World Championships
sport-modern-pentathlon|Modern pentathlon||World Modern Pentathlon Championships;Modern pentathlon at the Summer Olympics
sport-beach-soccer|Beach soccer||FIFA Beach Soccer World Cup
sport-futsal|Futsal||FIFA Futsal World Cup
sport-rugby-sevens|Rugby sevens||SVNS;Rugby World Cup Sevens
sport-greco-roman-wrestling|Greco-Roman wrestling||List of World and Olympic Champions in Greco-Roman wrestling
sport-freestyle-wrestling|Freestyle wrestling||List of World and Olympic Champions in men's freestyle wrestling
sport-sambo|Sambo (martial art)||World Sambo Championships
sport-muay-thai|Muay Thai||IFMA World Muaythai Championships
sport-wushu|Wushu (sport)||World Wushu Championships;Wushu at the Asian Games
sport-sumo|Sumo|List of active sumo wrestlers|List of sumo tournament top division champions;List of yokozuna
sport-kho-kho|Kho-kho||Kho Kho World Cup;Ultimate Kho Kho
sport-mallakhamb|Mallakhamba||
sport-bowling|Ten-pin bowling||World Tenpin Bowling Championships
sport-darts|Darts|PDC Order of Merit|PDC World Darts Championship
sport-ultimate-frisbee|Ultimate (sport)||
sport-floorball|Floorball|IFF World Ranking|World Floorball Championships
sport-inline-skating|Inline speed skating||World Skate Games;Inline Speed Skating World Championships
sport-orienteering|Orienteering||World Orienteering Championships
sport-waterskiing|Water skiing||
sport-air-sports|Air sports||World Air Games
sport-fishing|Fishing tournament||Bassmaster Classic
sport-powerlifting|Powerlifting||List of powerlifters
sport-strongman|Strongman (strength athlete)||World's Strongest Man;Arnold Strongman Classic
sport-armwrestling|Arm wrestling||World Armwrestling Championship
sport-gaelic-football|Gaelic football||List of All-Ireland Senior Football Championship finals
sport-hurling|Hurling||List of All-Ireland Senior Hurling Championship finals
sport-korfball|Korfball||IKF World Korfball Championship
sport-pelota|Basque pelota||Basque Pelota World Championships
sport-dodgeball|Dodgeball||World Dodgeball Association
sport-dragon-boat|Dragon boat||
sport-ice-cross|Ice cross downhill||Red Bull Crashed Ice
sport-olympic-esports|Esports||Olympic Esports Games;The International (esports);League of Legends World Championship
`.trim().split("\n").map(l => { const [id, main, rank, best] = l.split("|"); const list = s => (s || "").split(";").filter(Boolean); return { id, main, rank: list(rank), best: list(best) }; });
