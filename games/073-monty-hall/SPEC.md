# Monty Hall Simulator

## Identity
- ID: 073
- Slug: monty-hall
- Category: Math and deduction
- English title/description: Monty Hall Simulator / Choose a door, observe a valid reveal and keep or switch.
- Hebrew title/description: סימולטור מונטי הול / בחרו דלת, ראו חשיפה חוקית והחליטו להישאר או להחליף.
- Status: complete
- Scope: original generic 3-door repeated-trial simulator.

## Rules
- Three doors hide one prize and two goats.
- The player chooses a door.
- The host reveals a goat behind a different, unchosen door.
- The player may keep or switch to the remaining closed door.
- Switching wins on a fixed/random prize 2/3 of the time over repeated trials.

## Acceptance
- Unit tests cover initial state, valid reveals, keep/switch outcomes and invalid doors.
- Browser tests cover a complete round and Hebrew/mobile rendering.
- Evidence: 2026-12-31 validator passed with 73 games, unit suite 355/355 passed, E2E 148/148 passed.
