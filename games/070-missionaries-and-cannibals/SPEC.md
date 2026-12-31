# Missionaries and Cannibals

## Identity
- ID: 070
- Slug: missionaries-and-cannibals
- Category: Math and deduction
- English title/description: Missionaries and Cannibals / Ferry three missionaries and three cannibals safely across a river.
- Hebrew title/description: מיסיונרים וקניבלים / העבירו בבטחה שלושה מיסיונרים ושלושה קניבלים מעבר לנהר.
- Status: complete
- Scope: original generic classic river-crossing fixture.

## Rules
- Three missionaries and three cannibals start on the left.
- The boat carries one or two people.
- On either bank, cannibals never outnumber missionaries when missionaries are present.
- The boat must contain at least one person.
- The fixed puzzle is solved when all six people are on the right.

## Engine
- State is `{mLeft,cLeft,mRight,cRight,boat}`.
- `getLegalActions(state)` returns safe one/two-person moves.
- `applyAction(state,m,c)` validates and computes the next state.

## Acceptance
- Unit tests cover initial, safe banks, legal actions, invalid loads and a verified known solution.
- Browser tests cover a complete crossing and Hebrew/mobile rendering.
- Evidence: 2026-12-31 validator passed with 70 games, unit suite 336/336 passed, E2E 142/142 passed.
