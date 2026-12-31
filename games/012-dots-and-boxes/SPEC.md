# Dots and Boxes

## Identity
- ID: 012
- Slug: dots-and-boxes
- Category: Board strategy
- English title/description: Dots and Boxes / Draw edges and complete the most boxes.
- Hebrew title/description: נקודות וריבועים / סרטטו קווים והשיגו את מרבית הריבועים.
- Status: in_progress
- Scope: original generic 4x4-dot implementation.

## Rules
Players alternate drawing one horizontal or vertical edge. A completed box belongs to the player who closes it and grants another turn. The player owning the most boxes at the end wins.

## Engine
State has h/v edge arrays, owners, turn, outcome, winner.
Functions createInitialState, getLegalActions, applyAction, evaluateState, chooseComputerMove.

## Evidence
- 2026-12-31: focused rules 5/5 and browser 2/2 passed.
