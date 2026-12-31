# Checkers

## Identity
- ID: 005
- Slug: checkers
- Category: Board strategy
- English title/description: Checkers / Capture opposing pieces and promote men to kings.
- Hebrew title/description: דמקה / לכדו את כלי היריב וקדמו חיילים למלכים.
- Status: complete
- Scope: original generic 8x8 American-style checkers implementation. No copied commercial board or branding.
- Variant: mandatory captures, kings may move and capture backward, and a capture move ends or continues until no further capture is available.

## Rules and objective
Black starts on the top of the board and Red starts on the bottom. Pieces move diagonally forward on dark squares. Men move one step and capture forward only. Kings move and capture in all diagonal directions. Captures are mandatory; a player with captures must use a capture and may choose among available captures. A jump continues immediately until no further capture is available.

The objective is to capture every opposing piece or leave the opponent without a legal move. A captured piece is removed. Men reaching the opposite back row are promoted to kings.

## Engine
State: `{board: (null|"b"|"r"|"B"|"R")[], turn:"b"|"r", continuedFrom:null|number, outcome:null|"win"|"draw", winner:null|"b"|"r"}`

Signatures:
- `createInitialState()` returns the initial 8x8 state.
- `getLegalActions(state)` returns `{from,to,capture,jumped}` actions.
- `applyAction(state, action)` returns a new state or throws for illegal moves.
- `evaluateState(state)` returns `{outcome,winner}`.
- `chooseComputerMove(state, difficulty, random)` returns a legal action or `null`.

The engine is DOM-independent and never mutates input. Hard AI uses bounded minimax.

## Interface
The page provides an 8x8 semantic board, local/computer modes, easy/medium/hard AI, restart and English/Hebrew controls. Dark squares contain pieces; keyboard and pointer controls use logical row-major indices.

## Artwork
CSS/DOM pieces provide the fallback. No external image is required. `assets/prompts/005-checkers.md` documents N/A optional artwork.

## Acceptance tests
- Initial setup has 12 pieces per side on dark squares.
- Men move forward only and occupied/invalid squares reject moves.
- Captures remove a jumped piece and are mandatory.
- Captures continue until no further jump.
- Kings move and capture backward.
- Promotion occurs at the opposite back row.
- No pieces or no legal moves ends the game.
- Browser tests cover a local move, capture, restart, language and mobile layout.

## Evidence and handoff
- 2026-12-31 completion evidence:
- `node --test games/005-checkers/tests/rules.test.js` passed 5/5.
- `npm run validate` passed with 5 complete registry entries.
- `npm test` passed 28/28 tests.
- `npm run test:e2e` passed 12/12 browser tests, including local move, restart and Hebrew/mobile.
- The root catalog link and Checkers gameplay were verified in Chromium.
