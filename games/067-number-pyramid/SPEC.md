# Number Pyramid

## Identity
- ID: 067
- Slug: number-pyramid
- Category: Math and deduction
- English title/description: Number Pyramid / Fill a pyramid so each upper value is the sum of its two adjacent lower values.
- Hebrew title/description: פירמידת מספרים / מלאו פירמידה כך שכל ערך עליון הוא סכום שני הערכים התחתונים הסמוכים.
- Status: complete
- Scope: original generic 4-bottom-cell fixed fixture.

## Rules
- The bottom row is fixed: 3, 4, 5.
- Enter the three missing values: 7, 9 and 16.
- Each upper value must equal the sum of the two adjacent lower values.

## Engine
- `validateSolution(values)` checks the three middle-row values and top value against fixed bottom row.
- `applyAttempt` transitions to win or records invalid feedback.

## Acceptance
- Unit tests cover initial state, a valid 3-4-5 pyramid, missing, middle, top and winning cases.
- Browser tests cover completing the pyramid and Hebrew/mobile rendering.
- Evidence: 2026-12-31 validator passed with 67 games, unit suite 319/319 passed, E2E 136/136 passed.
