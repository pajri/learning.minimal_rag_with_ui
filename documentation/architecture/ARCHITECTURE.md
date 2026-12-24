# Architecture

## Status and scope

This document describes the current repository and the agreed target direction. The target is a set of separate Next.js and FastAPI applications, with PostgreSQL for relational application data and ChromaDB for vector search.

Labels used throughout:

- **Implemented**: verified in the repository's current source.
- **Agreed**: an architectural decision supplied for this project; it may not yet exist in code.
- **Proposed**: a design direction that still needs implementation or detail.
- **Open**: a question requiring a project decision.

## Current system (implemented)

The repository is currently a Python/FastAPI RAG service under `backend/`. `backend/api/` provides HTTP routes and schemas; `backend/application/` contains orchestration services, DTOs, and pipeline construction; `backend/domain/` contains pipeline steps, service logic, models, and ports; `backend/infrastructure/` contains concrete adapters for ChromaDB, Hugging Face embeddings, LLMs, filtering, and reranking. The Next.js frontend and PostgreSQL application persistence are not present in this repository.

The live flow is `POST /ask` → input filtering → query expansion → Chroma document-chunk similarity retrieval → distance filtering and deduplication → reranking → prompt construction → Ollama invocation → output filtering → answer and source chunks. `POST /ingest` and `POST /ingest_file` load document chunks and question mappings into two Chroma collections. The question-mapping collection is ingested but is not used by the retrieval pipeline.

Current retrieval has no user identity or access-control input. Chroma metadata currently includes source `id`, generated `chunk_id`, and retrieval `distance`; it does not implement KB membership or document permissions. Ingestion deletes all existing entries in both collections before adding supplied data. See [BACKEND_ARCHITECTURE.md](BACKEND_ARCHITECTURE.md) and [API_CONTRACT.md](../api/API_CONTRACT.md).

## Agreed target boundaries

- Next.js and FastAPI are separate applications. The browser-facing Next.js application calls FastAPI directly; Next.js is not an API proxy/BFF in the agreed topology.
- FastAPI owns authentication, authorization, application use cases, and permission enforcement for retrieval.
- PostgreSQL is the relational source of truth for users, KBs, documents, memberships/permissions, and refresh-session records. ChromaDB is a vector retrieval store. The exact relational schema and synchronization strategy remain to be designed.
- RAG retrieval must be constrained by the authenticated user's access to the KB/document. Authorization is enforced by FastAPI and must constrain retrieval before content is returned or used in a prompt.
- The domain and application layers should express use cases and ports; HTTP, PostgreSQL, ChromaDB, and external model integrations are adapters at the boundary.

The target component relationships are described in [DOMAIN_MODEL.md](DOMAIN_MODEL.md), [FRONTEND_ARCHITECTURE.md](FRONTEND_ARCHITECTURE.md), and [BACKEND_ARCHITECTURE.md](BACKEND_ARCHITECTURE.md).

## Target request paths (agreed direction; not implemented)

1. The browser uses the Next.js application. It sends API requests directly to FastAPI with a short-lived access JWT held in browser memory.
2. FastAPI authenticates the JWT and resolves a user identity. For protected KB/document operations it checks relevant membership or document permission in PostgreSQL.
3. For RAG, the authorized scope is applied to vector candidate retrieval and verified against relational access rules before retrieved content enters the prompt or response.
4. PostgreSQL stores opaque refresh-token hashes and session state. A refresh cookie is HTTP-only and secure; refresh rotates the token and persists the new hash. Multiple sessions per user are supported.

Cookie SameSite policy, CSRF strategy, CORS origins, JWT claims/signing/key rotation, and exact query-filter implementation are open design items. See the two ADRs.

## Retain, modify, add

| Area | Current evidence | Direction |
|---|---|---|
| RAG pipeline, prompt, chunking, reranker, filters | Implemented in `domain/`, `application/`, and `infrastructure/` | Retain the working RAG use case; evolve retrieval so authorized scope is mandatory. |
| FastAPI routes and Pydantic schemas | Implemented in `api/` | Retain as the backend HTTP adapter; add identity, KB/document, and session use cases as documented contracts are decided. |
| Chroma adapter and vector port | Implemented; current search has no metadata filter argument | Retain Chroma as vector adapter; modify the port/adapter to support permission-constrained retrieval. |
| Import-time singleton construction | Implemented in `api/dependencies.py` | Refactor to application lifespan/resource composition as a proposed maintainability improvement. |
| PostgreSQL persistence | Not present | Add relational adapter and migrations for accounts, KB/document metadata, access grants, and refresh sessions. Exact schema is open. |
| Next.js application | Not present | Add as a separate application that calls FastAPI directly. |
| Auth/session and access control | Not present | Add FastAPI-owned registration, authentication, refresh rotation, logout/session management, and authorization. |
| KB and sharing model | Not present | Add KB primary organization, KB membership, and document-level permission model. |

## Quality and security constraints for target design

- Never treat possession of a KB/document identifier as authorization.
- Apply authorization before retrieved text is assembled into an LLM prompt; do not rely on UI filtering.
- Refresh tokens are opaque, stored hashed server-side, rotated on use, and associated with revocable per-user sessions.
- Access tokens are short-lived and held in browser memory per the agreed decision. Avoid persistence in local or session storage.
- Separate data ownership and deletion behavior from the current destructive whole-collection ingestion workflow before supporting multiple users.

These are target constraints, not claims about current behavior.

## Related documents

- [Monorepo migration record](../history/MONOREPO_MIGRATION_RECORD.md)
- [Domain model](DOMAIN_MODEL.md)
- [Frontend architecture](FRONTEND_ARCHITECTURE.md)
- [Backend architecture](BACKEND_ARCHITECTURE.md)
- [ADR-001: KB and sharing](../decisions/ADR-001-kb-and-sharing.md)
- [ADR-002: Authentication and sessions](../decisions/ADR-002-authentication-and-sessions.md)
- [API contract](../api/API_CONTRACT.md)
- [Current project state](../progress/CURRENT_STATE.md)
