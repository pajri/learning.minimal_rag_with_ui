# Current Project State

**Checkpoint date:** 2026-12-24  
**Source snapshot reviewed:** `code.ui.20261224_0339.zip`  
**Documentation snapshot reviewed:** `code.ui.documentation.updated.20261224_0114.zip`

> Phase names and phase status are maintained only in [`ROADMAP.md`](../ROADMAP.md). The ordered task list is maintained in [`NEXT_STEPS.md`](NEXT_STEPS.md). Session-resumption instructions are maintained in [`HANDOFF.md`](HANDOFF.md).

## 1. Verified repository and application state

### Repository layout

- The reviewed source snapshot contains a Python FastAPI backend under `backend/`.
- Backend packages are `api/`, `application/`, `domain/`, and `infrastructure/`, with supporting `console/`, `dataset/`, `notebooks/`, and `sample_request/` directories.
- The Next.js `frontend/` application does not exist in the reviewed source snapshot.
- Root deployment/operations `infrastructure/` does not exist; `backend/infrastructure/` is the Python adapter package.
- The supplied source ZIP does not contain `.git/`; current branch, working-tree state, staged changes, and tracked-file status cannot be established from that archive.

### Implemented HTTP routes

The route definitions are in `backend/api/routes.py`:

| Route | Source-verified behavior |
|---|---|
| `POST /ingest` | Accepts `IngestRequest` with optional `document` and `question` strings. The ingestion service expects each provided string to contain serialized JSON. It clears both Chroma stores before parsing/loading supplied values. Document text is chunked; question mappings are stored separately. |
| `POST /ingest_file` | Has no request body. It loads the configured `machine_learning_knowledge.json` and `machine_learning_knowledge_question_doc_mapping.json` files under the backend dataset directory. It clears both Chroma stores before loading. |
| `POST /ask` | Accepts `AskRequest` containing `question: str`. It applies input filtering, executes the RAG pipeline, applies output filtering, and returns an answer with source documents when available. It has no authenticated user identity, KB scope, document selector, or authorization scope. |

The handlers return the generic `ApiResponse` envelope. The route decorators do not declare explicit response models. `/ask` returns HTTP 400 for rejected input; safe-response, no-answer, output-filter fallback, and ordinary answer branches return HTTP 200. See [`API_CONTRACT.md`](../api/API_CONTRACT.md) for the detailed response branches and contract limitations.

### Implemented RAG flow

The current ask pipeline is assembled in `backend/application/pipeline_factory.py`:

1. Query expansion generates up to three alternative search queries and appends the original question.
2. Chroma similarity search retrieves up to three chunks per expanded query.
3. Results with distance greater than `0.5` are discarded.
4. Remaining chunks are deduplicated by stripped page content.
5. A Sentence Transformers cross-encoder reranks the chunks.
6. The prompt is assembled and sent to the configured Ollama model.
7. Output filtering is applied before the response is returned.

The question-mapping collection is populated during ingestion but is not queried by the current ask pipeline. The current vector-store port does not accept metadata filters. Retrieved content is not scoped to a user, KB, or document permission.

### Persistence and dependency initialization

- ChromaDB is the only persistence/vector-store integration found in the reviewed backend. There is no PostgreSQL configuration, adapter, schema, or migration implementation.
- Chroma persistence defaults to `./chroma_db`, relative to the process working directory. The documented launch convention is to run from `backend/`.
- `backend/api/dependencies.py` constructs embedding, Chroma, LLM, reranker, filtering, and service objects at module import time. `api.main` has a lifespan hook, but the infrastructure objects are currently created before that hook.
- The current ingestion service calls `delete_all()` on both Chroma stores before loading. This is destructive whole-collection replacement, not a safe multi-user or incremental-ingestion design.

## 2. Features not implemented in the reviewed source snapshot

No implementation was found for:

- Next.js frontend.
- PostgreSQL integration or database migrations.
- User accounts, registration, login, JWT validation, refresh sessions, or logout.
- Knowledge Base creation/ownership/membership.
- Document-level sharing or persisted authorization rules.
- User/KB/document-scoped ingestion.
- Permission-aware vector retrieval or source-document authorization.

These capabilities are target architecture/design items, not existing features.

## 3. Accepted target direction (not yet implemented)

The project direction recorded in the ADRs and architecture documents is:

- Preserve and continue refining the FastAPI backend's Hexagonal Architecture.
- Build Next.js as a separate frontend; the browser calls FastAPI directly, and Next.js is not a BFF.
- Use PostgreSQL as the relational source of truth and ChromaDB as the vector retrieval store.
- Use Knowledge Bases as the primary document organization boundary, with both KB-level membership and document-level sharing.
- Make FastAPI responsible for authentication and authorization.
- Use short-lived access JWTs held in browser memory and opaque refresh tokens delivered through HTTP-only secure cookies; store refresh-token hashes/session state in PostgreSQL, rotate refresh tokens, and support multiple active sessions per user.
- Resolve permissions from trusted server-side data. Enforce access before retrieved text enters the LLM prompt and before source documents are returned.

The high-level direction is accepted, but detailed policy and implementation requirements remain open in [ADR-001](../decisions/ADR-001-kb-and-sharing.md) and [ADR-002](../decisions/ADR-002-authentication-and-sessions.md).

## 4. Work completed and recorded

- The existing backend repository structure and current RAG behavior have been assessed and documented.
- The monorepo migration placing the FastAPI application under `backend/` is recorded in [`history/MONOREPO_MIGRATION_RECORD.md`](../history/MONOREPO_MIGRATION_RECORD.md).
- The current API behavior and known limitations are documented in [`API_CONTRACT.md`](../api/API_CONTRACT.md).
- The high-level target architecture is recorded in the architecture documents.
- ADR-001 records the accepted KB/document-sharing direction and unresolved policy questions.
- ADR-002 records the accepted authentication/session direction and unresolved security questions.
- A seven-phase roadmap and a task workflow have been established.

This section is a concise history, not a substitute for source verification or the phase roadmap.

## 5. Validation limits and repository hygiene

- No Python test files matching `test_*.py` or `*_test.py` were found in the supplied backend source snapshot.
- The migration record reports that an earlier `python -m unittest discover -v` run found zero tests. That command was not rerun while preparing this documentation package.
- The migration record reports that a FastAPI startup/import attempt did not complete within approximately 50 seconds while import-time model dependencies initialized. Startup was not rerun during this documentation review.
- The migration record reports successful `compileall`, selected package-import, path, ignore, and Markdown-link checks at the time of migration. Those historical results are not a claim that all checks were rerun now.
- The supplied source ZIP contains `backend/.env`, `backend/chroma_db/`, and Python cache files. The supplied `.gitignore` contains ignore rules for local dotenv files, nested Chroma data, and Python caches. Because `.git/` is absent from the ZIP, whether any such files are tracked in the actual repository cannot be verified here. Check `git status` and `git ls-files` in the real working copy before committing or sharing another archive.
- Do not expose `.env` values. If the archive was shared outside a trusted environment and contained real credentials, rotate those credentials.
- The research notebook contains legacy `app.*` imports that refer to modules absent from the reviewed backend package layout. Do not describe the notebook as runnable until those imports are resolved.

The application has not been established as production-ready or fully tested by this documentation review.
