# Implementation Plan

This document tracks the build-out of the World Cup 2026 prediction pool site.

## Goals

1. Collect every player's predictions through a clear front end. ✅ (this milestone)
2. Explain the scoring transparently. ✅
3. Stay a static, framework-free site deployable on Cloudflare Pages. ✅
4. Add a backend later for submissions + a live leaderboard. ⏳

## Milestone 1 — Front end (this PR)

| # | Task | Status |
|---|------|--------|
| 1 | Information architecture: Home, Predictions, Fixtures, Scoring, About | ✅ |
| 2 | Tournament data model in `data.js` (teams, 12 groups, venues, dates) | ✅ |
| 3 | Shared chrome (header/nav/footer) rendered from `main.js` | ✅ |
| 4 | Predictions form: group ranking + knockout + bonus + tiebreaker | ✅ |
| 5 | Client-side validation (no duplicate group positions) | ✅ |
| 6 | Persistence via `localStorage` + JSON export/import | ✅ |
| 7 | Fixtures page rendered from data (groups, matches, venues, dates) | ✅ |
| 8 | Scoring page with worked examples | ✅ |
| 9 | Responsive, light/dark styling | ✅ |
| 10 | Docs: README, this plan, SCORING.md | ✅ |
| 11 | Provisional-draw banner until the real draw is entered | ✅ |

### Design decisions

- **No framework / no build step.** Maximises Cloudflare Pages simplicity and longevity.
  Everything is global-scoped IIFEs reading a single `window.WC` data object.
- **Group ranking over match-by-match scores.** Predicting all 104 scorelines is too
  much friction for a company pool; ranking the 12 groups plus knockout picks keeps it
  fun and quick while still rewarding football knowledge.
- **Client-only storage for now.** A static site can't persist server-side, so picks live
  in `localStorage` and are submitted by exporting a JSON file. The data shape
  (`schema: "wc2026.predictions.v1"`) is forward-compatible with a real endpoint.

## Milestone 2 — Submissions backend (next)

- Add a **Cloudflare Pages Function** (`/functions/submit.js`) that accepts the same JSON
  payload and writes it to **Cloudflare KV** or **D1**, keyed by player.
- Replace (or supplement) the "Export" button with a "Submit" button that POSTs `collect()`.
- Basic anti-tamper: lock submissions at the first kick-off (11 June 2026).

## Milestone 3 — Leaderboard & results

- An `results.js` data file holding actual outcomes as they happen.
- A scoring engine that applies `docs/SCORING.md` rules to each submission.
- A `/leaderboard/` page that ranks players live during the tournament.

## Milestone 4 — Polish

- Admin view to enter results.
- Shareable per-player summary cards.
- Email reminders before the deadline (via a Worker + cron trigger).

## Open questions for the organiser

- Final point values (see `docs/SCORING.md`) — keep defaults or tune?
- Submission deadline — confirmed as first kick-off?
- Do we want match-level score predictions as an optional extra?
