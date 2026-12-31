# Per-game SPEC.md template

Copy into games/NNN-slug/SPEC.md. Replace placeholders before completion; write N/A with rationale where appropriate.

## Identity
- ID, slug, category, English and Hebrew titles/descriptions.
- Implementation status and design scope. Source of rule knowledge (if researched), variant and originality notes.

## Rules and objective
- Explain goal, setup, board/objects, turn order, all legal/illegal actions.
- End conditions (win/loss/draw), scoring, hints/undo, edge cases (including no moves).
- Examples of intended behavior. Avoid proprietary curated levels.

## Engine
- State schema, function signatures, constraints and invariants, deterministic seed.
- Move validation, state transitions, terminal evaluation, AI legality/strength, computation budget.
- Solvability/uniqueness method when relevant. Restart/timer cancellation.
- Persistence schema/version and malformed/blocked storage handling.

## Interface
- Page path and layout. Controls, keyboard and touch equivalents, responsive breakpoints, localization keys (English/Hebrew), RTL-safe geometry, accessible labels, focus and contrast.
- Modes/difficulty; each control must work, explain exclusions.

## Artwork
- Functional CSS/SVG/DOM/Canvas fallback independent of premium art.
- Prompt file path, planned exact assets and provenance; rationale if N/A.
- Expected behavior with missing or corrupt images.

## Acceptance tests
- Concrete initial/edge/terminal test vectors (inputs and expected outcomes).
- Generate/solve seeded puzzles and test invalid states/moves as relevant.
- Browser scenarios: meaningful interaction, outcome, restart, language, mobile, keyboard, art/storage fallback.
- Exact commands actually run, date, status/results, known limitations.
- Registry entry, generated root index.html visibly includes this game and all previous complete games, link navigation and count tested; catalog and status consistency check.

## Evidence and handoff
- Actual completed work and any required remaining action.
- Optional art backlog separate from game completion.
