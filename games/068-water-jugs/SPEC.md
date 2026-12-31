# Water Jug Puzzle

## Identity
- ID: 068
- Slug: water-jugs
- Category: Math and deduction
- English title/description: Water Jug Puzzle / Measure exactly four litres using three- and five-litre jugs.
- Hebrew title/description: חידת קנקני מים / מדדו בדיוק ארבע ליטר באמצעות קנקנים של 3 ו-5 ליטר.
- Status: complete
- Scope: original generic fixed-capacity two-jug puzzle.

## Rules
- Jug capacities are 3 and 5 litres.
- Fill, empty or pour between jugs.
- The objective is to have exactly 4 litres in either jug.

## Engine
- State is `{small, large}`.
- `applyAction(state, action)` is deterministic and rejects invalid pours.

## Acceptance
- Unit tests cover initial, filling, pouring, a known four-litre solution and terminal state.
- Browser tests cover measuring four litres and Hebrew/mobile rendering.
