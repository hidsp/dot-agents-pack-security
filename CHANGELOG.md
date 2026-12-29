# Changelog

## [0.1.2] - 2026-12-29

- Pin the CLI 1.4.2 and MCP 0.2.2 release archives and verify generated files with the matching Action.

## [0.1.1] - 2026-12-29

- Update pinned release archives to CLI 1.4.0 and MCP 0.2.0, with verified SHA-512 digests.
- Verify against the 1.4.0 Action and document Cursor skill generation.

## Historical CLI 1.3.0 compatibility

- Exercise installation, frozen updates and drift detection across all 12 targets. Verify skill outputs for Claude Code, Google Antigravity and Roo Code. Keep the Semgrep template disabled by default.
- Pin the CLI and the MCP 0.1.0 companion build with integrity checks. Run drift checks with `hidsp/dot-agents@v1.3.0`.
