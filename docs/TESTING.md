# Testing and release gates

## Bootstrap commands
Use Node's standard test runner or a documented lightweight dev-only equivalent, with pinned Playwright dev dependencies and lockfile. Set a supported Node version and provide cross-platform npm scripts:
- `npm ci` (reproducible install after bootstrap)
- `npx playwright install chromium` (dev browser setup; CI install OS dependencies if needed)
- `npm run serve` (static HTTP server with documented local URL and configurable host/port; avoid file://)
- `npm run build:catalog` (deterministically regenerate only root index.html catalog markup from games.json)
- `npm run validate` (registry/catalog/status, generated index.html exact consistency and count, schema, safe relative paths, existing files, duplicate IDs/slugs and required localization/spec/tests)
- `npm test` (pure game rules and shared utilities)
- `npm run test:e2e` (browser suite; start server automatically or document exact setup)

Document exact versions and successful commands in README after bootstrap. CI on pushes/PRs runs validation, unit and E2E tests. Keep Pages deployment separate and gated by required tests. Avoid a dependency on a particular vendor's agent browser APIs; optional visual inspection may use any available standard browser.

## Every game
- Test initial state, legal/illegal actions, turn ownership, all endings and restart. Confirm terminal state disallows invalid further actions. AI always makes legal moves and cannot race stale state. Test deterministic seeded puzzle generation and solvability (and uniqueness when promised).
- Test actual playing in browser, not only loading: meaningful actions, expected state transitions, representative win/loss/draw if relevant. Cover invalid input and reset, keyboard/pointer/touch, UI updates and local persistence.
- After every game, regenerate and inspect root index.html; verify exactly one card per complete registry ID, correct visible count, zero incomplete entries, working relative links, and new card navigation to actual gameplay. Check every previous complete game stays linked. With JavaScript disabled, ensure links remain navigable. CI validates regeneration is idempotent and rejects a stale committed index.html.
- Open direct game URL and via home; verify both languages, filter/search, theme, mobile viewport (e.g. 375x667), desktop, 200% zoom or equivalent, focus order and reduced motion. Missing optional media and blocked/malformed storage must not break gameplay.
- Capture console errors and request failures for required files. No external connections required. Verify both root and repository subpath static serving. Intentional optional missing artwork may use a tested graceful error handler; it is not a broken required asset.
- Run all existing game regressions, not merely the new game. Keep time bounded using deterministic fixtures; do not skip failures for convenience.
- Inspect responsive rendering visually in a browser where possible; do not claim visual review if not performed. Verify labels, board alignment and overlap. If an essential check cannot run, mark blocked until it can.

## First four baseline vectors
001 Tic Tac Toe: empty board; alternating X/O; occupied square rejected; 3 in row/column/diagonal wins; full drawn board does not win; AI uses legal moves, restart cancels stale AI.
002 Four in a Row: 7 columns by 6 rows, gravity; reject full column; four horizontal, vertical, both diagonal directions; draw only on full board without winner.
003 Tower of Hanoi: three pegs, 3-8 disks selectable (UI practical max), move only top disk, reject larger-on-smaller, goal all disks ordered on target, minimum for n disks is 2^n - 1; n=3 known seven-move solution.
004 Wolf/Sheep/Carrot: boat carries farmer plus at most one item; cannot leave wolf/sheep or sheep/carrot alone unsupervised. Valid path (S sheep, W wolf, C carrot, F farmer; arrows start-to-end): F+S ->, F <-, F+W ->, F+S <-, F+C ->, F <-, F+S ->. Validate that invalid states/actions cannot yield a false win and BFS solver can prove solvability. Allow feedback on illegal choices; consistent reset.

## Completion evidence
Record each real test command, pass/fail/not run and concise output (test counts/errors where available) in SPEC and a summary in DEVELOPMENT_LOG. Check all final staged files. Do not use "tests passed" as a placeholder. Completion cannot precede required test passes. A safe WIP checkpoint uses the documented baseline regression gate but is not game completion.
