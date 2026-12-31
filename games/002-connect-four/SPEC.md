# Four in a Row

## Identity
- ID: 002
- Slug: connect-four
- Category: Board strategy
- English title/description: Four in a Row / Drop discs and align four before your opponent.
- Hebrew title/description: ארבע בשורה / הפילו דיסקים וצרו רצף של ארבעה לפני היריב.
- Status: complete
- Scope: original generic 7x6 board implementation. No copied branding or artwork.
- Source: standard public-domain Four in a Row rules.

## Rules and objective
Red moves first. Each player chooses a column; the disc falls to the lowest empty row. The first player to align four discs horizontally, vertically or diagonally wins. A full board with no winner is a draw.

Legal actions are integer column indices from 0 through 6. A full column is illegal. No further action is accepted after win or draw.

Modes are two local players or player vs computer. Computer moves for Yellow.
Difficulty controls AI behavior:
- Easy: random legal column.
- Medium: take an immediate win, block an immediate Red win, otherwise random.
- Hard: bounded minimax search with legal-move ordering.

Restart clears the board and cancels pending AI timers.

## Engine
State: `{board: ("R"|"Y"|null)[], turn: "R"|"Y", outcome: null|"win"|"draw", winner: null|"R"|"Y"}`
The board is row-major, with row 0 at the top.

Signatures:
- `createInitialState()` returns a fresh 42-cell empty state.
- `getLegalActions(state)` returns column indices with at least one empty row.
- `applyAction(state, column)` returns a new state or throws `RangeError`/`Error` for illegal moves.
- `evaluateState(state)` returns `{outcome, winner}`.
- `chooseComputerMove(state, difficulty, random)` returns a legal column or `null`.

The engine never mutates input. Hard AI uses a bounded depth search and always returns a legal move.

## Interface
The standalone page provides a 7-column by 6-row semantic button grid, local/computer modes, difficulty for computer play, restart, localized rules/status and English/Hebrew controls. Logical columns remain left-to-right; row-major indices are independent of language.

## Artwork
CSS/DOM discs provide the fallback. No external image is required. `assets/prompts/002-connect-four.md` documents N/A optional artwork.

## Acceptance tests
- Initial state is empty and Red starts.
- Discs fall to the lowest empty row.
- Full columns reject moves.
- Horizontal, vertical and both diagonal win directions pass.
- A full board without a winner is a draw.
- Terminal states reject further moves.
- Easy/medium/hard AI moves are legal.
- Medium AI takes wins and blocks immediate wins.
- Browser tests cover local win, full-column rejection, restart, language and mobile layout.

## Evidence and handoff
- 2026-12-31 completion evidence:
- `node --test games/002-connect-four/tests/rules.test.js` passed 6/6.
- `npm run validate` passed with 2 complete registry entries.
- `npm test` passed 13/13 tests.
- `npm run test:e2e` passed 6/6 browser tests, including local win/restart and Hebrew/mobile.
- The root catalog link and Four in a Row gameplay are verified in Chromium.
