# Tic Tac Toe

## Identity
- ID: 001
- Slug: tic-tac-toe
- Category: Board strategy
- English title/description: Tic Tac Toe / Align three matching symbols in a row, column or diagonal.
- Hebrew title/description: איקס עיגול / סדרו שלושה סמלים תואמים בשורה, עמודה או אלכסון.
- Status: complete
- Scope: original generic 3x3 implementation. No copied branding or artwork.
- Source: standard public-domain rules.

## Rules and objective
X moves first. Players alternate placing X or O in an empty 3x3 square. The first player to align three symbols horizontally, vertically or diagonally wins. A full board with no winner is a draw.

Legal actions are integer cell indices from 0 through 8. An occupied cell is illegal. No further action is accepted after win or draw.

Modes are two local players or player vs computer. Computer moves for O. Difficulty controls AI behavior:
- Easy: random legal move.
- Medium: block an immediate player win, take an immediate win, otherwise random.
- Hard: minimax optimal play.

Restart creates a new state and cancels pending AI timers.

## Engine
State: `{board: (null|"X"|"O")[], turn: "X"|"O", outcome: null|"win"|"draw", winner: null|"X"|"O"}`.

Signatures:
- `createInitialState()` returns a fresh initial state.
- `getLegalActions(state)` returns unused indices when no terminal outcome exists.
- `applyAction(state, index)` returns a new state or throws `RangeError`/`Error` for illegal moves.
- `evaluateState(state)` returns `{outcome, winner}`.
- `chooseComputerMove(state, difficulty, random)` returns a legal index or `null`.

The engine never mutates input. Board and turn transitions are deterministic. Hard AI uses minimax with a bounded 9-cell search and never returns an illegal action.

## Interface
The page provides a 3x3 semantic button grid, two-player and computer modes, easy/medium/hard difficulty for computer play, restart, localized rules/status and English/Hebrew controls. It uses logical row-major indices independent of RTL. Focus and 44px targets are preserved.

## Artwork
CSS/DOM pieces provide the fallback. No external image is required. A N/A prompt is provided at `assets/prompts/001-tic-tac-toe.md`.

## Acceptance tests
- Initial state is empty and X starts.
- X/O alternates and occupied moves throw.
- Win examples include rows, columns and diagonals.
- Full board without winner is draw.
- Terminal states reject further moves.
- Restart returns to initial state.
- Easy/medium/hard AI always chooses legal moves.
- Hard AI never loses from a state reachable in this game.
- Browser tests cover local move, outcome, restart, language and mobile layout.

## Evidence and handoff
- 2026-12-31 completion evidence:
- `npm run validate` passed with 1 complete registry entry.
- `npm test` passed 7/7 tests.
- `npm run test:e2e` passed 4/4 browser tests.
- The root catalog link and Tic Tac Toe local/AI gameplay were verified in Chromium.
