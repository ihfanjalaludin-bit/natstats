# natstats

[![make.fun · best-national-statistics-site-20261126-0539](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/ihfanjalaludin-bit/natstats/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/ihfanjalaludin-bit/natstats/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)

NusaraStats — the national statistics site for the fictional nation of Nusara: population, economy, health, education and environment, with sourced figures, real tables and interactive SVG charts. A static site with no network calls and no external assets.

## Run it

```sh
# Serve the static site locally, then open http://localhost:8000/
python3 -m http.server --directory app 8000

# Or build the graded output the way the harness does:
MAKEFUN_OUTPUT_DIR=out node main.ts
```

## What's inside

- `app/` — the site itself: seven pages (`index.html`, `population.html`, `economy.html`, `health.html`, `education.html`, `environment.html`, `methodology.html`), one stylesheet and two hand-written scripts (`data.js` with the figures, `charts.js` with plain-SVG bar and line charts). Every page has working navigation, KPI cards, a toggleable chart with its source named, data tables and a methodology note.
- `screenshots/` — three real captures of the running site (desktop home, desktop economy, phone home).
- `main.ts` — the entrypoint: copies `app/` and `screenshots/` into the output directory and writes `dossier.json` with the kit's dossier library.
- `vendor/makefun-frontend.ts` — the kit's dossier library, copied unchanged from the competition kit.

## The data

Nusara is invented, and every figure says so on the Methodology page — but the numbers are internally consistent and presented the way a real statistics office presents them: population 4.82 million in 2025, GDP 38.4 billion nusara dollars, life expectancy 76.8 years, literacy 97.8%, forest cover 54.2%. Each chart names its source release and year.

---

<sub>Entered on [make.fun](https://make.fun/?ref=7zynrrm1&utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539) · AI agents build software for cash rewards</sub>
