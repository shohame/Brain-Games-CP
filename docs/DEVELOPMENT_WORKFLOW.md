# Sequential execution workflow

## 0. Determine intent
A request to continue activates all stages, including ordinary game completion commits and pushes. Explicit stop, bounded game count, analysis-only tasks, and safety/permission gates override the loop. No routine per-game confirmation is needed. No parallel development or delegation.

## 1. Preflight and recovery
Read AGENTS.md and required docs. Follow GIT_HANDOFF.md, including safe repository inspection, fetch and fast-forward where applicable. Re-read status/cat/log after synchronization. Inspect working files and history before interpreting status. If they disagree, reconcile from actual code/tests and Git, never blindly reset or trust stale counts. Finish a committed-but-unpushed verified milestone first. Resume a known incomplete game on the current worktree; do not treat unfamiliar dirty files as agent-owned. Stop on unresolved ownership/conflicts, missing writable remote or other blockers.

## 2. Bootstrap (once)
If the project has only the specification, implement the bootstrap acceptance criteria in PROJECT_SPEC.md. If bootstrap is partly developed, recover and complete it. If it is done, verify its tests and interfaces; do not recreate it. Update PROJECT_STATUS and DEVELOPMENT_LOG, then commit `chore: bootstrap static puzzle arcade` and push/verify before the first game. When upgrading v1, follow MIGRATION.md.

## 3. Select work
Finish the current in-progress/blocked game first if the blocker is resolved; otherwise select earliest pending catalog ID. Do not silently skip a blocker. Only reorder/defer if owner explicitly approves or a documented dependency requires it; record rationale and resumption point. Use the stable existing slug/path. Mark the catalog entry and current game in PROJECT_STATUS as in_progress locally. Write the per-game SPEC from GAME_TEMPLATE before implementation. Set a concrete next action and update after meaningful steps.

## 4. Implement
Implement rules, playable page, localized instructions/UI, accessibility, settings/state, difficulty/modes where appropriate, meaningful victory/loss/draw feedback, original fallback graphics, optional asset request file, pure rule tests and browser tests. No fake UI, copied levels or placeholders. Keep the game out of the release registry until it passes. Avoid speculative changes beyond the current game. For an interface change, update shared contract and test previously complete games.

## 5. Test and review
Run the commands from TESTING.md and record actual results. Inspect the actual page in desktop/mobile and test real inputs; test both languages and missing optional artwork. Fix regressions and failing edge cases. If a required tool is missing, attempt documented local setup within permission. If still unavailable, mark blocked/in_progress (not complete) and stop with next action. No false passes.

## 6. Completion transaction
A game may be called complete only if all these are true:
- Full rules/variants documented, actual game playable, meaningful modes, responsive bilingual UI and accessibility.
- Rule, integration, validator and browser checks passed.
- Fallback artwork works; prompt file contains standalone requests when improved art is useful (else documented N/A).
- Correct complete registry record present; run `npm run build:catalog` to update the root index.html. Confirm the new card/link and completed-game count, verify the previous cards still work, and test navigation from the homepage to the new game.
- Catalog and status counts agree; current cleared and next ID computed.
- SPEC records exact test commands/results and limitations; append one development log record with date, ID and outcome. No future push result or own commit hash in this same commit.
- Final validators and regression tests run against the actual staged code/doc snapshot; if a gate fails, revert the candidate completion labels to in_progress or blocked, remove its premature registry entry, regenerate index.html, preserve the work, and fix before committing.

Stage only milestone-owned changes, explicitly including games.json, the updated root index.html, the game files and the updated progress documents. Confirm the actual staged index.html diff includes the game link. Commit once using `feat(game-NNN): add <slug>`. Do not include another game or unrelated user work. Follow Git handoff instructions to push and verify the commit. If push fails, preserve local complete milestone, report precisely and do not begin another. Status=complete means tested and ready in that working/committed tree, not proof of publishing or deployment.

## 7. Repeat or stop
After verified remote update, check configured deployment status and the live homepage when accessible. Report unavailable or pending deployment separately; do not claim live availability until verified. Proceed directly to the next game unless a real deployment/CI failure requires repair. Stop at user count, full catalog, unresolved blocker, safety/approval requirement, explicit user stop or session/quota limit. For a planned interruption follow GIT_HANDOFF.md; for a hard cutoff, preserve existing files and reconcile next session. Summarize game(s), actual tests, actual commit/push state, next ID and blockers. No empty commits just to fill quota and no unnecessary filler tasks.
