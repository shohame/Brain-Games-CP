# Chess

## Identity
- ID: 006
- Slug: chess
- Category: Board strategy
- English title/description: Chess / Use standard chess movement and checkmate.
- Hebrew title/description: שחמט / השתמשו במהלכי שחמט סטנדרטיים ובמט.
- Status: complete
- Scope: original generic 8x8 implementation. No copied commercial board or branding.
- Variant: standard chess rules with castling, en passant and queen/rook/bishop/knight promotion.

## Rules and objective
White moves first. Pieces use standard movement. A move may not leave its own king in check. Pawns move forward, capture diagonally and promote at the back rank. Castling requires a clear rank, an unmoved king/rook and a king not currently or transitorily in check. En passant is available only on the immediately following move.

The objective is checkmate; stalemate is a draw. A win is also recorded if the opponent has no legal move and is in check.

## Engine
State includes board, turn, castling rights, en-passant target and terminal outcome.

Signatures:
- `createInitialState()` returns the standard board.
- `getLegalActions(state)` returns `{from,to,promotion,castle,ep}` actions.
- `applyAction(state, action)` validates and applies an action.
- `evaluateState(state)` returns `{outcome,winner}`.
- `chooseComputerMove(state, difficulty, random)` returns a legal action or `null`.

The engine is DOM-independent and filters pinned, checked and castling-invalid moves.

## Interface
The standalone page provides an 8x8 semantic board, local/computer modes, difficulty, restart and English/Hebrew controls. Logical coordinates remain row-major.

## Artwork
CSS/DOM pieces provide the fallback. No external image is required. `assets/prompts/006-chess.md` documents N/A optional artwork.

## Acceptance tests
- Initial board contains all standard pieces.
- Pawn, knight, bishop, rook, queen and king movement.
- Pinned and checked states reject illegal moves.
- Castling, en passant and promotion work.
- Checkmate and stalemate terminate play.
- Browser tests cover a representative opening move, restart and Hebrew/mobile layout.

## Evidence and handoff
- 2026-12-31 completion evidence:
- `node --test games/006-chess/tests/rules.test.js` passed 5/5.
- `npm run validate` passed with 6 complete registry entries.
- `npm test` passed 33/33 tests.
- `npm run test:e2e` passed 14/14 browser tests, including an opening move and Hebrew/mobile.
- The root catalog link and Chess gameplay were verified in Chromium.
