# Protect credentials throughout their lifetime

- Read credentials from a runtime secret store or injected environment. Fail closed when required values are absent. Commit only placeholders in example files.
- Keep secrets out of browser bundles, prompts, MCP arguments, URLs, fixtures and snapshots. Treat public build-time variables as published data.
- Log an allowlist of event fields. Omit headers, cookies, request bodies and raw exception payloads. Test redaction with a unique synthetic marker in nested data and error paths.
- If a credential appears exposed, stop copying it. Report only the location and credential type through the private incident channel. Ask the owner to revoke or rotate it, inspect access logs and purge affected artifacts. Coordinate history cleanup separately.
