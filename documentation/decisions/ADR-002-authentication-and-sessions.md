# ADR-002: Authentication and Sessions

- **Status:** Accepted architectural direction (provided by project owner); implementation absent.
- **Date:** 2026-12-24

## Context

The repository currently has no users, authentication middleware, authorization checks, PostgreSQL adapter, or session endpoints. The product supports public registration and multiple simultaneous sessions per user.

## Decision

1. FastAPI owns authentication and authorization.
2. Use short-lived JWT access tokens and opaque refresh tokens.
3. Keep access tokens in browser memory.
4. Store refresh tokens in HTTP-only secure cookies.
5. Rotate refresh tokens and store their hashes in PostgreSQL.
6. Support multiple active sessions per user.
7. Support public user registration.

## Consequences

- FastAPI must validate access JWTs on protected routes and authenticate before authorization decisions.
- Refresh-token hashes/session state must be persisted and updated atomically enough to prevent reuse after rotation; replay response and race handling need explicit design.
- Refresh credentials must be scoped to individual sessions so a user can list/revoke sessions without invalidating unrelated sessions, subject to final API design.
- Browser-to-FastAPI cookie behavior requires a coordinated CORS, SameSite, Secure, path/domain, and CSRF policy.
- Password policy, password hashing, JWT claims/algorithm, signing key management/rotation, token lifetime values, and revocation semantics are not supplied here and must be decided before production implementation.

## Not decided

- Access-token lifetime, refresh-token lifetime/idle expiration, and maximum session lifetime.
- Session listing/revocation requirements and endpoint shapes.
- Whether refresh rotation reuse revokes one session or all sessions for the user.
- CSRF protection mechanism and cookie attributes for development/production.
- Email verification, password reset, account recovery, and registration abuse controls.
- JWT issuer/audience/claims, signing algorithm, key storage, and key rotation.
- Exact registration and login request/response payloads and error semantics.

## References

[Frontend architecture](../architecture/FRONTEND_ARCHITECTURE.md) · [Backend architecture](../architecture/BACKEND_ARCHITECTURE.md) · [API contract](../api/API_CONTRACT.md)
