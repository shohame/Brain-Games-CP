# Reversi

## Identity
- ID: 007
- Slug: reversi
- Category: Board strategy
- English title/description: Reversi / Place discs to flank and turn opposing lines.
- Hebrew title/description: רבסי / הניחו דיסקים כדי לכתר ולהפוך שורות יריב.
- Status: complete

## Rules
Black starts with four center discs. A move places a disc on an empty square and flips every contiguous opposing line bracketed by the new disc and another friendly disc. A player with no legal move passes. The game ends on a full board or when neither player can move; the majority of discs wins.

## Engine
State: `{board, turn:"b"|"w", outcome:null|"win"|"draw", winner:null|"b"|"w"}`
Functions: `createInitialState`, `getLegalActions`, `applyAction`, `evaluateState`, `chooseComputerMove`.

## Interface
8x8 responsive board, local/computer modes, difficulty, restart, bilingual UI and fallback graphics.

## Evidence
- 2026-12-31: focused rules 4/4 and browser 2/2 passed.
