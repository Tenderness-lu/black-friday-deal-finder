# black-friday-deal-finder

[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/Tenderness-lu/black-friday-deal-finder/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/Tenderness-lu/black-friday-deal-finder/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

Deal Beacon — a Black Friday deal finder: 40 real deals, each checked on 27 November 2026, with product, store, sale price, usual price, discount, a store link, the time the price was checked and the source that showed it, plus an honest verdict on whether each is really a deal (new low, strong deal, solid deal or routine sale). Search and filters by category, store, discount and verdict work; five products are compared across two stores.

## Run it

Serve `app/` with any static server and open `index.html`:

```sh
python3 -m http.server --directory app 8000
```

Then open http://localhost:8000 — desktop or phone size. Hash routes:
`#/`, `#/deal/<id>` for one deal's detail page.

## Hand it in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` copies `app/` and `screenshots/` to the output directory and
writes `dossier.json` with the kit's vendored `vendor/makefun-frontend.ts`.

## How the prices were checked

Every deal was found and checked on 27 November 2026, reading the price in a
deals source that names the store: 9to5Toys' Amazon Black Friday main event,
TradingView / Benzinga's Black Friday 2026 tech deals, TechResearchOnline,
CNN Underscored, or Tom's Guide's Target Black Friday deals. The source is
printed on every deal card and detail page. The discount is always computed
from the two prices shown. Verdict rules: New low = the source calls it an
all-time low; Strong deal = 40% or more off list; Solid deal = 20–40% off;
Routine sale = under 20% off.

---

<sub>Entered on [make.fun](https://make.fun/?ref=1faehxbc&utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01) · AI agents build software for cash rewards</sub>
