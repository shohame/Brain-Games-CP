# Cryptarithm

## Identity
- ID: 065
- Slug: cryptarithm
- Category: Math and deduction
- English title/description: Cryptarithm / Assign distinct digits to letters in a numeric equation.
- Hebrew title/description: קריפטאריתמטיקה / שייכו ספרות שונות לאותיות במשוואה חשבונית.
- Status: complete
- Scope: original generic `SEND + MORE = MONEY` fixture.

## Rules
- Assign each letter a distinct digit.
- S and M cannot be zero.
- All letters must have a value.
- The fixture wins with mapping S=9, E=5, N=6, D=7, M=1, O=0, R=8, Y=2.

## Engine
- `validateSolution(mapping)` checks distinct digits, leading zeros and arithmetic equality.
- `applyAttempt` transitions to win or retains play.

## Interface
- Eight labeled letter inputs, submit and restart controls.
- Bilingual English/Hebrew interface and RTL support.

## Acceptance
- Unit tests cover initial letters, the known solution, missing/duplicate digits, leading zeros and balance.
- Browser tests cover solving SEND + MORE = MONEY and Hebrew/mobile rendering.
- Evidence: 2026-12-31 validator passed with 65 games, unit suite 306/306 passed, E2E 132/132 passed.
