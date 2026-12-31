# Jealous Couples Crossing

## Identity
- ID: 071
- Slug: jealous-couples-crossing
- Category: Math and deduction
- English title/description: Jealous Couples Crossing / Ferry three couples without leaving a partner with someone else's spouse.
- Hebrew title/description: חציית זוגות קנאים / העבירו שלושה זוגות בלי להשאיר בן/בת זוג עם בן/בת זוג של אחר.
- Status: complete
- Scope: original generic fixed three-couple crossing fixture.

## Rules
- Three couples start on the left bank.
- The boat carries at most two people.
- A partner may never be left in the presence of another person's partner unless their own partner is present.
- The fixed puzzle requires every person to reach the right bank.

## Engine
- State is `{left,right,boat,outcome}`.
- `isSafeBank` enforces the jealousy constraint.
- `getLegalActions` and `applyAction` generate/validate boat crossings.

## Acceptance
- Unit tests cover initial, safe/unsafe banks, boat actions, invalid people and a known complete solution.
- Browser tests cover the three-couple solution and Hebrew/mobile rendering.
- Evidence: 2026-12-31 validator passed with 71 games, unit suite 343/343 passed, E2E 144/144 passed.
