# Project status

> Initial seed for a fresh project. Do not overwrite this file in a live repository. See MIGRATION.md.

- Specification version: 2.1
- Phase: game
- Bootstrap: complete
- Catalog entries: 120
- Completed games: 34
- In-progress games: 0
- Blocked games: 0
- Pending games: 87
- Current game: none
- Pending games: 86
- Current game: none
- Next action: implement game 035 (masyu).
- Next game after bootstrap: 035 (masyu)
- Last test run: 2026-12-31 - game 034 validator passed, 169 unit tests passed and 70 E2E tests passed
- Last test run: 2026-12-31 - game 033 validator passed, 164 unit tests passed and 68 E2E tests passed
- Last test run: 2026-12-31 - game 032 validator passed, 159 unit tests passed and 66 E2E tests passed
- Last test run: 2026-12-31 - game 031 validator passed, 154 unit tests passed and 64 E2E tests passed
- Optional artwork backlog: none yet (not a release blocker)
- Unresolved blockers: GitHub Pages is not enabled/configured for GitHub Actions
- Deployment: workflow ran and failed configure-pages with HTTP 404; live deployment not verified

## Current work
- ID: 034
- Phase/steps completed: game 034 implementation, tests, registry and documentation complete
- Files under work: none (game 034 milestone ready to commit)
- Remaining steps: stage milestone-owned files, commit and push, verify remote, then implement game 035
- Test evidence: validator passed; unit 169/169 passed; E2E 70/70 passed
- Resume action: commit and push game 034, verify the remote, then implement Masyu.

## State definitions
Catalog status values: pending, in_progress, blocked, complete. Complete means implementation, documentation and acceptance tests passed in this tree, not necessarily pushed or deployed. At most one in-progress or blocked game at a time. Counts and next ID must match GAME_CATALOG.md, and complete IDs must match games.json and the generated root index.html once the registry exists. Mark blocked only for a concrete unresolved blocker and include a resolution action. No implicit skips.

## Update policy
Update the current work checkpoint after meaningful stages locally. Update counts, current game and next action within every completion commit, together with catalog, games.json, generated root index.html and DEVELOPMENT_LOG. Keep this file short; historical evidence belongs in per-game SPEC and DEVELOPMENT_LOG. Use ISO dates on actual log entries. Do not record speculative remote success or the hash of the commit containing this file. Derive remote state from Git on start/resume. Optional polished artwork never blocks a game.
