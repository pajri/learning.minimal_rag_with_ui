# Architecture Decision Register

This is the index of durable architectural decisions. The detailed rationale and unresolved questions remain in the linked ADRs. Do not treat open questions as decisions.

**Last reviewed:** 2026-12-24

## Accepted architectural direction

| Topic | Decision | Status |
|---|---|---|
| Backend architecture | Preserve Hexagonal Architecture | Existing structure; retain |
| Application topology | Independent Next.js frontend and FastAPI backend | Agreed; frontend not created |
| API communication | Browser calls FastAPI directly; Next.js is not a BFF | Agreed |
| Relational persistence | PostgreSQL is source of truth for users, KBs, documents, permissions, and sessions | Agreed target; not implemented |
| Vector retrieval | ChromaDB remains the vector store | Implemented locally; multi-user constraints absent |
| Document organization | Knowledge Base is primary organization boundary | Accepted direction; [ADR-001](decisions/ADR-001-kb-and-sharing.md) |
| Sharing | Both KB membership and document-level permissions | Accepted direction; exact precedence open |
| Authentication authority | FastAPI owns authentication and authorization | Accepted direction; [ADR-002](decisions/ADR-002-authentication-and-sessions.md) |
| Registration | Public registration | Agreed; verification and abuse controls open |
| Access credential | Short-lived JWT held in browser memory | Agreed; lifetime and signing details open |
| Refresh credential | Opaque refresh token in HTTP-only secure cookie, hashed in PostgreSQL and rotated | Agreed; cookie/CSRF/replay details open |
| Sessions | Multiple active sessions per user | Agreed |

## Important constraints

- Do not put mutable authorization policy entirely in JWT claims; resolve current permissions from trusted server-side data.
- Client-supplied resource identifiers do not grant access.
- Retrieval authorization must constrain vector search before content is placed in the prompt or returned.
- Current collection-wide delete/re-ingest behavior is for the present single-corpus workflow only. Replace it with scoped lifecycle operations before multi-user use.
- Keep frontend and backend independently deployable.
- Root `infrastructure/` is reserved for deployment/operations. `backend/infrastructure/` remains the Python adapter package.

## Open decisions

### KB and document authorization
- KB ownership representation, ownership transfer, and deletion behavior.
- Membership roles and exact capabilities.
- Whether document-level grants can expand access to non-members or only narrow inherited KB access.
- Permission precedence, explicit deny behavior, and privileged-role bypass.
- Whether a document can belong to multiple KBs.
- Revocation behavior for in-flight requests and stale vector chunks.
- Unauthorized-resource response semantics (403 vs 404).

See [ADR-001](decisions/ADR-001-kb-and-sharing.md).

### Authentication and sessions
- Access/refresh token lifetime and idle/absolute session expiry.
- JWT issuer, audience, claims, algorithm, signing-key storage, and rotation.
- Password hashing/policy, email verification, password reset, and recovery.
- Refresh-token reuse/replay behavior and concurrent-refresh handling.
- CSRF defense, CORS allowlist, cookie `SameSite`/`Secure`/`Domain`/`Path`.
- Session list/revoke endpoints and logout-all behavior.

See [ADR-002](decisions/ADR-002-authentication-and-sessions.md).

### Data and deployment
- PostgreSQL schema, migrations, and relational constraints.
- Stable document/chunk IDs and PostgreSQL-to-Chroma synchronization/reconciliation.
- Deployment topology and production origins. Same-site subdomains may simplify cookie behavior; different-site hosting requires careful cookie/CSRF validation.
- Backup, restore, observability, and operational recovery.

## Decision process

When a durable decision is made:
1. Discuss options and trade-offs with the project owner.
2. Create or update a numbered ADR under `documentation/decisions/`.
3. Set its status: Proposed, Accepted, Superseded, or Rejected.
4. Update this register and affected architecture/API documents.
5. Record implementation status separately in `CURRENT_STATE.md`.

Do not silently overwrite an accepted decision. If a major decision changes, create a new ADR and mark the previous ADR as superseded with a reference to its replacement.
