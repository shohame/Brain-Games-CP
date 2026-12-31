# Bulls and Cows

## Identity
- ID: 062
- Slug: bulls-and-cows
- Category: Math and deduction
- English title/description: Bulls and Cows / Guess a four-digit distinct-digit number.
- Hebrew title/description: שוורים ופרות / נחשו מספר בן ארבע ספרות שונות.
- Status: complete
- Scope: original generic fixed-secret implementation.

## Rules
- The secret is the fixed distinct-digit number `1234`.
- A guess must contain exactly four decimal digits with no repetition.
- A bull is a digit in the exact position.
- A cow is a digit present in the secret but in a wrong position.
- Ten wrong guesses end the game in a draw; `1234` ends it immediately.

## Implementation
- `rules.js` is an independent pure module for feedback and state transitions.
- `game.js` provides submission, history, restart, bilingual UI and theme handling.
- `index.html` and `game.css` provide the standalone responsive page.

## Acceptance
- Unit tests cover initial state, all-bull, all-cow, duplicate rejection and winning state.
- Browser tests cover submitting the secret and English/Hebrew mobile rendering.
