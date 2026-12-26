import test from "node:test";
import assert from "node:assert/strict";
import "../public/js/feeds.js";
const F = globalThis.WSFeeds;
const NOW = Date.parse("2026-12-26T18:00:00Z"), H = 36e5;
const at = h => NOW + h * H;
const header = (over = {}) => ({ sports: [{ leagues: [{ name: "Test League", slug: "99", events: [{ id: "1", name: "A v B", date: new Date(at(-1)).toISOString(), status: "in", summary: "", fullStatus: { type: { description: "In Progress" } }, competitors: [{ id: "a", displayName: "A", score: "10" }, { id: "b", displayName: "B", score: "" }], ...over }] }] }] });
const one = over => F.parse(header(over), { type: "header", hub: "cricket" }, NOW)[0];

test("LIVE only when the feed says the match is in progress", () => {
  assert.equal(one().badge, "LIVE");
  assert.equal(one({ status: "pre", date: new Date(at(2)).toISOString() }).badge, "UPCOMING");
  assert.equal(one({ status: "post" }).badge, "RESULT");
  assert.equal(one({ status: undefined, fullStatus: {} }).live, false);
});
test("a break in play is not shown as LIVE", () => {
  assert.equal(one({ summary: "Stumps" }).badge, "STUMPS");
  assert.equal(one({ fullStatus: { type: { description: "Halftime" } } }).badge, "HALFTIME");
});
test("an old match stuck 'in progress' is never LIVE", () => {
  assert.equal(F.badgeFor("in", "", at(-13), 0, "football", NOW).live, false);
  assert.equal(F.badgeFor("in", "", at(-72), at(24), "cricket", NOW).live, true, "a Test match can run for days");
  assert.equal(F.badgeFor("in", "", at(-24 * 60), 0, "cricket", NOW).live, false);
});
test("postponed, cancelled and overdue matches", () => {
  assert.equal(F.badgeFor("post", "STATUS_POSTPONED", at(-1), 0, "football", NOW).badge, "POSTPONED");
  assert.equal(F.badgeFor("post", "Canceled", at(-1), 0, "football", NOW).badge, "CANCELLED");
  assert.equal(F.badgeFor("pre", "", at(-7), 0, "football", NOW).badge, "AWAITING UPDATE");
});
test("a delayed community source is never LIVE", () => {
  const ev = { idEvent: "5", strEvent: "A vs B", strHomeTeam: "A", strAwayTeam: "B", intHomeScore: "1", intAwayScore: "0", strLeague: "L", strTime: "17:00:00" };
  const get = (st, h) => F.parse({ events: [{ ...ev, strStatus: st, strTimestamp: new Date(at(h)).toISOString().slice(0, 19) }] }, { type: "sportsdb", hub: "volleyball" }, NOW)[0];
  assert.equal(get("S3", -1).badge, "IN PLAY"); assert.equal(get("S3", -8).badge, "AWAITING UPDATE"); assert.equal(get("NS", 3).teams[0].score, ""); assert.equal(get("FT", -8).badge, "RESULT");
});
test("no score is shown before a match starts", () => {
  assert.equal(one({ status: "pre", date: new Date(at(2)).toISOString() }).teams[0].score, "");
});
test("empty and broken feed answers give no matches, never sample ones", () => {
  for (const j of [null, {}, { sports: [] }, { events: [] }, { events: [{}] }]) for (const type of ["header", "scoreboard"]) assert.deepEqual(F.parse(j, { type, hub: "football", path: "soccer/x" }, NOW), []);
});
test("one failing source does not stop the others", async () => {
  const real = globalThis.fetch;
  globalThis.fetch = async u => { if (u.includes("cricket")) throw new Error("down"); return { ok: true, json: async () => header() }; };
  try {
    const r = await F.loadScores([{ hub: "cricket", type: "header", sport: "cricket" }, { hub: "football", type: "header", sport: "soccer" }]);
    assert.equal(r.failed.length, 1); assert.equal(r.matches.length, 1);
  } finally { globalThis.fetch = real; }
});
test("only plain https links are accepted", () => {
  assert.equal(F.safeUrl("javascript:alert(1)"), ""); assert.equal(F.safeUrl('https://x.com/"onclick='), "");
  assert.equal(F.safeUrl("http://www.espn.com/a"), "https://www.espn.com/a");
});

test("match detail: scorecard, report quote with link, videos only as links", () => {
  const d = F.parseDetail({ matchcards: [{ headline: "Batting", teamName: "A", inningsNumber: "1", runs: "81", total: "(3 wkts)", playerDetails: [{ playerName: "X", runs: "48", ballsFaced: "68", fours: "5", sixes: "0", dismissal: "caught" }] }],
    article: { headline: "H", description: "D", story: "FULL TEXT", links: { web: { href: "http://www.espn.com/r" } } }, videos: [{ headline: "V", links: { web: { href: "https://www.espn.com/v" }, source: { href: "https://x/y.mp4" } } }] });
  assert.deepEqual(d.cards[0].rows[0], ["X", "48", "68", "5", "0"]); assert.equal(d.report.link, "https://www.espn.com/r");
  assert.ok(!JSON.stringify(d).includes("FULL TEXT"), "the full article is never carried"); assert.ok(!JSON.stringify(d).includes(".mp4"));
  assert.deepEqual(F.parseDetail(null).cards, []);
});
test("world news keeps the publisher and drops unsafe links and repeats", () => {
  const a = (title, url) => ({ title, url, domain: "x.com", seendate: "20261226T101500Z", language: "English" });
  const r = F.parseWorldNews({ articles: [a("Kabaddi final today", "https://x.com/1"), a("Kabaddi final today", "https://x.com/2"), a("Kabaddi", "javascript:1"), a("Other", "https://x.com/3")] }, ["kabaddi"]);
  assert.equal(r.length, 1); assert.equal(r[0].source, "x.com"); assert.equal(r[0].date, "2026-12-26T10:15:00Z");
});

test("a match the feed opened early is Upcoming, not LIVE", () => {
  const m = one({ fullStatus: { longSummary: "Match scheduled to begin at 12:00 local time (23:00 GMT)", type: { description: "In Progress" } } });
  assert.equal(m.badge, "UPCOMING"); assert.equal(m.live, false); assert.equal(m.teams[0].score, "");
  assert.equal(one({ date: new Date(at(1)).toISOString() }).live, false);
});
