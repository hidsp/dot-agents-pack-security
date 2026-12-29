# Security pack for dot-agents

[![CLI on npm](https://img.shields.io/npm/v/dot-agents-cli?label=CLI)](https://www.npmjs.com/package/dot-agents-cli)
[![CI](https://img.shields.io/github/actions/workflow/status/hidsp/dot-agents-pack-security/ci.yml?branch=main&label=CI)](https://github.com/hidsp/dot-agents-pack-security/actions/workflows/ci.yml)
[![License MIT](https://img.shields.io/badge/license-MIT-2864b0)](LICENSE)

Use your coding agent to review a pull request for gaps in [authorization and CI permissions](rules/security-hardening.md) or [secret handling](rules/no-secret-leaks.md). The [audit skill](skills/security-audit.md) asks the agent to cite the affected lines, explain the impact and propose a regression test.

![Install the security pack, locate its rules and Claude Code audit command, then check for drift.](assets/terminal.gif)

<details>
<summary>Install the pack and check the audit command · Copy commands</summary>

Start in an empty project with the [dot-agents CLI](https://github.com/hidsp/dot-agents#quickstart) installed. Review the [rules](rules) and [audit skill](skills/security-audit.md) before installation. The team preset enables skills.

```sh
dot-agents init --preset team --target claude
dot-agents install github:hidsp/dot-agents-pack-security
ls -1 .agents/rules
ls .claude/commands/vendor-security-audit.md
dot-agents diff
```

In Claude Code, run `/vendor-security-audit` to review your changes. The final diff checks whether the generated files are up to date.

</details>

The pack adds review instructions to [dot-agents](https://github.com/hidsp/dot-agents). Installation leaves the optional Semgrep server disabled.

## Install

Review the rules first. In a clean, initialized project with [dot-agents 1.4.2](https://github.com/hidsp/dot-agents#quickstart), run

```sh
dot-agents install github:hidsp/dot-agents-pack-security
```

For a new project run `dot-agents init` first and review the proposed imports. Installation syncs active targets. Review the diff and commit the vendored Markdown, config, lock and generated files together. Use `dot-agents update --frozen` to verify locked revisions or `dot-agents update` to refresh all packs.

## Run a review

Use `/vendor-security-audit` in Claude Code with skills enabled. Cursor, Roo Code and Google Antigravity also receive the skill. Other clients can follow `.agents/skills/vendor-security-audit.md`. For example, ask the agent to review a proposed account export against the two rules, check cross-tenant denial with synthetic data, and report findings with file locations, fixes and missing tests.

- [Hardening](rules/security-hardening.md) covers trust boundaries and least privilege.
- [Secret handling](rules/no-secret-leaks.md) covers storage, logging and incident response.
- [Audit skill](skills/security-audit.md) defines scope, evidence and reporting.
- [Semgrep template](mcp/semgrep-template.toml) is mirrored in root config.toml because the installer reads server definitions there. It ships disabled. Review permissions, network behavior and your installed Semgrep version's `semgrep mcp --help` before opting in. Enable the server in the consumer config, enable global MCP if needed and run `dot-agents sync`.

## Verify changes

Use Node.js 24 and run `npm ci` followed by `npm run check`. The [pinned MCP server](vendor/README.md) lets the tests check the installed project through a read-only MCP session. CLI 1.4.2 exposes schema validation through parseConfig and validateConfig in its SDK. Vitest simulates GitHub responses using local files, runs the actual installer and frozen update, checks doctor and diff, then confirms drift fails. CI also compiles a disposable consumer in .verify for the upstream Action. Keep the pack at the root since a committed .agents directory would take precedence.

## dot-agents Ecosystem

[![MCP on npm](https://img.shields.io/npm/v/dot-agents-mcp?label=MCP)](https://www.npmjs.com/package/dot-agents-mcp)
[![CLI in HOL Registry](https://img.shields.io/badge/HOL_Registry-CLI-1a7f64)](https://hol.org/registry/plugins)
[![MCP on Glama](https://img.shields.io/badge/Glama-MCP-6750a4)](https://glama.ai/mcp/servers/@hidsp/dot-agents-mcp)

| Project | Role |
| --- | --- |
| [dot-agents](https://github.com/hidsp/dot-agents) | CLI and TypeScript SDK for rules, skills, profiles and MCP configuration |
| [dot-agents-mcp](https://github.com/hidsp/dot-agents-mcp) | Companion MCP server for inspection, previews and repairs over stdio |
| [dot-agents-starter-fullstack](https://github.com/hidsp/dot-agents-starter-fullstack) | Next.js and TypeScript starter with project rules and CI checks |
| [dot-agents-pack-security](https://github.com/hidsp/dot-agents-pack-security) | Installable security rules, audit skill and disabled scanner template |

**CLI 1.4.2** supports 12 agents. The companion server is **dot-agents-mcp 0.2.2**.

| Agent | Target | Rule file |
| --- | --- | --- |
| Claude Code | `claude` | `CLAUDE.md` |
| OpenAI Codex CLI | `codex` | `AGENTS.md` |
| Cursor | `cursor` | `.cursor/rules/dot-agents.mdc` |
| Windsurf | `windsurf` | `.windsurfrules` |
| Cline | `cline` | `.clinerules` |
| GitHub Copilot | `copilot` | `.github/copilot-instructions.md` |
| Google Antigravity | `antigravity` | `.agent/rules/dot-agents.md` |
| Aider | `aider` | `CONVENTIONS.md` |
| Roo Code | `roo` | `.roo/rules/dot-agents.md` |
| Continue | `continue` | `.continue/rules/dot-agents.md` |
| Zed AI | `zed` | `.rules` |
| Amazon Q Developer | `amazonq` | `.amazonq/rules/dot-agents.md` |

[CLI commands](https://github.com/hidsp/dot-agents#cli-reference) include `init`, `sync`, `status`, `diff`, `doctor --fix`, `install <source>`, `update`, `profile list`, `profile create <name>`, `add mcp <name> --command <cmd>` and `completion <shell>`. Use `--profile <name>` with `sync`, `status`, `diff` or `doctor`. The last three also support `--json`.

MIT licensed. Report sensitive issues privately and omit secret values.
