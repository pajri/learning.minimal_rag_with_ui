# Progress

**Review date:** 2026-12-24

## Monorepo migration status

The approved migration is complete. The FastAPI application and its supporting assets now live under `backend/`; shared docs remain under root `documentation/`. `frontend/` and root deployment `infrastructure/` are not created. See the [migration record](../architecture/MONOREPO_MIGRATION_PLAN.md) for files moved and validation results.

## Current status

The repository is a monorepo containing a functional single-service RAG backend under `backend/`, organized into FastAPI, application, domain, and infrastructure packages. The current code supports ingestion from JSON strings or bundled files, content filtering, Chroma-backed document chunk retrieval, reranking, Ollama answer generation, and source-document responses.

The requested full-stack architecture is not implemented. There is no Next.js application, PostgreSQL configuration/adapter/schema/migration, account/authentication/session functionality, KB/document sharing model, or permission-aware retrieval. The current Chroma persistence is local, and ingestion clears the complete collections. Current retrieval searches document chunks only; question mappings are stored but unused by the query pipeline.

Migration checks: backend syntax compilation, selected package imports, settings/dataset path resolution, notebook backend-root discovery, JSON parsing, cache cleanup, Markdown links, and ignore rules passed. `unittest` discovered zero tests. Full FastAPI import/startup did not complete during the available attempt because dependency wiring initializes transformer models; end-to-end API flows remain unverified. Details are in the migration record.

## Implemented

- FastAPI app, routes, request/response Pydantic models, and dependency wiring under `backend/api/`.
- Ingestion and RAG orchestration services, pipeline steps, and ports.
- Chroma adapter, Hugging Face embedding provider, Ollama LLM adapter, cross-encoder reranker, and input/output filtering adapters.
- Root README, backend cleanup notes, and two architecture diagram assets (`documentation/diagram.drawio`, `documentation/ask_diagram.jpg`).
- Architecture documentation set created in this review to distinguish current behavior from target decisions and proposals.

## Agreed but unimplemented

- Separate Next.js and FastAPI applications, with direct frontend-to-FastAPI communication.
- FastAPI-owned auth and authorization; public registration.
- Short-lived JWT access tokens in browser memory; opaque refresh tokens in HTTP-only secure cookies, rotated and stored as hashes in PostgreSQL.
- Multiple active sessions per user.
- PostgreSQL relational persistence, KB as primary document organization, KB memberships and document-level permissions, and permission-enforced RAG retrieval.

## Proposed work / design tasks

- Create the independent Next.js application when requested; it is not part of this migration.

- Finalize the KB, ownership, membership role, document grant, and precedence policies.
- Define relational schema/migrations and document-to-vector identity/synchronization strategy.
- Extend retrieval ports/adapters for permission constraints and protect against stale/orphaned vector data.
- Specify auth lifetimes, JWT key strategy, password and recovery policies, refresh replay/concurrency behavior, CSRF, cookie attributes, and CORS.
- Finalize the API contract and add auth, KB, document, sharing, and scoped ask use cases/routes.
- Add the separate Next.js app and browser session/API integration.
- Replace collection-wide ingestion deletion with scoped lifecycle operations.
- Consider explicit FastAPI lifespan resource initialization in place of import-time infrastructure construction.

## Open questions

See [ADR-001](../decisions/ADR-001-kb-and-sharing.md), [ADR-002](../decisions/ADR-002-authentication-and-sessions.md), and [API_CONTRACT.md](../api/API_CONTRACT.md). Highest priority: permission precedence and KB/document ownership; database/vector consistency; session/token policy and browser cookie/CSRF/CORS configuration; API resource and error semantics.

## Recommended implementation sequence

1. Resolve authorization policy and domain model (ADR-001), including ownership, grants, precedence, and deletion/revocation behavior.
2. Resolve authentication/session security and browser integration decisions (ADR-002), including lifetimes, replay behavior, cookie/CSRF/CORS, and registration controls.
3. Define and review PostgreSQL schema, migrations, ports, and document/vector lifecycle; define API contracts for auth, KBs, documents, permissions, and scoped ask.
4. Implement backend persistence and domain/application use cases, then FastAPI auth and authorization; make retrieval enforce access before prompt assembly and source return.
5. Add the independent Next.js client against the agreed API; exercise registration, login, refresh, logout, and KB/document workflows.
6. Migrate ingestion from global clearing to authorized, scoped, repeatable operations; establish index consistency and operational recovery.
7. Validate end-to-end security, migration, and deployment behavior before exposing the service to untrusted users.

This sequence is a recommendation, not a statement of completed implementation.
