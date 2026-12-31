# Nine Men's Morris

## Identity
- ID: 009
- Slug: nine-mens-morris
- Category: Board strategy
- English title/description: Nine Men's Morris / Form mills and remove opposing pieces.
- Hebrew title/description: תשעה גברים / צרו שלשות והסירו אבנים יריבות.
- Status: in_progress
- Scope: original generic 24-point implementation of placement, movement and capture.

## Rules
Each player has nine pieces. Players alternate placing pieces during the placement phase. A player who forms a mill removes one opponent piece not already in a mill, if one is available. After both players place all nine pieces, players move pieces to adjacent connected points. A player with only three pieces may fly to any empty point. Captures and wins are terminal when the opponent has fewer than three pieces or no legal move.

## Engine
State fields: board, turn, unplaced, phase, removeRequired.
Actions are objects `{type:"place",to}` or `{type:"move",from,to}` or `{type:"remove",from}`.
Signatures:
- `createInitialState()`
- `getLegalActions(state)`
- `getMills(state,piece)`
- `applyAction(state,action)`
- `evaluateState(state)`
- `chooseComputerMove(state,difficulty,random)`

## Interface
24-point board with CSS lines and point buttons, English/Hebrew controls, local/computer mode, restart and status. The action flow is select then target for movement.

## Artwork
CSS/DOM board and pieces provide fallback graphics. N/A asset prompt.

## Evidence
- 2026-12-31: focused rules 5/5 and browser 2/2 passed.
