# Twenty Four Game

## Identity
- ID: 063
- Slug: twenty-four
- Category: Math and deduction
- English title/description: Twenty Four Game / Combine four numbers with arithmetic to reach exactly 24.
- Hebrew title/description: משחק עשרים וארבע / חברו ארבעה מספרים בפעולות חשבון כדי להגיע בדיוק ל-24.
- Status: complete
- Scope: original generic arithmetic expression puzzle with fixed, validated starting numbers.

## Rules
- Use each supplied number exactly once.
- Only +, -, *, / and parentheses are allowed.
- The expression must evaluate to exactly 24.
- Division by zero is invalid.
- A fixed puzzle fixture is provided: [3,3,8,8], with valid solution `(8/(3-8/3))`.

## Engine
- `evaluateExpression(expression)` validates supported syntax and returns 24 or throws.
- `validateSolution(expression, numbers, target)` verifies exact numeric-token multiset, balanced arithmetic and target equality.
- No back-end, timers or generated content are required.

## Interface
- One standalone HTML entry point with an expression input, submit, hint and restart controls.
- Bilingual English/Hebrew labels and RTL support.
- CSS fallback provides the numeric board without optional images.

## Acceptance
- Unit tests cover valid arithmetic, exact usage, invalid symbols, duplicate/missing numbers and division by zero.
- Browser tests cover a representative solved expression, hint, Hebrew and mobile rendering.
- Evidence: 2026-12-31 validator passed with 63 games, unit suite 292/292 passed, E2E 128/128 passed.
