# Target Numbers

## Identity
- ID: 064
- Slug: target-numbers
- Category: Math and deduction
- English title/description: Target Numbers / Combine a set of numbers with arithmetic to hit or approach the target.
- Hebrew title/description: מספרי יעד / חברו מספרים בפעולות חשבון כדי להגיע ליעד או להתקרב אליו.
- Status: complete
- Scope: original generic countdown-style arithmetic fixture.

## Rules
- Use a subset of the supplied numbers; each number may be used at most once.
- Allowed operations are +, -, *, / and parentheses.
- Hitting the target exactly wins.
- Division must be exact for intermediate countdown-style arithmetic; division by zero is invalid.
- Fixed fixture: numbers [100,25,10,5,3,1], target 462, solution `100*5-25-10-3`.

## Engine
- `evaluateExpression(expression)` validates syntax and arithmetic.
- `validateSolution(expression,numbers,target)` enforces at-most-one use and exact target.
- `applyAttempt` records win or retains play.

## Acceptance
- Unit tests cover initial numbers, the known solution, unavailable and duplicate numbers, wrong targets and winning attempts.
- Browser tests cover exact target submission, hint, Hebrew and mobile rendering.
- Evidence: 2026-12-31 validator passed with 64 games, unit suite 299/299 passed, E2E 130/130 passed.

## Interface
- Standalone responsive HTML page with expression input, submit, hint and restart.
- Bilingual English/Hebrew interface and RTL support.
- CSS/DOM typography provides the complete fallback presentation.
