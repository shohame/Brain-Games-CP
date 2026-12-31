# Brain Games 100+ | Universal agent instructions

Specification version: 2.1. Applies to every coding agent, regardless of model, vendor, IDE, or session. This is the canonical entry point. Tool-specific adapters must only point here.

## Start or resume
- A user request such as "Continue the project.", "Continue", or "המשך בפרויקט" authorizes the sequential development workflow below, including game-specific commits and ordinary pushes to the configured project branch when permitted. Follow a more limited or different explicit user request instead; never treat an unrelated question as authorization to edit or push.
- Read `docs/PROJECT_SPEC.md`, `docs/DEVELOPMENT_WORKFLOW.md`, `docs/PROJECT_STATUS.md`, `docs/GAME_CATALOG.md`, `docs/TESTING.md`, `docs/GAME_TEMPLATE.md`, `docs/ASSET_GUIDELINES.md`, `docs/DECISIONS.md` and the current game SPEC, if present. Read `docs/GIT_HANDOFF.md` before changing Git state. Consult `docs/AGENT_COMPATIBILITY.md` only for tool setup and `docs/MIGRATION.md` if upgrading an existing repository.
- Inspect the real repository, worktree, current branch, remotes, upstream and latest commits. Reconcile with the status files; do not assume a fresh project. Sync safely as documented. Recover interrupted or unpushed work before starting another game.
- If bootstrap is not implemented, complete and test it first; commit and push it separately. If it already exists, verify rather than recreate it.
- Finish the current in-progress game, otherwise select the lowest pending ID. Implement one complete game at a time. Write/update its SPEC.md; implement logic, UI (English and Hebrew), fallback graphics, asset prompt files where useful, tests and registry entry.
- Run the documented completion gates. Record real results. Update games.json, regenerate the root index.html (including the new playable game link and completed count), verify the homepage and all previously completed games, and update the catalog, project status and development log. Include all these changes in the same game completion commit. Commit and push, then verify the remote contains that commit. Only then move on to the next game.
- Keep working sequentially until the catalog is complete, the user requests a stop/limit, a real blocker occurs or the agent reaches a session/quota/tool limit. Do not pause for routine decisions or approval after each game. Respect tool approvals, branch protection and all provider limits. Never create meaningless tasks to waste tokens or circumvent limits.
- The owner operates one coding agent at a time. Do not delegate work to other agents or open parallel writers. If another writer or a divergent branch is detected, stop with a precise recovery recommendation.
- Only the repository and actual Git state are durable shared memory; never depend on a particular agent's private chat history, local memories or provider-specific tools. Persist decisions, test evidence and a clear next action.
- If interrupted, preserve all existing files. For a planned handoff follow the checkpoint policy. A hard cutoff may leave work local only; the next agent must recover that work and must not claim it is already on GitHub.

## Invariants
- Static, modular, accessible, bilingual site; no required backend, account, paid API, CDN, generated artwork, provider SDK or proprietary editor.
- One standalone HTML entry point per game. Extend the registry and regenerate the root index.html from it after every completed game; do not manually maintain a second list of game cards. Game logic must be independently testable.
- Original implementation and artwork of generic classic mechanics; no cloned commercial levels, layouts, branding, artwork or music. No third-party media without verified permission.
- English identifiers, comments and project documentation; user UI fully translatable to Hebrew/English. Class-private member names use an underscore where conventional; prefer small well-defined modules.
- Never delete or overwrite unrelated user work, secrets, credentials, existing games or another agent's WIP. Never force-push, reset hard, clean untracked files, amend published commits, disable security protections, or silently change the deployment target.
- Record changes to shared contracts in docs/DECISIONS.md with migration and regression tests. Prefer backwards-compatible additions.
- Report genuine blockers with exact next action, never fabricated test/push/deployment results.
