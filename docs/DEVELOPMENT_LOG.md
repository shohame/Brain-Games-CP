# Development log

Append one entry per completed milestone or explicit WIP checkpoint. The actual commit history is authoritative for hashes, order and remote state. No entry implies a push or deployment unless verified separately. Never invent test results.

| Date (ISO) | Milestone | Action / result | Test evidence | Next action |
|---|---|---|---|---|
| 2026-12-30 | Specification v2.0 | Agent-agnostic seed prepared; no site implemented | Specification package validation only | Bootstrap on the intended repo |
| 2026-12-31 | Specification v2.1 | Require root index.html regeneration, navigation tests and commit after each game | Specification package validation only; no site implemented | Bootstrap generator or migrate existing homepage safely |
| 2026-12-31 | Bootstrap | Static bilingual shell, catalog generator/validator, shared storage/i18n, unit/E2E tests, CI and Pages workflows completed | `npm run validate` passed with 0 complete games; `npm test` passed 1/1; `npm run test:e2e` passed 2/2 | Commit and push bootstrap, then implement game 001 |
| 2026-12-31 | Game 001 | Added and published Tic Tac Toe with local and computer modes | `npm run validate` passed; `npm test` passed 7/7 including 6 game/shared tests; `npm run test:e2e` passed 4/4 including local win/restart and Hebrew/mobile | Commit and push game 001, then implement game 002 |
| 2026-12-31 | CI/deployment follow-up | Fixed CI runner portability and identified Pages enablement as an external blocker | Local gates passed; CI run 53001600116 passed validate/unit/E2E on ubuntu-24.04; Pages configure-pages failed HTTP 404 | Owner enables Pages for Actions, verify live deployment, then resume game 002 |
| 2026-12-31 | Game 002 | Added and published Four in a Row with gravity, local/computer modes and three AI levels | `npm run validate` passed with 2 games; `npm test` passed 13/13; `npm run test:e2e` passed 6/6 including local win/restart and Hebrew/mobile | Commit and push game 002, then implement game 003 |
| 2026-12-31 | Game 003 | Added and published Tower of Hanoi with 3-8 disks, undo, hint and optimal move counts | `npm run validate` passed with 3 games; `npm test` passed 18/18; `npm run test:e2e` passed 8/8 including seven-move solution and Hebrew/mobile | Commit and push game 003, then implement game 004 |
| 2026-12-31 | Game 004 | Added and published Wolf Sheep and Carrot with safe crossings, BFS hints and undo | `npm run validate` passed with 4 games; `npm test` passed 23/23; `npm run test:e2e` passed 10/10 including winning sequence and Hebrew/mobile | Commit and push game 004, then implement game 005 |
| 2026-12-31 | Game 005 | Added and published Checkers with mandatory captures, kings, promotion and computer play | `npm run validate` passed with 5 games; `npm test` passed 28/28; `npm run test:e2e` passed 12/12 including local move and Hebrew/mobile | Commit and push game 005, then implement game 006 |
| 2026-12-31 | Game 006 | Added and published Chess with legal movement, castling, en passant, promotion and checkmate | `npm run validate` passed with 6 games; `npm test` passed 33/33; `npm run test:e2e` passed 14/14 including opening move and Hebrew/mobile | Commit and push game 006, then implement game 007 |
| 2026-12-31 | Game 007 | Added and published Reversi with flanking flips, pass handling and computer modes | `npm run validate` passed with 7 games; `npm test` passed 37/37; `npm run test:e2e` passed 16/16 including local move and Hebrew/mobile | Commit and push game 007, then implement game 008 |

Use a concise row plus a link/path to the per-game SPEC for details. For a WIP checkpoint state clearly which tests were not run or failed. Do not overwrite history during migrations. Preserve existing records.
