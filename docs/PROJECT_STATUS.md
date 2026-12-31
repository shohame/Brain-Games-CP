# Project status

> Initial seed for a fresh project. Do not overwrite this file in a live repository. See MIGRATION.md.

- Specification version: 2.1
- Phase: bootstrap
- Bootstrap: complete
- Catalog entries: 120
- Completed games: 0
- In-progress games: 0
- Blocked games: 0
- Pending games: 120
- Current game: none
- Next action: commit/push bootstrap, then verify remote and begin game 001.
- Next game after bootstrap: 001 (tic-tac-toe)
- Last test run: 2026-12-31 - validator passed, 1 unit test passed, 2 E2E tests passed
- Optional artwork backlog: none yet (not a release blocker)
- Unresolved blockers: none for bootstrap; deployment status pending verification after push
- Deployment: workflow configured; live deployment not yet verified

## Current work
- ID: none
- Phase/steps completed: none
- Files under work: none (bootstrap milestone ready to commit)
- Remaining steps: commit and push bootstrap
- Test evidence: validator passed; unit 1/1 passed; E2E 2/2 passed
- Resume action: commit/push bootstrap, verify remote, then implement game 001.

## State definitions
Catalog status values: pending, in_progress, blocked, complete. Complete means implementation, documentation and acceptance tests passed in this tree, not necessarily pushed or deployed. At most one in-progress or blocked game at a time. Counts and next ID must match GAME_CATALOG.md, and complete IDs must match games.json and the generated root index.html once the registry exists. Mark blocked only for a concrete unresolved blocker and include a resolution action. No implicit skips.

## Update policy
Update the current work checkpoint after meaningful stages locally. Update counts, current game and next action within every completion commit, together with catalog, games.json, generated root index.html and DEVELOPMENT_LOG. Keep this file short; historical evidence belongs in per-game SPEC and DEVELOPMENT_LOG. Use ISO dates on actual log entries. Do not record speculative remote success or the hash of the commit containing this file. Derive remote state from Git on start/resume. Optional polished artwork never blocks a game.
