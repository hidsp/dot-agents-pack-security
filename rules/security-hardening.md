# Enforce trust boundaries

- Map each changed entry point to its caller, protected resource and side effects. Authenticate at the server boundary. Check tenant, object and operation permissions on every read and write. Deny by default.
- Parse untrusted data against an explicit schema. Reject unknown privileged fields. Bound payload size, nesting, pagination and processing time before expensive work.
- Use parameter binding for database values and allowlists for dynamic identifiers. Pass subprocess arguments as an array with the shell disabled. Encode output for its rendering context.
- Protect cookie-authenticated changes against cross-site requests. Set Secure, HttpOnly and an appropriate SameSite policy. Never mutate state on GET.
- Give CI jobs the minimum permissions required. Keep untrusted contributions isolated from release credentials.
- Add a negative test using a second synthetic tenant. Check both the response and unchanged storage. Document any residual risk and the owner of the fix.
