# World Sports

Real live scores, fixtures, results, tables and sports news for 20+ sports. Non-profit.

```bash
npm start
```

Then open http://localhost:3000. Needs Node 20 or newer and no installation.

- `public/` is the website
- `public/js/feeds.js` is the only place matches and news come from
- `npm test` runs the checks; `npm run check:live` asks every live source for data
- [Rule book](docs/RULE_BOOK.md): read before changing anything
- [Going live on Firebase](docs/GO_LIVE_FIREBASE.md)

Not affiliated with ESPN or any league, team, federation or broadcaster. Icons by Lucide (ISC), charts by Chart.js (MIT), fonts Archivo and Instrument Sans (SIL OFL).
