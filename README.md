# Security pack for dot-agents

Add security review instructions to a project managed by [dot-agents](https://github.com/hidsp/dot-agents). The pack covers authorization, input validation, CI permissions, credential handling and evidence-based review. It does not run a scanner during installation.

## Install

Review the rules first. In a clean, initialized project with dot-agents 1.1.0 or later, run

```sh
npx dot-agents-cli install github:hidsp/dot-agents-pack-security
```

For a new project run `npx dot-agents-cli init` first and review the proposed imports. Installation syncs active targets. Review the diff and commit the vendored Markdown, config, lock and generated files together. Use `npx dot-agents-cli update --frozen` to verify locked revisions or `npx dot-agents-cli update` to refresh all packs.

## Run a review

Use `/vendor-security-audit` in Claude Code with skills enabled. Other clients can follow `.agents/skills/vendor-security-audit.md`. For example, ask the agent to review a proposed account export against the two rules, check cross-tenant denial with synthetic data, and report findings with file locations, fixes and missing tests.

- [Hardening](rules/security-hardening.md) covers trust boundaries and least privilege.
- [Secret handling](rules/no-secret-leaks.md) covers storage, logging and incident response.
- [Audit skill](skills/security-audit.md) defines scope, evidence and reporting.
- [Semgrep template](mcp/semgrep-template.toml) is mirrored in root config.toml because the installer reads server definitions there. It ships disabled. Review permissions, network behavior and your installed Semgrep version's `semgrep mcp --help` before opting in. Enable the server in the consumer config, enable global MCP if needed and run `npx dot-agents-cli sync`.

## Verify changes

Use Node.js 24 and run `npm ci` followed by `npm run check`. The [bundled MCP server](vendor/README.md) lets the tests check the installed project through a read-only MCP session. CLI 1.1.0 exposes schema validation through parseConfig and validateConfig in its SDK. Vitest simulates GitHub responses using local files, runs the actual installer and frozen update, checks doctor and diff, then confirms drift fails. CI also compiles a disposable consumer in .verify for the upstream Action. Keep the pack at the root since a committed .agents directory would take precedence.

MIT licensed. Report sensitive issues privately and omit secret values.
