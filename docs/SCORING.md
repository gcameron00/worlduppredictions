# Scoring rules

The canonical, organiser-facing reference for how points are awarded. The
[scoring page](../scoring/index.html) presents the same scheme to players.
These are the **proposed defaults** — tune the numbers here and on the scoring page
before the pool opens.

## Group stage (per group, 12 groups)

| Outcome | Points |
|---|---|
| Correct group winner (1st) | 3 |
| Correct runner-up (2nd) | 2 |
| Each team correctly placed in the top two (any order) | 1 each |
| Exact ranking of all four teams (bonus) | +3 |

- Maximum per group: `3 + 2 + 1 + 1 + 3 = 10`.
- Across 12 groups: up to **120** points from the group stage.

> The "top two, any order" points reward getting the right teams through even if you
> swapped 1st and 2nd. Winner/runner-up points stack on top.

## Knockout stage

| Pick | Points |
|---|---|
| Each correct semi-finalist (last four) | 5 |
| Correct third place | 8 |
| Correct runner-up (reaches the final) | 12 |
| Correct champion | 25 |

- Four semi-finalist slots → up to `20`.
- A correct champion pick usually also satisfies a semi-finalist slot and the finalist
  pick, so the picks compound as intended.

## Bonus

| Pick | Points |
|---|---|
| Golden Boot — top scorer's team | 10 |

## Tiebreaker

If players are level on total points, rank them by how close their **total tournament
goals** prediction is to the actual figure (smallest absolute difference wins). If still
tied, share the prize.

## Indicative maximum

| Section | Max |
|---|---|
| Group stage | 120 |
| Semi-finalists | 20 |
| Third place | 8 |
| Runner-up | 12 |
| Champion | 25 |
| Golden Boot | 10 |
| **Total** | **195** |

## Changing the scheme

Point values live in two human-readable places that must be kept in sync:

1. This file (`docs/SCORING.md`).
2. The player-facing tables in `scoring/index.html`.

When Milestone 3's scoring engine is built, these values should move into a single
`scoring config` object consumed by both the engine and the page.
