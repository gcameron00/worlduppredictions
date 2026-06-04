# World Cup 2026 Company Prediction Pool

A small static website for running a **FIFA World Cup 2026** prediction competition
inside a company. Colleagues predict the group standings and knockout results before
the tournament starts; points are tallied against the real results afterwards.

Hosted on **Cloudflare Pages**. Plain HTML, CSS and JavaScript — **no framework and no
build step**.

---

## Features

- **Predictions page** — rank all 12 groups, pick the four semi-finalists, the two
  finalists, the champion, a Golden Boot team and a total-goals tiebreaker.
- **Auto-save** — picks persist in the browser via `localStorage`; players can leave and
  come back on the same device.
- **Export / import** — players download their predictions as a JSON file to send to the
  organiser, and can re-import to keep editing.
- **Fixtures page** — all 12 groups, the full group-stage match list, the 16 host venues
  and key dates.
- **Scoring page** — a transparent, worked-through points scheme.
- **Light / dark** aware, mobile-first, accessible markup.

## Project structure

```
.
├── index.html              # Home / landing
├── about/index.html        # What it is, how to play, data sources, tech
├── predictions/index.html  # The prediction form
├── fixtures/index.html     # Groups, matches, venues, dates
├── scoring/index.html      # How points are awarded
├── assets/
│   ├── css/styles.css      # Global stylesheet (CSS variables, light/dark)
│   ├── favicon.svg
│   └── js/
│       ├── data.js         # ★ Tournament data: teams, groups, venues, dates
│       ├── main.js         # Shared header/nav/footer + provisional-draw banner
│       ├── predictions.js  # Prediction form, validation, localStorage, export/import
│       └── fixtures.js     # Renders the fixtures page from data.js
├── docs/
│   ├── IMPLEMENTATION_PLAN.md
│   └── SCORING.md
└── README.md
```

## ⚠️ Provisional draw — read before launch

The group assignments in `assets/js/data.js` are a **placeholder** built from the official
WC2026 format (48 teams, 12 groups). They are **not** the real draw. Before opening the pool:

1. Open `assets/js/data.js`.
2. Replace each group's `teams` array with the official FIFA draw order.
3. Set `DRAW_CONFIRMED = true` to hide the "provisional draw" banner across the site.

Confirm fixtures and dates against the official source: <https://www.fifa.com/>.

## Local development

No tooling required. Serve the folder with any static server so that absolute paths
(`/assets/...`) resolve:

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

## Deployment (Cloudflare Pages)

1. Connect this repository to Cloudflare Pages.
2. Framework preset: **None**. Build command: *(leave empty)*. Build output: `/` (root).
3. Deploy. Every push to the production branch publishes automatically.

## Roadmap

See [`docs/IMPLEMENTATION_PLAN.md`](docs/IMPLEMENTATION_PLAN.md). The next milestone is a
Cloudflare Pages Function to receive submissions and power a live leaderboard, replacing
the manual file export.

## Scoring

The full points scheme is on the [scoring page](scoring/index.html) and in
[`docs/SCORING.md`](docs/SCORING.md). Values are the proposed default and easy to tune.
