# Wythoff Nim

## Identity
- ID: 075
- Slug: wythoff-nim
- Category: Math and deduction
- English title/description: Wythoff Nim / Remove from one heap or equally from both; last move wins.
- Hebrew title/description: נים של וויטוף / הסירו מערימה אחת או במידה שווה משתי הערימות; המהלך האחרון מנצח.
- Status: complete
- Scope: original generic fixed two-heap fixture.

## Rules
- Start with heaps 8 and 13.
- Remove any positive number from one heap, or remove the same positive number from both.
- The player taking the last counter wins.

## Engine
- `createInitialState` returns two heaps and player.
- `applyMove(state,mode,count)` validates row, column or diagonal moves.

## Acceptance
- Unit tests cover initial, both, first/second removal and terminal cases.
- Browser tests cover heap removal and Hebrew/mobile rendering.
- Evidence: 2026-12-31 validator passed with 75 games, unit suite 367/367 passed, E2E 152/152 passed.
