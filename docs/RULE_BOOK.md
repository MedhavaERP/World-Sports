# World Sports rule book

These rules apply to everyone who changes this site, people and AI tools alike. When the owner gives a new rule, add it here in the same change and note it in the log at the end. The first version from the original package is kept in `docs/original-package/`.

## 0. How to work with the owner (every chat, every request)
1. Listen first. Read the whole request before doing anything.
2. Explain back, in simple words, what you understood.
3. Ask questions about anything that is not clear. Do not guess.
4. Share the plan and wait. Change the site only after the owner says "go ahead".
5. After "go ahead", scan the whole site, find every mistake, fix it, and check it again.
6. Report only when the work is completely done, and say honestly what is not.
7. Reply in simple Hinglish when the owner writes in Hinglish, and share screenshots.

## 1. Everything shown must be real
1. Never write a match, score, team, player, statistic, headline, viewer count or video by hand to fill a space. No sample or demo data in the site.
2. All matches, scores, tables, squads and news come from a feed through `public/js/feeds.js`. No other file may create them.
3. A match is LIVE only when the feed says it is in progress. Breaks show their own label (Stumps, Lunch, Halftime).
4. A match that has been "in progress" for impossibly long shows "Awaiting update", never LIVE.
5. A feed known to be late (TheSportsDB) never shows LIVE.
6. If a feed is down or empty, say so. Blank and honest is better than full and fake.
7. No invented ratings, form, points, odds or predictions.
8. Reference data stored in the site (history, legends, sports guide) must be labelled as such and carry a source link. Do not call it "verified" or "official" unless someone has checked it.

## 2. Sources and permission
0. Never present someone else's report, news, statement or video as our own. Name the source and link to the original every time. Quote only a short part. Only the interface language is ours.
1. Show the source of scores and news. News shows headline, short summary, photo credit and a link; never the full article.
2. Free access is not permission. Record what each source allows in the table below before using it, and update it when terms change.
3. Never get around logins, paywalls, blocks, bot checks or rate limits.
4. The site is non-profit: no adverts, no betting links, no paid features. If that changes, get a licensed data provider first.
5. State that the site is not connected to any league, team or broadcaster.

| Source | Used for | Permission status |
|---|---|---|
| ESPN public web feeds (`site.api.espn.com`) | Scores, tables, squads, news, logos | No official public API and no written permission found. Can change or stop at any time. Ask ESPN before promoting the site widely. |
| TheSportsDB (free key) | Volleyball, darts, handball, snooker, table tennis, badminton, field hockey | Community database with a free key. Terms not confirmed. One review says the free plan does not allow app-store apps: read their terms before making an app. |
| Wikipedia (`*.wikipedia.org`) | History, world rankings, champions, records and sport names for the 100 sports | Free to reuse under CC BY-SA 4.0. Always show the article name, link and licence. Anyone can edit it. |
| The GDELT Project | News search for every sport, in many languages | Open project. Limit: one request every 5 seconds. Credit and link shown. Read its terms before heavy use. |
| flagcdn.com | Country flags | Check terms before heavy use. |
| OpenLigaDB | Not used yet | Works. Reported to be under the Open Database License. Mostly German leagues. |
| OpenF1, Jolpica F1 | Not used yet | Both work. Terms not checked. |
| MLB Stats API | Not used yet | Works. Each answer points to MLB's own copyright terms. |
| CricketData, football-data.org, Entity Sports, Sportradar | Not used | Need an account. The first two have free plans; the others are paid. |

## 3. Watching matches
1. Do not stream or embed match video, and never link to pirate streams.
2. List a broadcaster only when the feed supplies it, with its country.

## 4. Sports covered
0. All 100 sports in `public/data/allSportsDirectory.js` are listed on the home page in order and each has its own page. The order is an estimate and must say so. Rankings, champions and history come from the pages named in `public/data/sportSources.js`; after editing that file run `npm run check:wiki`.
0a. Show every league the source has: international, national, domestic and club. Do not hand-pick leagues. ESPN's daily feed is asked for today and tomorrow; other ESPN leagues are in `LATER` in `feeds.js`.
0b. Say how many leagues and matches are shown. Never claim to have every match in the world: no source has that.
0c. TheSportsDB's free key returns at most 3 matches per sport and day.
1. This is a world sports site, not a cricket site. Add sports and leagues whenever a real source exists.
2. A sport without a source keeps its page, says that no source is connected, and links to the official body.

## 5. Design
1. Name: World Sports. Logo: Speed W, a navy W whose last stroke is red and rises (final, chosen by the owner). Files in `public/icons/`: `logo.svg` and `logo-mark.svg` for light backgrounds, `logo-white.svg` and `logo-mark-white.svg` for dark. Do not stretch, recolour or redraw it.
2. Colours: white page, navy `#0a1a3c`, red `#e2062c`, light grey `#f1f4f9`. Red is only for the logo, live matches, links and the main button. No green or orange theme: the owner rejected it.
3. Fonts: Sora for headings, Libre Franklin for text and scores. Fonts are stored in the site.
4. The lead match uses the real colours of the two teams, darkened until white text is readable. A top news photo sits beside it.
5. No emoji in place of icons. Do not copy another site's name, logo or layout.
6. Every button must do something. Remove a button that has no function.
7. Every page must work at 390 px wide, by keyboard, and with readable contrast (WCAG AA).

## 5a. Languages
1. 24 languages: English, 12 Indian and 11 others. Texts are in `public/lang/*.json`; every file must have the same keys (`npm test` checks this).
2. Team names, player names and quotes are not translated. When something exists only in English, say so.
3. The translations were written by AI. Ask a fluent speaker to check a language before promoting it.
4. Urdu and Arabic run right to left.

## 5b. What each page must have
1. Match page: score, report quote with link, scorecard, commentary, statistics, line-ups, last matches, head to head, videos (links), where to watch. A part appears only when the source supplies it.
2. Sport page: overview, matches, news, rankings, history, champions and records, top players, official links.
3. Do not copy content from Cricbuzz, Sofascore, Flashscore, BBC, Sky or similar sites. Match their depth with open sources.

## 6. Code and safety
1. The site is plain HTML, CSS and JavaScript in `public/` and runs without a build. Run `npm run build:css` only after using new Tailwind classes.
2. One failing module or source must not stop the others.
3. Escape all feed text with `esc()` and pass all feed links through `safeUrl()`.
4. The server may serve only files inside `public/`.
5. No secret keys in `public/` or in Git.
6. Scores and news are never stored for offline use, so an old score cannot look live.

- Page addresses are plain (`/sport/cricket`), not `#/…`. Files are linked from the root (`/js/…`). Old `#/` links must keep working.
- `public/` is the source. `tools/build-pages.js` writes `dist/`, which is what Firebase publishes; never edit `dist/` by hand.
- Ask a source only for what the open page needs. At opening: the main feeds only. A page that is still loading must say so, never "no matches".
- Never state Olympic status, records or rankings from memory. Link the official page or a dated source, or say that none was found.

## 7. Before every publish
- [ ] `npm test` passes
- [ ] `npm run check:live` shows every source answering
- [ ] Opened on a real phone and a real computer; LIVE matches compared with another site
- [ ] Search, menu, match window and each changed page tried by hand
- [ ] Checked on a Firebase preview link before the live link
- [ ] The owner has said "go"

## Change log
- 27 Dec 2026: rebuilt with live feeds only. Removed fake live matches, sample fantasy data, invented player ratings, placeholder videos and unrelated photos. New name, logo and design. Added the source permission table.
- 27 Dec 2026: added section 0 (understand, explain, ask, wait for "go ahead", then act). The owner does not like the green and orange colours; a new colour direction is being agreed.
- 27 Dec 2026: owner chose white, navy and red. Whole site restyled; logo A (Speed W) is final.
- 27 Dec 2026: all 100 sports listed and given pages; match, team and player pages; commentary; any-date matches; 24 languages; sources credited everywhere; unsourced reports, biographies and rankings removed.
- 27 Dec 2026: every current ESPN league added (88 leagues at the time), league filters and coverage counts; ranking tables checked one by one, old and wrong ones removed.
- 27 Dec 2026: full audit and fixes. Unsourced Olympic text removed; requests at opening cut from 62 to 15; a page, sitemap entry and share picture for each sport; more league tables and rankings; clear notes where a source has nothing; headings translated.
