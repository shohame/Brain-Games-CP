# Wolf Sheep and Carrot

## Identity
- ID: 004
- Slug: river-crossing
- Category: Board strategy
- English title/description: Wolf Sheep and Carrot / Ferry everyone across without leaving a dangerous pair alone.
- Hebrew title/description: הזאב הכבש והגזר / העבירו את כולם לצד השני בלי להשאיר זוג מסוכן לבד.
- Status: complete
- Scope: original generic river-crossing implementation. No copied commercial artwork or levels.
- Source: standard public-domain river-crossing logic puzzle.

## Rules and objective
The farmer, wolf, sheep and carrot start on the left bank. The boat can carry the farmer and at most one item. A dangerous pair is wolf/sheep or sheep/carrot; it may not be left alone without the farmer on a bank.
The objective is for all four entities to reach the right bank.

The known valid three-disk sequence is irrelevant; the valid crossing sequence is:
farmer+sheep to right, farmer alone to left, farmer+wolf to right, farmer+sheep to left,
farmer+carrot to right, farmer alone to left, farmer+sheep to right.

## Engine
State: `{farmer:"left"|"right", wolf:Side, sheep:Side, carrot:Side, boatSide:Side, outcome:null|"win", winner:"player"|null}`

Signatures:
- `createInitialState()` returns all entities on left.
- `getLegalActions(state)` returns `"wolf"|"sheep"|"carrot"|null` cargo choices that are on the boat side.
- `applyAction(state, cargo)` moves farmer and optional cargo, rejecting illegal or unsafe crossings.
- `evaluateState(state)` returns `{outcome,winner}`.
- `getHintMove(state)` returns the next cargo move from a BFS shortest solution.

The engine never mutates input. Unsafe states are rejected rather than producing a false win.

## Interface
The standalone page shows the river, left/right banks, four labeled pieces and a cargo selector plus Cross River control. A restart control restores the initial state. Hint shows a shortest legal next cargo. Undo restores the previous state.

## Artwork
CSS/DOM pieces provide the fallback. No external image is required. `assets/prompts/004-river-crossing.md` documents N/A optional artwork.

## Acceptance tests
- Initial state places every entity on the left and boat on the left.
- Cargo must be at the boat side and only one item may travel.
- The documented seven-crossing sequence wins.
- Wolf/sheep and sheep/carrot unsafe states are rejected.
- The return route is legal.
- BFS proves the initial state has a solution.
- Browser tests cover the winning sequence, illegal cargo feedback, reset, language and mobile layout.

## Evidence and handoff
- 2026-12-31 completion evidence:
- `node --test games/004-river-crossing/tests/rules.test.js` passed 5/5.
- `npm run validate` passed with 4 complete registry entries.
- `npm test` passed 23/23 tests.
- `npm run test:e2e` passed 10/10 browser tests, including the winning sequence, unsafe feedback, hint and Hebrew/mobile.
- The root catalog link and river-crossing gameplay were verified in Chromium.
