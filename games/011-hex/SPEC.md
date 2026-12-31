# Hex

## Identity
- ID: 011
- Slug: hex
- Category: Board strategy
- English title/description: Hex / Connect opposite sides with your stones.
- Hebrew title/description: הקס / חברו צלעות מנוגדות באמצעות האבנים שלכם.
- Status: complete
- Scope: original generic 11x11 Hex board.

## Rules
Red connects the left and right sides; Blue connects the top and bottom. Players alternate placing stones on empty hex cells. The first to create a connected path wins. A full board is not a draw because Hex has no draw for valid play.

## Engine
State board, turn, outcome, winner.
Functions createInitialState, getLegalActions, applyAction, evaluateState, chooseComputerMove.

## Evidence
- 2026-12-31: focused rules 5/5 and browser 2/2 passed.
