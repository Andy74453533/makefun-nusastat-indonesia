# NusaStat — Statistik Indonesia

[![make.fun](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/Andy74453533/makefun-nusastat-indonesia/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/Andy74453533/makefun-nusastat-indonesia/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)

NusaStat is a national statistics site for **Indonesia**, built for make.fun's
[“Make the best national statistics site”](https://make.fun/bounty/best-national-statistics-site-20261126-0539)
bounty. It runs offline in a web browser on desktop and phone from static
files — no build step, no network requests.

## What it shows

Real, sourced figures (BPS, Bank Indonesia, World Bank), each labelled with
its source and year:

- **Beranda** — six headline indicators (population 281.6m, GDP Rp22,139T,
  GDP per capita US$4,960, inflation 1.57%, unemployment 4.91%, poverty
  8.57%) plus GDP growth chart and latest releases.
- **Penduduk** — population 2015–2024, age structure, densest provinces.
- **Ekonomi** — GDP growth, sector shares, GDP per capita (tabs + year-range
  toggle).
- **Pekerjaan** — unemployment trend, employment by sector, labour force.
- **Harga** — annual inflation and staple food prices.
- **Perdagangan** — exports/imports, trade surplus, partners, commodities.
- **Provinsi** — all 38 provinces, searchable and sortable.
- **Indikator** — every indicator in one searchable table, downloadable as CSV.
- **Tentang** — sources and methodology.

Charts are drawn by the site's own SVG code (`app/charts.js`); the design,
text and figures are original work for this entry.

## Run it

Serve `app/` with any static server, e.g. from the repo root:

```sh
python3 -m http.server 8080 --directory app
```

Then open <http://localhost:8080>. Hash routes (`#/ekonomi`, `#/daerah`, …)
reach every page.

## Layout

- `app/` — the site: `index.html`, `style.css`, `main.js` (router),
  `views.js` (pages), `charts.js` (SVG charts), `data.js` (figures).
- `screenshots/` — renders of the site taken with headless Chromium.
- `main.ts` — Node 22 program that copies `app/` and `screenshots/` to
  `/output` and writes `dossier.json` (run with
  `MAKEFUN_OUTPUT_DIR=out node main.ts`).
- `vendor/makefun-frontend.ts` — the kit's dossier library, unchanged.

## License

MIT — see [LICENSE](LICENSE).
