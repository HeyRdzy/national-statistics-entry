# DataNusa — Indonesia in Numbers

[![make.fun](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/HeyRdzy/national-statistics-entry/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/HeyRdzy/national-statistics-entry/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)

Entry for the make.fun bounty “Make the best national statistics site”:
a one-page national statistics site for **Indonesia**, built as plain static files under `app/`
— no build step, no network requests, no libraries. Open `app/index.html` in any browser
(or run `node serve.ts` and visit http://localhost:8080).

## What the site covers

- **Overview** — six KPI cards with real figures (population 281.6 million, GDP growth 5.03%,
  inflation 1.57%, unemployment 4.76%, poverty 8.57%, 38 provinces), plus population and
  GDP-growth charts for 2020–2024.
- **Population** — the 10 largest provinces by population, with a working search box,
  click-to-sort columns, and a bar chart.
- **Economy** — GDP by sector (table + chart) and inflation/unemployment line charts for
  2020–2024, with a year-range selector that re-renders both charts.
- **Regions** — an explorer for all 38 provinces (population, area, capital) with text search
  and sorting; clicking a province shows its detail panel (population, share of Indonesia,
  land area, density).
- **Sources** — what each figure means and where it comes from.

The layout is responsive: a two-column desktop layout and a stacked phone layout.

## Data sources

All figures are from **BPS — Statistics Indonesia** 2024 publications: population mid-year
estimates (2020 is the census count), national accounts (GDP), consumer prices, the August
labour-force survey (Sakernas), and September poverty statistics. Figures are rounded;
each KPI card cites BPS and its year. This is an independent presentation of public BPS
figures, not affiliated with BPS.

## Hand-in

`main.ts` (Node 22, standard library only) copies `app/` and `screenshots/` to `/output`
(or `$MAKEFUN_OUTPUT_DIR`) and writes `/output/dossier.json` with `buildDossier` from
`vendor/makefun-frontend.ts` (the kit's copy, unchanged):

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## License

SPDX-License-Identifier: MIT — see `LICENSE`.
