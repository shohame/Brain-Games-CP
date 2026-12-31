# Nim

## Identity
- ID: 074
- Slug: nim
- Category: Math and deduction
- English title/description: Nim / Remove counters from one heap; the last move wins.
- Hebrew title/description: נים / הסירו גופים מערימה אחת; המהלך האחרון מנצח.
- Status: complete
- Scope: original generic three-heap normal-play fixture.

## Rules
- Three heaps contain 3, 5 and 7 counters.
- A move removes any positive number from exactly one heap.
- The player who takes the last counter wins.
- The fixed opening position has positive Nim-sum 1.

## Engine
- `createInitialState` returns heaps and player.
- `applyMove(state,heap,count)` validates and computes the winner.

## Acceptance
- Unit tests cover initial heaps, Nim-sum, valid/invalid removal and terminal state.
- Browser tests cover removal and Hebrew/mobile rendering.
- Evidence: 2026-12-31 validator passed with 74 games, unit suite 361/361 passed, E2E 150/150 passed.
