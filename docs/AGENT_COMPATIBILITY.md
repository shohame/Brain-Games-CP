# Agent compatibility

The project is agent-agnostic: plain Markdown, Git, HTML/CSS/JS, Node and standard browser tests. Adapters are discovery mechanisms only. No proprietary workflow, tool API, mandatory agent skill or model name occurs in the application or in the canonical workflow.

| Tool | Instruction discovery | Included file / action |
|---|---|---|
| GitHub Copilot (agent mode) | Repository-wide custom instructions; AGENTS.md supported in relevant agent surfaces | .github/copilot-instructions.md points to AGENTS.md |
| Google Antigravity (IDE/CLI) | Root AGENTS.md is an always-active workspace rule | AGENTS.md directly; no duplicate .agents/rules file necessary |
| OpenAI Codex | Hierarchical AGENTS.md instructions | AGENTS.md directly |
| Claude Code | CLAUDE.md import; AGENTS.md discovery may vary by version/configuration | CLAUDE.md imports @AGENTS.md |
| Gemini CLI | GEMINI.md project context | GEMINI.md directs agent to AGENTS.md |
| Any other coding agent | Automatic discovery if supported, otherwise explicit reading | Set repository instructions to read AGENTS.md |

## Setup and limitations
Use a coding mode with filesystem, terminal, browser test and Git access. Use one project worktree/branch workflow at a time. Cloud agents may work on a separate branch or through a PR rather than being able to push directly; follow the actual Git provider permissions and do not assume branch protection can be bypassed. If required, stop at the PR gate; the owner merges and refreshes before continuing. Never enable a blanket approval bypass.

If the agent does not load pointers, verify instructions in its context/settings and tell it to read root AGENTS.md. No provider guarantees a permanent continuous task, automatic renewal or full quota consumption. Use the tool only for productive development within its ordinary limits.

## Sources for discovery (documentation checked 2026-12-30)
- GitHub: https://docs.github.com/en/copilot/how-tos/copilot-in-your-ide/customize-copilot/configure-custom-instructions/add-repository-instructions-in-your-ide
- Antigravity: https://antigravity.google/docs/rules/ (root AGENTS.md always active; optional scoped `.agents/rules/` rules; older installations may differ).
- Codex: https://developers.openai.com/cookbook/examples/codex/codex_prompting_guide
- Claude Code: https://code.claude.com/docs/en/memory (CLAUDE.md and imports; behavior depends on version).
- Gemini CLI: https://geminicli.com/docs/cli/gemini-md/

These references concern instruction discovery, not guaranteed execution or tested integration. The package does not itself run these tools. Adapter changes must keep the same canonical AGENTS.md and must never contain an independent workflow.
