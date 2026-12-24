# Frontend Architecture

## Status

**Not implemented in this repository.** No Next.js package, frontend source tree, build configuration, or browser auth flow is present. The following records the agreed boundary and requirements; it is not a detailed UI design.

## Agreed boundary

- Next.js is a separate application from FastAPI.
- The browser/Next.js frontend calls FastAPI directly.
- FastAPI owns authentication and authorization. The frontend may present auth and sharing workflows, but it is not an authorization authority.
- Access JWTs are short-lived and held in browser memory.
- Refresh tokens are sent/stored through HTTP-only secure cookies and are not readable by client JavaScript.

## Proposed frontend responsibilities

- Present public registration and sign-in flows.
- Present KB and document workflows once their API contracts and permissions are implemented.
- Attach the in-memory access token to protected API calls; handle access-token expiry through the refresh flow and clear in-memory auth on logout/session expiry.
- Treat API authorization responses as authoritative and avoid displaying data the API did not return.

These behaviors require implementation. Exact state-management library, routing, UI components, error UX, refresh concurrency handling, and deployment topology are open.

## Browser/API integration questions

Direct browser-to-FastAPI calls require an agreed production origin and CORS policy. Because refresh uses a cookie while the access token is explicit, define cookie `SameSite`, `Secure`, path/domain, CSRF protection for cookie-authenticated endpoints, and credentialed CORS behavior together. Those details are not specified yet. See [ADR-002](../decisions/ADR-002-authentication-and-sessions.md).
