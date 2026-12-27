# V0.2 verification

- Node test suite: 17/17 passed, 0 failed.
- Four deterministic 300-day scenarios (1,200 simulation days) plus 100-day loss scenario. Starting cash Rp10m. Warung at a Pusat market stall, one employee; restock 100 units when stock <45; no price changes. Figures are in IDR, fictional game outcomes, not real business estimates.

| Seed | Initial investment | Final cash | Cumulative profit | Profit/loss days | NPC branches opened | Businesses closed |
|---:|---:|---:|---:|---:|---:|---:|
| 42 | 3770000 | 28476800 | 21598884 | 299/1 | 22 | 5 |
| 123 | 3770000 | 42291500 | 35365018 | 299/1 | 19 | 0 |
| 888 | 3780000 | 38120300 | 31147425 | 299/1 | 17 | 0 |
| 2026 | 3750000 | 26963300 | 20019716 | 299/1 | 18 | 0 |

No-stock scenario: 60 loss days, profit -6570000, cash 430000, business open: false.

- Separate scenarios cover buying an occupied building without transferring the tenant's business, buying/building a land parcel, rental of player property to NPC, rental default with no fictitious income, property maintenance, and wage settlement after firing or closing. Legacy fixture produced from actual V0.1 source, migrated, simulated for another 40 days and revalidated.
- Clock tests: 30/15/6 seconds, pause and mixed speeds produce the same seeded economic state for the same number of days.
- Chromium isolated smoke: 1280×800 and 390×844 pass. New Game, opening from Canvas, zero-worker form rejection, fire/hire, tabs, restocking, finance, speed, mobile sheet drag, no horizontal page overflow, no runtime errors. Original MP3 decoded to ~180.16s and time advanced after Main; no autoplay before start. The harness used source inlining, in-memory storage and audio Blob; not a live network deployment.
- Build: `npm run build` succeeded via dependency-free static ES-module fallback. npm registry DNS error EAI_AGAIN prevented installing Vite. Standard Vite build and real Vercel deployment not executed. Browser direct HTTP navigation blocked by environment administrator policy. Actual Android hardware, PWA installation, service worker network caching and native storage persistence remain to verify after deployment.
