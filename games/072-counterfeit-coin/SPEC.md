# Counterfeit Coin

## Identity
- ID: 072
- Slug: counterfeit-coin
- Category: Math and deduction
- English title/description: Counterfeit Coin / Locate the odd coin with balance-scale comparisons.
- Hebrew title/description: מטבע מזויף / איתרו את המטבע השונה באמצעות השוואות מאזניים.
- Status: complete
- Scope: original generic 12-coin fixture with one heavier or lighter unknown coin.

## Rules
- Twelve coins are available.
- Exactly one coin differs in weight.
- Each weighing may place coins on left and right pans.
- The heavier/lighter outcome is shown without revealing the coin.
- The fixed puzzle identifies coin 7 as heavier.

## Engine
- `weigh(left,right,counterfeit,direction)` returns left/right/balance.
- `isGuessCorrect(coin, counterCoin, direction)` validates the fixed answer.

## Acceptance
- Unit tests cover 12 coins, balance outcomes, heavier/lighter sides and correct/wrong guesses.
- Browser tests cover weighing and guessing coin 7, plus Hebrew/mobile rendering.
- Evidence: 2026-12-31 validator passed with 72 games, unit suite 349/349 passed, E2E 146/146 passed.
