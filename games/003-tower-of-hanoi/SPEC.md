# Tower of Hanoi

## Identity
- ID: 003
- Slug: tower-of-hanoi
- Category: Board strategy
- English title/description: Tower of Hanoi / Move the full stack to the right peg in the fewest moves.
- Hebrew title/description: מגדלי האנוי / העבירו את כל הערימה לעמודה הימנית במספר המהלכים הקטן ביותר.
- Status: complete
- Scope: original generic 3-peg implementation with 3-8 selectable disks. No copied branding or artwork.
- Source: standard public-domain Tower of Hanoi rules.

## Rules and objective
The starting peg contains disks of sizes 1 through N, with size 1 at the top and size N at the bottom. Move one top disk at a time. A disk may only be placed on an empty peg or on a larger disk. The objective is to place the full ordered stack on peg 2, with size N at the bottom.

The UI offers 3-8 disks. A move counter tracks moves. Minimum moves for N disks are `2^N - 1`. Illegal moves are rejected with feedback. Restart creates the initial layout for the selected disk count.

## Engine
State: `{pegs: number[][], diskCount: number, moves: number, outcome: null|"win", winner: "player"|null}`
Each peg array is bottom-to-top.

Signatures:
- `createInitialState(diskCount = 3)` returns the initial state.
- `getLegalActions(state)` returns `{from, to}` objects for every top-disk move.
- `applyAction(state, from, to)` returns a new state or throws `RangeError`/`Error` for illegal moves.
- `evaluateState(state)` returns `{outcome, winner}`.
- `getMinimumMoves(diskCount)` returns `2^diskCount - 1`.
- `getHintMove(state)` returns a shortest next move or `null`.

The engine never mutates input. A BFS hint search is bounded to the finite 3^diskCount configurations and 3-8 disk practical UI limit.

## Interface
The standalone page has three peg areas and stacked disk DOM elements. Pointer/touch and keyboard users select a peg, then select the destination. A disk selector offers 3-8 disks. Restart and Undo are functional; Hint supplies the next shortest move. Status and rules are localized.

## Artwork
CSS/DOM pegs and disks provide the fallback. No external image is required. `assets/prompts/003-tower-of-hanoi.md` documents N/A optional artwork.

## Acceptance tests
- Initial states contain disks 1-N on peg 0 in order.
- Moving the top disk succeeds.
- Larger-on-smaller and moves from empty pegs are rejected.
- The goal on peg 2 ends the game.
- Minimum move counts are `2^N - 1`.
- A 3-disk seven-move solution reaches the goal.
- Hint returns a legal shortest next move.
- Undo restores the previous state.
- Browser tests cover a representative move sequence, illegal move feedback, reset, disk count, language and mobile layout.

## Evidence and handoff
- 2026-12-31 completion evidence:
- `node --test games/003-tower-of-hanoi/tests/rules.test.js` passed 5/5.
- `npm run validate` passed with 3 complete registry entries.
- `npm test` passed 18/18 tests.
- `npm run test:e2e` passed 8/8 browser tests, including the seven-move solution, hint, restart and Hebrew/mobile.
- The root catalog link and Tower of Hanoi gameplay were verified in Chromium.
