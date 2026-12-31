# Architecture decisions

Durable cross-agent decisions are recorded here, not solely in chat or private tool memory. New entries contain ISO date, context, decision, rationale, alternatives, compatibility impact and tests/migration. Preserve accepted decisions; supersede explicitly rather than silently rewriting them.

| ID | Status | Decision |
|---|---|---|
| ADR-001 | accepted | Static HTML/CSS/ES modules, no backend or mandatory build/runtime service. GitHub Pages-compatible paths. |
| ADR-002 | accepted | One directory and HTML entry point per game; registry-based discovery, stable IDs. |
| ADR-003 | accepted | Canonical instructions in AGENTS.md; thin provider-specific adapters, no provider-specific runtime. |
| ADR-004 | accepted | Hebrew/English, accessible responsive UI, shared design tokens and safe versioned localStorage. |
| ADR-005 | accepted | Functional graphics independent of optional image-generator output; original assets and portable prompt files. |
| ADR-006 | accepted | Node/Playwright development tests, actual test results required, automated CI. |
| ADR-007 | accepted | Single writer, separate game completion commit, verified push before next game. Git and repo state persist handoff. |
| ADR-008 | accepted | Catalog tracks planned games; games.json tracks complete entries only. Actual push/deploy verified outside registry. |
| ADR-009 | accepted | Planned WIP checkpoint only on explicit authorization and safe branch; abrupt cutoff may remain local. |
| ADR-010 | accepted | After each completed game, regenerate the root index.html catalog section from games.json, including playable links and completed count. Commit both together after consistency and navigation tests. This preserves one metadata source and static browsing without runtime generation. |
