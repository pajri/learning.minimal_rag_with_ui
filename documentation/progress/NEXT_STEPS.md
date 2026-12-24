# Next Steps

**Last reviewed:** 2026-12-24  
**Purpose:** Ordered backlog for the agreed full-stack RAG direction. This is planning, not a claim that work is underway.

## Phase 0 — Repository safety and baseline

1. Verify the actual Git working tree and current branch.
2. Confirm `.env`, local `.env.*`, `chroma_db/`, `__pycache__/`, `.pyc`, generated archives, and local model data are excluded from Git as appropriate.
3. If credentials were included in a shared archive, rotate them.
4. Run backend syntax/import checks from `backend/`; record exact commands and results.
5. Add an automated test foundation if absent; do not report empty test discovery as meaningful test coverage.

**Exit criteria:** Clean, understood Git baseline; secrets/runtime data excluded; reproducible backend setup and validation commands documented.

## Phase 1 — Finalize domain and authorization policy

1. Decide KB owner representation, ownership transfer, and KB deletion behavior.
2. Decide membership roles and exact capabilities.
3. Decide whether direct document grants can expand access to non-members or only restrict inherited KB access.
4. Define permission precedence and whether explicit deny exists.
5. Decide document-to-KB cardinality.
6. Define revocation behavior for in-flight requests, caches, and stale/orphaned chunks.
7. Decide 403 versus 404 behavior for inaccessible resources.

**Exit criteria:** ADR-001 and `DOMAIN_MODEL.md` specify deterministic authorization rules with examples.

## Phase 2 — Finalize authentication/session security

1. Decide access-token lifetime and refresh-token idle/absolute lifetime.
2. Define JWT issuer, audience, claims, algorithm, signing-key storage, and rotation.
3. Select password hashing implementation and password policy.
4. Decide email verification, password reset, and account recovery requirements.
5. Define refresh-token rotation transaction, reuse detection, and concurrent-refresh behavior.
6. Define session list/revoke and logout-all behavior.
7. Define CSRF defense, CORS allowlist, and cookie attributes for local and production environments.
8. Confirm deployment origins are compatible with the selected cookie policy.

**Exit criteria:** ADR-002 contains implementable security requirements and API contract defines request/response/error behavior.

## Phase 3 — Data and integration design

1. Design PostgreSQL schema and migrations for users, KBs, memberships, documents, document permissions, and refresh sessions.
2. Define stable IDs and uniqueness/foreign-key constraints.
3. Define document/chunk metadata linking Chroma records to relational documents and KBs.
4. Define PostgreSQL-to-Chroma consistency, retry, and reconciliation strategy.
5. Define safe document ingestion, update, delete, retry, and re-index behavior.
6. Define mandatory authorization filters and defense-in-depth checks for retrieval and source return.

**Exit criteria:** Reviewed schema, migration plan, vector metadata contract, and failure/recovery behavior.

## Phase 4 — Backend implementation

Recommended order:
1. PostgreSQL connection/configuration and migration infrastructure.
2. Domain models and repository ports.
3. Persistence adapters and repository tests.
4. Authentication use cases and security adapters.
5. FastAPI registration/login/refresh/logout/current-user routes and dependencies.
6. KB/document/membership/permission use cases and routes.
7. Permission-aware retrieval ports/adapters and application use cases.
8. Scoped ingestion/update/delete and index reconciliation.
9. Integration and security tests.

**Exit criteria:** Backend enforces authentication and authorization at API and retrieval layers; tests cover negative access cases.

## Phase 5 — Next.js frontend

1. Create an independent Next.js app under `frontend/`.
2. Add typed API client for direct FastAPI communication.
3. Implement login, registration, refresh, logout, and current-user flow.
4. Keep access JWT in memory; use HTTP-only refresh-cookie flow.
5. Coordinate concurrent refresh requests and retry a failed API request at most once.
6. Implement KB, document, membership, sharing, and chat screens against finalized API contracts.
7. Add frontend tests for session expiry, refresh, logout, and authorization failures.

**Exit criteria:** Frontend uses FastAPI as API authority and does not make authorization decisions.

## Phase 6 — Deployment and operations

1. Choose hosting and production origins.
2. Configure HTTPS, secrets, CORS, cookie policy, database connectivity, and Chroma persistence/hosting.
3. Add structured logs, metrics, tracing, health checks, and alerts.
4. Define backup/restore and disaster-recovery procedures.
5. Run end-to-end tests in a production-like environment.
6. Review threat model and access-control edge cases before public exposure.

**Exit criteria:** Reproducible deployment, tested recovery, documented security posture.

## Immediate next task

Start with **Phase 0**: verify repository hygiene and establish a repeatable backend test/check baseline. Resolve open authorization questions in Phase 1 before designing database migrations.
