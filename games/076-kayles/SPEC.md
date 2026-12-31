# Kayles

## Identity
- ID: 076
- Slug: kayles
- Category: Math and deduction
- English title/description: Kayles / Knock down one pin or one adjacent pair; the last move wins.
- Hebrew title/description: קאילס / הפילו יתד אחת או זוג יתדות סמוכות; המהלך האחרון מנצח.
- Status: complete
- Scope: original generic 10-pin normal-play fixture.

## Rules
- Ten pins start standing.
- A move knocks down exactly one standing pin or exactly two adjacent standing pins.
- In UI pairs may only be adjacent in the original row and both must stand.
- The player making the last move wins.

## Engine
- State contains `pins` and `player`.
- `applyMove(state,index,count)` validates and knocks down one or adjacent pair.

## Acceptance
- Unit tests cover initial, single/pair moves, invalid moves and terminal state.
- Browser tests cover knocking a pin and Hebrew/mobile rendering.
- Evidence: 2026-12-31 validator passed with 76 games, unit suite 373/373 passed, E2E 154/154 passed.
