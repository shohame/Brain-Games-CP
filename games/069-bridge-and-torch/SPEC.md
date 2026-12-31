# Bridge and Torch

## Identity
- ID: 069
- Slug: bridge-and-torch
- Category: Math and deduction
- English title/description: Bridge and Torch / Cross a bridge with at most two people and one torch while minimizing time.
- Hebrew title/description: גשר ופנס / עברו גשר עם שני אנשים לכל היותר ופנס אחד תוך מינימום זמן.
- Status: in_progress
- Scope: original generic four-person fixed crossing fixture.

## Rules
- Four people require 1, 2, 5 and 10 minutes.
- At most two people may cross together.
- A torch is required for every crossing.
- Crossing time is the slower person in the pair.
- The unique minimum travel time for the fixed fixture is 17 minutes.

## Engine
- State is `{left, right, torch, elapsed}`.
- `getLegalActions(state)` returns pair crossings left-to-right and single/pair crossings right-to-left.
- `applyAction(state, ids)` validates and computes elapsed time.

## Acceptance
- Unit tests cover initial actions, crossing time, single-person returns, the 17-minute solution and invalid people.
- Browser tests cover the 17-minute solution and Hebrew/mobile rendering.
- Evidence: 2026-12-31 validator passed with 69 games, unit suite 330/330 passed, E2E 140/140 passed.

## Interface
- Domino-style labeled people, cross controls and elapsed-time status.
- Bilingual English/Hebrew interface and RTL support.
