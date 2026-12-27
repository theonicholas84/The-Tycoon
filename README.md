# THE TYCOON — V0.2 · LIVING JAKARTA

Browser business simulator, continued from THE TYCOON V0.1. Original procedural isometric Canvas 2D city; 5 fictional Jakarta districts and 6 business types. No login, API, paid services or backend. All economy figures are fictional game balancing values.

## Deploy to Vercel / GitHub

The ZIP contains the project files directly at its root. Extract it, then upload the contents (including `package.json`, `index.html`, `src/`, `public/`, `scripts/` and `vercel.json`) to the repository root. **Root Directory must be empty or `.`**, not `the-tycoon`, unless you deliberately created a nested folder in GitHub.

| Setting | Value |
|---|---|
| Framework Preset | Vite |
| Root Directory | `.` / repository root |
| Install Command | `npm install` |
| Build Command | `npm run build` |
| Output Directory | `dist` |
| Environment variables | None |

Vite is a dev dependency. `npm run build` uses Vite when installed; otherwise it creates a portable static ES-module build with the same game and assets. To develop locally: `npm install` then `npm run dev`. For a restricted/offline machine: `npm run build:offline`, then serve `dist/` over HTTP (for example `python -m http.server 8080 --directory dist`). Do not open `index.html` through `file://` because browser module and storage policies may block it.

## Play

- New Game / Continue / Load Game / Settings / interactive tutorial. Sandbox or Rp20 million cumulative profit challenge. Start with Rp10 million; the clock starts paused.
- Select one of five districts. Tap/click a property; S is rent, B is for sale (including some occupied properties), T is land, star indicates player property/business, dot indicates NPC. Wheel/pinch zoom, drag map, +/- and reset controls.
- Rent a small market stall and open a shop with one employee. The quote includes equipment, starting stock at current supplier price, hiring, first month's lease or purchase price. Wages are shown separately as an upcoming obligation. Sell products/services, maintain stock, adjust price or staff and improve quality. No sales with zero staff.
- Operating businesses have Ringkasan, Operasional and Properti tabs. Player-owned empty properties can be offered to NPCs; buying an occupied property preserves the existing tenant and contract. Vacant land can be bought and built on immediately at a one-time construction cost. Closing a business does not sell its property. Property maintenance costs apply even without a tenant.
- Time: one day per 30 real seconds at 1x, 15 seconds at 2x, 6 seconds at 5x; pause stops progression. The engine advances fixed simulation days; background throttling/suspension does not grant offline earnings. Every district runs daily even if offscreen. Day 1 is the initial planning day; first settlement appears on Day 2.
- Market supplies purchased with cash; NPCs restock, change prices/staff, open branches using existing cash and close when they cannot meet obligations. Reputation 0–100 changes through price, stock and service; repeat customers increase potential demand but cannot bypass stock or capacity. Suppliers/district markets change weekly; weekend demand differs by district/category; occasional local festivals.
- Rent is prepaid for the first 30 days; renewal debits the tenant and credits the current property owner only if the tenant can pay. An occupied lease remains active even if the shop temporarily has zero workers. Wages accrue at the actual daily employee count and settle every 30 days or upon closure; firing before payday does not erase accrued wages. Unpaid renewal closes the business. NPC insolvency can leave an explicitly tracked unpaid balance. No passive income from empty properties.
- Daily operating profit = actual sales minus weighted average inventory cost, spoilage, operating expenses, allocated wages and lease costs, plus actual rent received by the player, minus nonroutine recognized expenses (hiring, training, liquidation losses). Property upkeep is included. Equipment/building purchase is a capital cash outlay (no depreciation model in V0.2). Rental receipts are recognized on cash receipt, not accrual. Early business closure writes off unused prepaid rent; assets remain separately owned. Daily cash flow includes manual transactions since the previous settlement; initial capital is excluded from flow. If cash turns negative, businesses close and debt is not reset. Finance retains recent transactions and 365 daily records.
- Java Breeze MP3 supplied by user (approximately 180 seconds), kept byte-for-byte under `public/assets/audio/java-breeze.mp3`; loop with short edge fades. Original procedural street ambience and transaction cues, separate volumes and mute. Playback begins on Main/Continue. No other music assets.
- Autosave schema 2; old `the-tycoon-v1` save is read as a fallback and migrated without overwriting the old storage key. Export/Import JSON works across origins. A new V2 autosave is written on entry/transactions/daily settlement. Legacy properties retain prior ownership; unnamed NPC owners receive synthetic names; legacy reputation maps to 0–100; businesses with zero legacy employees receive one without a migration charge so existing saves remain playable; already elapsed legacy wage obligations use the prior headcount. Legacy properties remain built to avoid changing layout/progress. PWA manifest and service worker cache game + music (HTTP localhost or HTTPS).

## Source structure

- `src/engine/`: fixed-step clock and shared economy, transactions, NPC decisions.
- `src/data/`: original types, districts and property classes.
- `src/map/`: original isometric renderer, camera, navigation and hit detection, land visuals.
- `src/ui/`: property detail panel and responsive stylesheet.
- `src/audio/`: Java Breeze player, original effects and ambience.
- `src/save/`: validation, migration, local save, export/import.
- `src/main.js`: existing menu/navigation integration, notifications and tutorial.
- `public/`: PWA, icons and user-provided music.
- `tests/`: Node tests, actual legacy V1 fixture and optional isolated Chromium smoke test.

## Verification

`npm test` runs 17 tests: distribution/seed, opening, staffing, revenue and cash reconciliation, stock and reputation, day patterns, title transfer, land and construction, lease receipt, NPC tenants, unpaid rent, salary timing, closure, fixed-step speeds, save validation, migration and 300-day simulations across four seeds. A further 100-day no-restock scenario verifies losses. See `TEST-REPORT.md` for numbers and limitations.

`npm run build` was run successfully using the static fallback because the environment's npm registry was inaccessible. The normal Vite compilation path could not be executed here. Chromium isolated UI smoke ran at 1280x800 and 390x844; actual MP3 decoded and progressed after a click. Direct HTTP navigation was blocked by the test environment, so full deployed end-to-end, PWA installation and physical Android behavior are unverified. The optional smoke harness tests the same source with imports inlined, localStorage mocked, and the actual MP3 supplied via a Blob URL, not an HTTP request. On an unrestricted machine use normal Vite dev/preview and test actual storage and service worker.

No stocks/securities, politics, multiplayer, external trade or new cities were added.
