# Project status

> Initial seed for a fresh project. Do not overwrite this file in a live repository. See MIGRATION.md.

- Specification version: 2.1
- Phase: game
- Bootstrap: complete
- Catalog entries: 120
- Completed games: 37
- In-progress games: 0
- Blocked games: 0
- Pending games: 83
- Current game: none
- Next action: implement game 038 (heyawake).
- Next game after bootstrap: 038 (heyawake)
- Last test run: 2026-12-31 - game 037 validator passed, 182 unit tests passed and 76 E2E tests passed
- Last test run: 2026-12-31 - game 036 validator passed, 178 unit tests passed and 74 E2E tests passed
- Optional artwork backlog: none yet (not a release blocker)
- Unresolved blockers: GitHub Pages is not enabled/configured for GitHub Actions
- Deployment: workflow ran and failed configure-pages with HTTP 404; live deployment not verified

## Current work
- ID: 037
- Phase/steps completed: game 037 implementation, tests, registry and documentation complete
- Files under work: none (game 037 milestone ready to commit)
- Remaining steps: stage milestone-owned files, commit and push, verify remote, then implement game 038
- Test evidence: validator passed; unit 182/182 passed; E2E 76/76 passed
- Resume action: commit and push game 037, verify the remote, then implement Heyawake.

## State definitions
Catalog status values: pending, in_progress, blocked, complete. Complete means implementation, documentation and acceptance tests passed in this tree, not necessarily pushed or deployed. At most one in-progress or blocked game at a time. Counts and next ID must match GAME_CATALOG.md, and complete IDs must match games.json and the generated root index.html once the registry exists. Mark blocked only for a concrete unresolved blocker and include a resolution action. No implicit skips.

## Update policy
Update the current work checkpoint after meaningful stages locally. Update counts, current game and next action within every completion commit, together with catalog, games.json, generated root index.html and DEVELOPMENT_LOG. Keep this file short; historical evidence belongs in per-game SPEC and DEVELOPMENT_LOG. Use ISO dates on actual log entries. Do not record speculative remote success or the hash of the commit containing this file. Derive remote state from Git on start/resume. Optional polished artwork never blocks a game.
