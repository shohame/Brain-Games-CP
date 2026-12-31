# Git synchronization and sequential handoff

## Durable state and one-writer rule
Only one coding agent may modify this project at any time. The owner must finish or stop the previous agent before another starts. Do not start parallel subagents, competing worktrees or concurrent sessions. A Markdown status field is not a distributed lock. For a different device, successful remote synchronization is the handoff boundary. For the same local checkout, uncommitted files may also be visible; still inspect and preserve them.

## Startup checks
1. Confirm the intended repository root and branch (not a detached HEAD): `git rev-parse --show-toplevel`, `git status --short --branch`, `git branch -vv`, `git remote -v`, `git log -5 --oneline`.
2. Resolve actual configured remote and upstream, never guess `main` or push to an arbitrary remote. On a fresh repository with no commits/upstream, owner must have selected the remote/target branch and granted access. If missing, report setup required; do not create an unrelated repo. Do not print URLs containing credentials in logs.
3. Fetch the intended remote (`git fetch <remote>`) if available. Examine `git rev-list --left-right --count HEAD...@{upstream}` when upstream exists. Use the real upstream ref; commands are illustrative and must substitute verified names.
4. Equal: continue. Behind only: with clean worktree, fast-forward (`git merge --ff-only @{upstream}`) and re-read docs. Ahead only: identify all local commits; verify they are authorized project milestones, check tests and push them before new work. If unrelated or unknown commits, stop. Diverged/conflict: stop and request explicit resolution; never auto-rebase conflicting work or force-push.
5. Dirty worktree: inspect staged/unstaged/untracked files and current status. Recover known agent-owned WIP in place if safe and upstream has not advanced. Never stash, delete, reset, auto-merge or overwrite unknown user changes without permission. If remote is ahead while dirty, stop and explain safe transfer/resolution. A Git operation failure is not evidence the repository is empty.

## Ordinary commit and push
Review `git diff`, `git diff --cached`, and tests. Stage explicit milestone paths, not blind `git add .` in a dirty checkout. Every game completion commit must include the regenerated root index.html and games.json along with the game and status docs. Preserve credentials and unrelated files. Use one completion commit per game; bootstrap, approved documentation migration, artwork-only batch and optional handoff checkpoints are separate. Do not amend published history.
- Commit messages: `feat(game-001): add tic-tac-toe`, `chore: bootstrap static puzzle arcade`, `docs: migrate agent instructions`, `assets(game-004): add reviewed artwork`.
- Push `git push` only if the configured upstream/push target is verified as intended; otherwise use an explicit authorized remote and branch mapping. First push may use `git push -u <remote> <branch>` only when destination is confirmed and allowed.
- After success, fetch the remote branch and verify the completion commit is reachable from the actual remote branch, e.g. `git merge-base --is-ancestor <local-commit> <verified-remote-tracking-ref>`. Verify the ref corresponds to the remote (a successful fetch or ls-remote plus known ancestry). If verification fails or another writer appears, stop; do not assume push success. A remote ahead unexpectedly is a concurrency signal; reconcile before editing again.
- If push is rejected, retain commit. Do not start another game. Stop on credentials, non-fast-forward, branch protection or approval requirements. If the environment uses PRs, push to the authorized topic branch, create/update PR if permission exists, then report pending merge; no new game until the intended shared branch contains that commit and owner has authorized continuation. Never bypass provider policy.
- Local complete, pushed, merged and deployed are separate concepts. Git history and actual remote refs determine push/merge; CI and Pages status determine deployed. No self-referential commit hashes, speculative push status or post-push status-only commit just to record the same push. The next session can discover actual Git state.

## Planned handoff
On "Prepare a handoff and stop" or a bounded run, prefer to finish the current game if time/permissions allow and commit/push it, then stop. If a game cannot finish:
- Update PROJECT_STATUS current ID, phase, completed steps, pending steps, files, tests (including failures/not run), exact restart action and blocker; keep it in_progress/blocked, not complete.
- Save game SPEC and WIP locally. Do not expose incomplete game in games.json or root index.html; regenerate the homepage if a provisional entry was removed. Preserve all previously released games.
- If owner explicitly requests a remote WIP checkpoint (e.g. "Prepare a handoff and push the safe WIP checkpoint"), only checkpoint clearly owned files after checking no secret, no broken existing game, and registry/previous-game regression checks pass; record incomplete tests honestly. Commit `wip(game-NNN): checkpoint for handoff` and push/verify on authorized branch. This is not the completion commit; resume later and complete in a normal separate commit. If baseline CI/deployment would fail, keep WIP local or request an authorized non-deployment branch; do not push broken work to the shared deployment branch.
- If no remote checkpoint is authorized or possible, explain that a different-machine agent cannot access local-only files. Switch in same checkout or have owner safely transfer them first.

## Unexpected cutoff or crash
If an agent is killed, quotas end, the editor crashes, or session closes before a final update, its local changes may not have reached GitHub. Next agent inspects working tree, original game spec, catalog, status, log and local commits, reconciles incomplete work based on evidence and resumes. On a different machine only already-pushed content is guaranteed available. Never promise perfect recovery from an abrupt cutoff.

## Handoff summary
Report actual branch (no credential URLs), last verified commit/remote outcome, complete count, current/next game, test results, any unreleased local WIP and next action. Durable status and code remain the source of truth; summary alone is not sufficient.
