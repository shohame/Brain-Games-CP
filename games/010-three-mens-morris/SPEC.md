# Three Men's Morris

## Identity
- ID: 010
- Slug: three-mens-morris
- Category: Board strategy
- English title/description: Three Men's Morris / Place three stones and align three in a row.
- Hebrew title/description: שלושה גברים / הניחו שלושה אבנים וצרו רצף של שלושה.
- Status: in_progress

## Rules
Black starts. Each player places three stones on the 3x3 board. After placement, players move one stone to an adjacent empty point. The first player to align three stones in a row, column or diagonal wins.

## Engine
State fields board, turn, unplaced, outcome, winner.
Signatures: `createInitialState`, `getLegalActions`, `applyAction`, `evaluateState`, `chooseComputerMove`.

## Evidence
- 2026-12-31: focused rules 5/5 and browser 2/2 passed.
