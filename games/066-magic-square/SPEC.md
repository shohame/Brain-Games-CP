# Magic Square

## Identity
- ID: 066
- Slug: magic-square
- Category: Math and deduction
- English title/description: Magic Square / Place distinct numbers so every row, column and main diagonal has equal sum.
- Hebrew title/description: ריבוע קסם / שיבצו מספרים שונים כך שכל שורה, עמודה ואלכסון ראשי שווים.
- Status: complete
- Scope: original generic 3x3 fixed magic-square fixture.

## Rules
- Use digits 1 through 9 exactly once.
- Every row, column and both main diagonals must sum to 15.
- The unique canonical fixture solution is Lo Shu: 8 1 6 / 3 5 7 / 4 9 2.

## Engine
- `validateSolution(values)` checks nine entries, exact distinct 1–9 set and every sum.
- `applyAttempt` transitions to win or records invalid feedback.

## Acceptance
- Unit tests cover initial state, a valid Lo Shu square and missing, duplicate, row, column and win cases.
- Browser tests cover completing the square and Hebrew/mobile rendering.
- Evidence: 2026-12-31 validator passed with 66 games, unit suite 313/313 passed, E2E 134/134 passed.
