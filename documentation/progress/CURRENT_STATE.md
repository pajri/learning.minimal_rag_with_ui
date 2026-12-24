# Current State

**Checkpoint date:** 2026-12-24  
**Checkpoint basis:** Live repository inspection for the documentation audit. Source behavior below was checked against `backend/`; no application files were changed.

## Repository state

- The FastAPI/RAG application is present under `backend/`; shared project documentation is under root `documentation/`.
- No `frontend/` or root deployment `infrastructure/` directory is present. `backend/infrastructure/` contains Python adapters.
- `git status --short` reports many root legacy paths as deleted and `backend/` plus the documentation set as untracked, alongside modified root files. This is an existing, uncommitted migration-shaped working tree; this audit did not stage or change those application files.
- The archived ZIP hygiene statements in earlier checkpoint notes were not independently verified against the live working tree and should be treated as archive-specific historical information.

## Implemented and verified from source

- FastAPI routes are `POST /ingest`, `POST /ingest_file`, and `POST /ask`; there are no auth, KB, document, or session routes.
- `/ingest` accepts optional `document` and `question` strings containing serialized JSON. Both ingestion flows clear both Chroma stores before loading data.
- `/ask` accepts `{ "question": string }`. It performs input filtering, query expansion, document-chunk similarity retrieval (`k=3`, distance threshold `0.5`), deduplication, reranking, prompt construction, Ollama generation, and output filtering. The question-mapping collection is populated by ingestion but not searched by this pipeline.
- Successful handlers return the generic `ApiResponse` envelope. Input rejection in `/ask` returns HTTP 400; the other documented `/ask` branches return HTTP 200. Routes have no declared response model.
- Chroma search port has no metadata-filter parameter. No user identity or permission scope is passed into retrieval.
- `api.dependencies` constructs embedding, vector store, LLM, reranker, filters, and services at module import. `api.main` has a lifespan hook, but it does not construct those resources.
- Backend package boundaries match the documented Hexagonal direction: HTTP adapters in `api`, orchestration and DTOs in `application`, pipeline/ports/services in `domain`, and concrete integrations in `infrastructure`.
- No Next.js frontend, PostgreSQL adapter/schema/migration, authentication/session implementation, KB/document sharing model, or permission-aware retrieval is present.
- The research notebook and its `app.*` imports remain legacy relative to current package layout (also recorded in migration documentation).

## Agreed direction, not implemented

- Independent Next.js and FastAPI applications; browser calls FastAPI directly.
- FastAPI owns authentication and authorization; PostgreSQL is the relational source of truth and ChromaDB remains the vector store.
- Public registration, in-memory short-lived access JWT, opaque refresh token in a secure HTTP-only cookie, hashed and rotated in PostgreSQL, and multiple active sessions.
- KB organization with KB membership and document-level sharing; retrieval must enforce access before prompt assembly and source return.

These directions are captured in ADR-001 and ADR-002. Policy details listed there remain open and were not changed by this audit.

## Documentation audit findings

- The architecture and API documents reviewed are broadly consistent with source and distinguish current behavior from the agreed target.
- All 17 Markdown files found in the repository (including documentation, `AGENTS.md`, README, and backend cleanup notes) were checked for relative Markdown links; no broken relative links were found.
- Progress text had stale task/checkpoint framing: the previous archive basis and “establish handoff documents” task did not describe this live audit. This file and `HANDOFF.md` now record the verified checkpoint.
- Progress information is repeated across `PROGRESS.md`, `CURRENT_STATE.md`, and `HANDOFF.md`; this is duplication, not a source-code contradiction. It may be consolidated in a later documentation-only cleanup.
- No application tests, API startup, or end-to-end requests were run for this audit. Historical validation statements in the migration record were not rerun and remain historical claims.

## Current task and next action

Documentation audit is complete for this checkpoint. Next, review the prioritized report from this audit with the project owner, especially the open ADR policy decisions. Do not implement proposed product functionality until decisions and task scope are explicitly established.
