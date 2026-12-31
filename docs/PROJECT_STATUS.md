# Project status

> Initial seed for a fresh project. Do not overwrite this file in a live repository. See MIGRATION.md.

- Specification version: 2.1
- Phase: game
- Bootstrap: complete
- Catalog entries: 120
- Completed games: 2
- In-progress games: 0
- Blocked games: 0
- Pending games: 118
- Current game: none
- Next action: implement game 003 (tower-of-hanoi).
- Next game after bootstrap: 003 (tower-of-hanoi)
- Last test run: 2026-12-31 - game 002 validator passed, unit tests passed and 6 E2E tests passed
- Optional artwork backlog: none yet (not a release blocker)
- Unresolved blockers: GitHub Pages is not enabled/configured for GitHub Actions
- Deployment: workflow ran and failed configure-pages with HTTP 404; live deployment not verified

## Current work
- ID: 002
- Phase/steps completed: game 002 implementation, tests, registry and documentation complete
- Files under work: none (game 002 milestone ready to commit)
- Remaining steps: stage milestone-owned files, commit and push, verify remote, then implement game 003
- Test evidence: validator passed; unit 13/13 passed; E2E 6/6 passed
- Resume action: commit and push game 002, verify the remote, then implement Tower of Hanoi.

## State definitions
Catalog status values: pending, in_progress, blocked, complete. Complete means implementation, documentation and acceptance tests passed in this tree, not necessarily pushed or deployed. At most one in-progress or blocked game at a time. Counts and next ID must match GAME_CATALOG.md, and complete IDs must match games.json and the generated root index.html once the registry exists. Mark blocked only for a concrete unresolved blocker and include a resolution action. No implicit skips.

## Update policy
Update the current work checkpoint after meaningful stages locally. Update counts, current game and next action within every completion commit, together with catalog, games.json, generated root index.html and DEVELOPMENT_LOG. Keep this file short; historical evidence belongs in per-game SPEC and DEVELOPMENT_LOG. Use ISO dates on actual log entries. Do not record speculative remote success or the hash of the commit containing this file. Derive remote state from Git on start/resume. Optional polished artwork never blocks a game.
